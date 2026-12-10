local peer = require("Kernel.Common.peer")
require("Kernel.Util.fun")()
inspect = require("Kernel.Util.inspect")
json = require("Kernel.Util.JSON")

function json.assert(cond, msg)
  if UNITY_EDITOR then
    assert(cond, msg)
  else
    print_err("[JSON] assert failed: {0}", msg)
  end
end

N = {}
U = CS.UnityEngine
__ENABLE_CHECKED_MACRO__ = UNITY_EDITOR
__ENABLE_CHECKED_N__ = UNITY_EDITOR
__ENABLE_CHECKED_GETCOMPONENT__ = UNITY_EDITOR

function __CALL_UISYS__(func, ...)
  local fun = CS.AovUISysAdapter[func]
  if not fun then
    print_err("[__CALL_UISYS__] CS.AovUISysAdapter. {0} {1}", func, " not exist!")
    return
  end
  return fun(...)
end

if __ENABLE_CHECKED_MACRO__ then
  local C = {}
  M = setmetatable({}, {
    __index = function(_, k)
      local v = C[k]
      if not v then
        print_err("Invalid Macro:  {0}", k)
      end
      return v
    end,
    __newindex = function(_, k, v)
      local o = C[k]
      if o then
        print_err("Duplicated Macro:  {0}", k)
      end
      C[k] = v
    end
  })
else
  M = setmetatable({}, {
    __index = function(_, k)
      print_err("Invalid Macro:  {0}", k)
    end
  })
end
require("Kernel.Tdr.macro")
require("AOV.CSExtension.OLDSYS_CUIEvent")
collectgarbage("collect")
print("memory before load shortcuts: {0}", collectgarbage("count"))
if UNITY_EDITOR then
  require("Kernel.Entry.Shortcuts_blacklisted")
end
require("Kernel.Entry.Shortcuts_fast")
require("Kernel.Entry.Shortcuts_lazy")
require("Kernel.Entry.Shortcuts_lua")
collectgarbage("collect")
print("memory after load shortcuts: {0}", collectgarbage("count"))
xlua.getpeer = peer.getpeer
xlua.setpeer = peer.setpeer
local TM = CS.CTextManager.instance

function T(k, ...)
  if type(k) == "number" then
    return TM:GetNumWithThousandSplit(k)
  end
  local pcount = select("#", ...)
  if pcount == 0 then
    return TM:GetText(k)
  end
  return TM:GetMeasureTextByParam(k, ...)
end

local function xlua_patch_member_func(type, funcName, genWrap)
  print("xlua_patch_member_func  {0} {1} {2}", type.FullName, ":", funcName)
  local r = debug.getregistry()
  local delayIndex = r.LuaDelayIndexs and r.LuaDelayIndexs[type]
  if delayIndex then
    delayIndex(nil, funcName)
  end
  local indexer = r.LuaIndexs[type]
  local _, objIndexer = debug.getupvalue(indexer, 1)
  objIndexer[funcName] = genWrap(objIndexer[funcName])
end

xlua_patch_member_func(typeof(U.MonoBehaviour), "StartCoroutine", function(original)
  return function(self, ...)
    if not self.gameObject.activeInHierarchy then
      local msg = "Coroutine couldn't be started because the the game object '" .. self.gameObject.name .. "' is inactive!"
      CS.DebugHelper.LogErrorAsException(debug.traceback(msg, 2))
      return
    end
    return original(self, ...)
  end
end)
if __ENABLE_CHECKED_GETCOMPONENT__ then
  xlua_patch_member_func(typeof(U.Component), "GetComponent", function(original)
    return function(self, type)
      local m = original(self, type)
      if __ENABLE_CHECKED_GETCOMPONENT__ and type == typeof(N.CUILuaView) then
        print("[WARN][DEPRECATED] U.Component.GetComponent(typeof(N.CUILuaView))  {0}", m and m.LuaModuleName)
      end
      return m
    end
  end)
  xlua_patch_member_func(typeof(U.GameObject), "GetComponent", function(original)
    return function(self, type)
      local m = original(self, type)
      if __ENABLE_CHECKED_GETCOMPONENT__ and type == typeof(N.CUILuaView) then
        print("[WARN][DEPRECATED] U.Component.GetComponent(typeof(N.CUILuaView))  {0}", m and m.LuaModuleName)
      end
      return m
    end
  end)
end
xlua_patch_member_func(typeof(U.Component), "GetLuaComponent", function()
  return function(self, module)
    local compos = self:GetComponents(typeof(N.CUILuaView))
    for i = 0, compos.Length - 1 do
      if require(compos[i].LuaModuleName) == module then
        return compos[i]
      end
    end
    return nil
  end
end)
xlua_patch_member_func(typeof(U.GameObject), "GetLuaComponent", function()
  return function(self, module)
    local compos = self:GetComponents(typeof(N.CUILuaView))
    for i = 0, compos.Length - 1 do
      if require(compos[i].LuaModuleName) == module then
        return compos[i]
      end
    end
    return nil
  end
end)
local type_IEnumerator_KeyValuePair_Object_Object__ = typeof(CS.System.Collections.Generic["IEnumerator`1[System.Collections.Generic.KeyValuePair`2[System.Object,System.Object]]"])
local type_IEnumerator = typeof(CS.System.Collections.IEnumerator)
local __AOV_ENABLE_FAST_ITERATOR__ = __AOV_XLUA_ENABLE_FAST_ITERATOR__

function xlua.GetEnumerator(enumerable)
  if not enumerable then
    return nil
  end
  if not __AOV_ENABLE_FAST_ITERATOR__ then
    local enumerator = enumerable:GetEnumerator()
    xlua.cast(enumerator, type_IEnumerator)
    return enumerator
  end
  if enumerable.__GetEnumeratorKVOO then
    local enumerator = enumerable:__GetEnumeratorKVOO()
    xlua.cast(enumerator, type_IEnumerator_KeyValuePair_Object_Object__)
    local meta = debug.getmetatable(enumerator)
    local MoveNext = meta.__index(nil, "MoveNext")
    local enumPeer = xlua.getpeer(enumerator)
    if not enumPeer then
      enumPeer = xlua.setpeer(enumerator, {}, false)
      enumPeer.Current = enumPeer
      
      function enumPeer:MoveNext()
        local hasVal, k, v = MoveNext(self)
        if hasVal then
          enumPeer.Key = k
          enumPeer.Value = v
        end
        return hasVal
      end
    end
    return enumerator
  elseif enumerable.__GetEnumerator then
    local enumerator = enumerable:__GetEnumerator()
    xlua.cast(enumerator, type_IEnumerator)
    local meta = debug.getmetatable(enumerator)
    local MoveNext = meta.__index(nil, "MoveNext")
    local enumPeer = xlua.getpeer(enumerator)
    if not enumPeer then
      enumPeer = xlua.setpeer(enumerator, {}, false)
      
      function enumPeer:MoveNext()
        local hasVal, current = MoveNext(self)
        if hasVal then
          enumPeer.Current = current
        end
        return hasVal
      end
    end
    return enumerator
  else
    print_err("xlua.GetEnumerator patch failed for {0}", enumerable:GetType().FullName)
  end
end
