local managerClass = require("Kernel.Common.Manager")
local luaSerializer = {}
local strvalcache = {}
setmetatable(strvalcache, {
  __index = function(t, value)
    local res = string.format("%q", value)
    t[value] = res
    return res
  end
})

function luaSerializer.MakeKey(key, allTable2IDMap)
  local s
  local keyType = type(key)
  if keyType == "string" and key:match("^[_%a][_%w]*$") then
    s = key .. "="
  else
    s = "[" .. luaSerializer.DumpLua(key, allTable2IDMap) .. "]="
  end
  return s
end

local fcts = {
  string = function(value)
    return strvalcache[value]
  end,
  number = function(value)
    return value
  end,
  boolean = function(value)
    return tostring(value)
  end,
  ["nil"] = function(value)
    return "nil"
  end,
  table = function(value, allTable2IDMap)
    local tableID = allTable2IDMap[value]
    if tableID == nil then
      local numidx = 1
      local out = {}
      local isClass = value.class
      if isClass then
        local moduleName = value.__module_name
        out[#out + 1] = string.format("ConcatTable(CreateLuaObject(\"%s\"),", moduleName)
      end
      out[#out + 1] = "{"
      for key, val in pairs(value) do
        if not isClass or luaSerializer.IsFieldNeedSerialize(key, val) then
          local str = luaSerializer.DumpLua(val, allTable2IDMap)
          if str ~= nil then
            if key == numidx then
              numidx = numidx + 1
            else
              out[#out + 1] = luaSerializer.MakeKey(key, allTable2IDMap)
            end
            out[#out + 1] = str .. ","
          end
        end
      end
      out[#out + 1] = "}"
      if isClass then
        out[#out + 1] = ")"
      end
      return table.concat(out)
    else
      return string.format("gd[%d]", tableID)
    end
  end,
  ["function"] = function()
    return "nil"
  end,
  userdata = function(value, allTable2IDMap)
    return nil
  end,
  thread = function()
    return "nil"
  end
}
local NoNeedSerializeKey = {
  class = true,
  super = true,
  __index = true,
  __cname = true,
  __module_name = true
}

function luaSerializer.IsFieldNeedSerialize(key, value)
  local valueType = type(value)
  if NoNeedSerializeKey[key] or valueType == "function" or valueType == "thread" or valueType == "userdata" and N.LuaFEvent.IsLuaFEvent(value) then
    return false
  end
  return true
end

local LuaType2PureDataChecker = {
  string = function()
    return true
  end,
  number = function()
    return true
  end,
  boolean = function()
    return true
  end,
  ["nil"] = function()
    return true
  end,
  userdata = function()
    return false
  end,
  table = function(tableChecked, t)
    if tableChecked[t] then
      return true
    end
    local isClass = t.class
    if isClass then
      if t.IsSubClassOf(managerClass) then
        print_err("LuaType2PureDataChecker data is manager class")
        return false
      end
      if not t.__module_name then
        print_err("LuaType2PureDataChecker lua class do not has module name")
        return false
      end
    elseif getmetatable(t) then
      print_err("LuaType2PureDataChecker data has metatable")
      return false
    end
    return true
  end
}

function luaSerializer.PreProcessDataItem(dataItem, allTableArray, allTable2IDMap, allTableCountMap)
  local dataType = type(dataItem)
  local checker = LuaType2PureDataChecker[dataType]
  if checker then
    if not checker(allTableCountMap, dataItem) then
      return false
    end
  else
    print_err("luaSerializer.PreProcessDataItem unknown dataType")
    return false
  end
  if dataType == "table" then
    if allTableCountMap[dataItem] == nil then
      allTableCountMap[dataItem] = true
      for key, value in pairs(dataItem) do
        if luaSerializer.IsFieldNeedSerialize(key, value) and (not luaSerializer.PreProcessDataItem(key, allTableArray, allTable2IDMap, allTableCountMap) or not luaSerializer.PreProcessDataItem(value, allTableArray, allTable2IDMap, allTableCountMap)) then
          return false
        end
      end
    elseif allTable2IDMap[dataItem] == nil then
      table.insert(allTableArray, dataItem)
      allTable2IDMap[dataItem] = #allTableArray
    end
  end
  return true
end

function luaSerializer.PreProcessModuleData(moduleName, needSerializeData, allTableArray, allTable2IDMap, allTableCountMap)
  local errors = ""
  local isSerializable = true
  local module = require(moduleName)
  for key, value in pairs(module) do
    if luaSerializer.IsFieldNeedSerialize(key, value) then
      if not luaSerializer.PreProcessDataItem(key, allTableArray, allTable2IDMap, allTableCountMap) or not luaSerializer.PreProcessDataItem(value, allTableArray, allTable2IDMap, allTableCountMap) then
        isSerializable = false
        errors = errors .. string.format("module:%s field:%s does not match serialization rule\n", moduleName, key)
      end
      needSerializeData[key] = value
    end
  end
  return isSerializable, errors
end

function luaSerializer.DumpLua(value, allTable2IDMap)
  return fcts[type(value)](value, allTable2IDMap)
end

function luaSerializer.DumpGlobalTableItem(tableValue, allTable2IDMap)
  local result = {}
  local isClass = tableValue.class
  result[#result + 1] = "{"
  for key, value in pairs(tableValue) do
    if not isClass or luaSerializer.IsFieldNeedSerialize(key, value) then
      result[#result + 1] = string.format("%s %s,", luaSerializer.MakeKey(key, allTable2IDMap), luaSerializer.DumpLua(value, allTable2IDMap))
    end
  end
  result[#result + 1] = "}"
  return table.concat(result)
end

function luaSerializer.ConcatTable(table1, table2)
  for key, value in pairs(table2) do
    table1[key] = value
  end
  return table1
end

function luaSerializer.CreateLuaObject(moduleName, target)
  target = target or {}
  local cls = require(moduleName)
  local result = setmetatable(target, cls)
  result.class = cls
  if result.__OnDeserialized then
    result:__OnDeserialized()
  end
  return result
end

function luaSerializer.DumpGlobalTable(allTableArray, allTable2IDMap)
  local result = {}
  result[#result + 1] = "local luaSerializer = require\"Kernel.Util.luaSerializer\"\n"
  result[#result + 1] = "local ConcatTable = luaSerializer.ConcatTable\n"
  result[#result + 1] = "local CreateLuaObject = luaSerializer.CreateLuaObject\n"
  result[#result + 1] = "local gd = {"
  for i = 1, #allTableArray do
    result[#result + 1] = "{},"
  end
  result[#result + 1] = "}\n"
  for index, value in ipairs(allTableArray) do
    if value.class then
      local moduleName = value.__module_name
      result[#result + 1] = string.format("ConcatTable(CreateLuaObject(\"%s\", gd[%d]), %s)\n", moduleName, index, luaSerializer.DumpGlobalTableItem(value, allTable2IDMap))
    else
      result[#result + 1] = string.format("ConcatTable(gd[%d],%s)\n", index, luaSerializer.DumpGlobalTableItem(value, allTable2IDMap))
    end
  end
  return table.concat(result)
end

function luaSerializer.DumpGlobalUserData()
  local result = "local userDataList = CS.Assets.LuaAdapter.LuaRoot:GetInstance():GetCachedUserDataList()\n"
  return result
end

function luaSerializer.DumpSerializeServerData(serializeServerData, allUserDataArray)
  local result = {}
  result[#result + 1] = "local serializeServerData={\n"
  for field, data in pairs(serializeServerData) do
    result[#result + 1] = luaSerializer.MakeKey(field, {})
    result[#result + 1] = "{"
    for key, value in pairs(data) do
      table.insert(allUserDataArray, value)
      result[#result + 1] = string.format("%suserDataList[%d],", luaSerializer.MakeKey(key, {}), #allUserDataArray)
    end
    result[#result + 1] = "},\n"
  end
  result[#result + 1] = "}\n"
  return table.concat(result)
end

function luaSerializer.Serialize(serializeTable, serializeServerData, allTableArray, allTable2IDMap, allTableCountMap)
  local result = {}
  CS.LoadingProfiler.BeginSampleWrapper("DumpGlobalUserData")
  result[#result + 1] = luaSerializer.DumpGlobalUserData()
  CS.LoadingProfiler.EndSampleWrapper("DumpGlobalUserData")
  CS.LoadingProfiler.BeginSampleWrapper("DumpGlobalTable")
  result[#result + 1] = luaSerializer.DumpGlobalTable(allTableArray, allTable2IDMap)
  CS.LoadingProfiler.EndSampleWrapper("DumpGlobalTable")
  CS.LoadingProfiler.BeginSampleWrapper("DumpLua")
  result[#result + 1] = "local serializedSystemData="
  result[#result + 1] = luaSerializer.DumpLua(serializeTable, allTable2IDMap)
  result[#result + 1] = "\n"
  CS.LoadingProfiler.EndSampleWrapper("DumpLua")
  CS.LoadingProfiler.BeginSampleWrapper("DumpSerializeServerData")
  local allUserDataArray = {}
  result[#result + 1] = luaSerializer.DumpSerializeServerData(serializeServerData, allUserDataArray)
  CS.LoadingProfiler.EndSampleWrapper("DumpSerializeServerData")
  result[#result + 1] = "return serializedSystemData, serializeServerData"
  CS.LoadingProfiler.BeginSampleWrapper("ConcatResult")
  local resultStr = table.concat(result)
  CS.LoadingProfiler.EndSampleWrapper("ConcatResult")
  return resultStr, allUserDataArray
end

return luaSerializer
