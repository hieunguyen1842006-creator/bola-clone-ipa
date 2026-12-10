local MemDump = {}

local function GetName(cObject)
  if not cObject then
    return ""
  end
  if getmetatable(cObject) == nil or cObject.ToString == nil then
    return tostring(cObject)
  elseif cObject:ToString() ~= "null" then
    return cObject.name
  else
    return "[fake null]" .. (cObject.LuaModuleName or "")
  end
end

local function CreateObjectReferenceInfoContainer()
  local cContainer = {}
  local cObjectReferenceCount = {}
  setmetatable(cObjectReferenceCount, {__mode = "k"})
  cContainer.m_cObjectReferenceCount = cObjectReferenceCount
  cContainer.m_nStackLevel = -1
  cContainer.m_strShortSrc = "None"
  cContainer.m_nCurrentLine = -1
  return cContainer
end

local function CollectObjectReferenceInMemory(strName, cObject, cDumpInfoContainer)
  if not cObject then
    return
  end
  strName = strName or ""
  if cDumpInfoContainer.m_nStackLevel > 0 then
    local cStackInfo = debug.getinfo(cDumpInfoContainer.m_nStackLevel, "Sl")
    if cStackInfo then
      cDumpInfoContainer.m_strShortSrc = cStackInfo.short_src
      cDumpInfoContainer.m_nCurrentLine = cStackInfo.currentline
    end
    cDumpInfoContainer.m_nStackLevel = -1
  end
  local cRefInfoContainer = cDumpInfoContainer.m_cObjectReferenceCount
  local strType = type(cObject)
  if "table" == strType then
    if rawget(cObject, "__cname") then
      if "string" == type(cObject.__cname) then
        strName = strName .. "(class:" .. cObject.__cname .. ")"
      end
    elseif rawget(cObject, "class") then
      if "string" == type(cObject.class) then
        strName = strName .. "(class:" .. cObject.class .. ")"
      end
    elseif rawget(cObject, "_className") and "string" == type(cObject._className) then
      strName = strName .. "(class:" .. cObject._className .. ")"
    end
    if cObject == _G then
      strName = strName .. "(_G)"
    end
    local bWeakK = false
    local bWeakV = false
    local cMt = getmetatable(cObject)
    if cMt then
      local strMode = rawget(cMt, "__mode")
      if strMode then
        if "k" == strMode then
          bWeakK = true
        elseif "v" == strMode then
          bWeakV = true
        elseif "kv" == strMode then
          bWeakK = true
          bWeakV = true
        end
      end
    end
    if not cRefInfoContainer[cObject] then
      cRefInfoContainer[cObject] = {}
      table.insert(cRefInfoContainer[cObject], strName .. "(table)")
    else
      table.insert(cRefInfoContainer[cObject], strName .. "(table)")
      return
    end
    for k, v in pairs(cObject) do
      if not bWeakK then
        CollectObjectReferenceInMemory(strName .. string.format(".%s(key)", GetName(k)), k, cDumpInfoContainer)
      end
      if not bWeakV then
        CollectObjectReferenceInMemory(strName .. string.format(".%s(val)", GetName(k)), v, cDumpInfoContainer)
      end
    end
    if cMt then
      CollectObjectReferenceInMemory(strName .. "[metatable]", cMt, cDumpInfoContainer)
    end
  elseif "function" == strType then
    local cDInfo = debug.getinfo(cObject, "Su")
    local name = strName .. "[line:" .. tostring(cDInfo.linedefined) .. "@file:" .. cDInfo.short_src .. "]"
    if not cRefInfoContainer[cObject] then
      cRefInfoContainer[cObject] = {}
      table.insert(cRefInfoContainer[cObject], name)
    else
      table.insert(cRefInfoContainer[cObject], name)
      return
    end
    local nUpsNum = cDInfo.nups
    for i = 1, nUpsNum do
      local strUpName, cUpValue = debug.getupvalue(cObject, i)
      CollectObjectReferenceInMemory(strName .. string.format(".%s(ups)", strUpName), cUpValue, cDumpInfoContainer)
    end
    if debug.getfenv then
      local cEnv = debug.getfenv(cObject)
      CollectObjectReferenceInMemory(strName .. ".(env)", cEnv, cDumpInfoContainer)
    end
  elseif "thread" == strType then
    if not cRefInfoContainer[cObject] then
      cRefInfoContainer[cObject] = {}
      table.insert(cRefInfoContainer[cObject], strName .. "(thread)")
    else
      table.insert(cRefInfoContainer[cObject], strName .. "(thread)")
      return
    end
    if debug.getfenv then
      local cEnv = debug.getfenv(cObject)
      if cEnv then
        CollectObjectReferenceInMemory(strName .. ".(env)", cEnv, cDumpInfoContainer)
      end
    end
    local cMt = getmetatable(cObject)
    if cMt then
      CollectObjectReferenceInMemory(strName .. ".(metatable)", cMt, cDumpInfoContainer)
    end
  elseif "userdata" == strType then
    if not cRefInfoContainer[cObject] then
      cRefInfoContainer[cObject] = {}
      table.insert(cRefInfoContainer[cObject], strName .. "(userdata)")
    else
      table.insert(cRefInfoContainer[cObject], strName .. "(userdata)")
      return
    end
    local getfenv = debug.getfenv
    if getfenv then
      local cEnv = getfenv(cObject)
      if cEnv then
        CollectObjectReferenceInMemory(strName .. ".(env)", cEnv, cDumpInfoContainer)
      end
    end
    local cMt = getmetatable(cObject)
    if cMt then
      CollectObjectReferenceInMemory(strName .. ".(metatable)", cMt, cDumpInfoContainer)
    end
  else
    if "string" == strType then
      local name = strName .. string.format(".\"%s\"(string)", cObject)
      if not cRefInfoContainer[cObject] then
        cRefInfoContainer[cObject] = {}
        table.insert(cRefInfoContainer[cObject], name)
      else
        table.insert(cRefInfoContainer[cObject], name)
        return
      end
    else
    end
  end
end

function MemDump.MemorySnapshot(refMap)
  local cDumpInfoContainer = CreateObjectReferenceInfoContainer()
  local cStackInfo = debug.getinfo(2, "Sl")
  if cStackInfo then
    cDumpInfoContainer.m_strShortSrc = cStackInfo.short_src
    cDumpInfoContainer.m_nCurrentLine = cStackInfo.currentline
  end
  CollectObjectReferenceInMemory("registry", debug.getregistry(), cDumpInfoContainer)
  local file = assert(io.open(U.Application.persistentDataPath .. "/XLuaDump.txt", "w"))
  local cRefInfo = cDumpInfoContainer.m_cObjectReferenceCount
  for _, v in pairs(refMap) do
    if type(v) ~= "function" and (v:ToString() == "null" or v.name ~= nil) then
      local ref = cRefInfo[v]
      local name = "\n" .. GetName(v) .. "\n"
      local paths = table.concat(ref, "\n") .. "\n"
      file:write(name .. paths)
    end
  end
  file:close()
end

return MemDump
