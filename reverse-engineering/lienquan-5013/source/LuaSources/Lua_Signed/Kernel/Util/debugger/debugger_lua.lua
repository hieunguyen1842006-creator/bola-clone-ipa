local DEBUGGER_MODULE = jit and "Kernel.Util.debugger.LuaDebugjit" or "Kernel.Util.debugger.LuaDebug"
local StartDebug = require(DEBUGGER_MODULE)
local util = require("Kernel.Util.xlua.util")
local U = CS.UnityEngine
if not INIT_LOADED_MODULES then
  INIT_LOADED_MODULES = {}
  for k, v in pairs(package.loaded) do
    INIT_LOADED_MODULES[k] = true
  end
end
local debugger = {}
debugger.wait1second = U.WaitForSeconds(1)

function debugger.AttachDebuggerLuaIde(behaviour)
  behaviour:StopAllCoroutines()
  local socket
  pcall(function()
    socket = require("socket")
  end)
  if not socket then
    return
  end
  local breakSocketHandle, debugXpCall = StartDebug("localhost", 7003)
  return behaviour:StartCoroutine(util.cs_generator(function()
    while true do
      if U.Input.GetKey(U.KeyCode.Period) then
        debugger.ReloadAllModules()
      end
      if breakSocketHandle then
        breakSocketHandle()
      end
      coroutine.yield(debugger.wait1second)
    end
  end))
end

function debugger.AttachDebuggerPanda(behaviour)
  require("Kernel.Util.debugger.LuaPanda").start("127.0.0.1", 8818)
end

function debugger.ReloadModule(moduleName)
  local SerializationHelper = require("AOV.Common.SerializationHelper")
  local Manager = require("Kernel.Common.Manager")
  local LuaGameFramework = require("AOV.LuaGameFramework")
  local oldModule = package.loaded[moduleName]
  local requiredName = moduleName
  if not oldModule then
    for k in pairs(package.loaded) do
      if k:lower() == moduleName:lower() then
        requiredName = k
        print_err("[XLUA] module path case does not match {0} {1}", moduleName, requiredName)
      end
    end
  end
  print("[debugger] reload module: {0}", requiredName)
  package.loaded[requiredName] = nil
  local newModule
  if type(oldModule) == "table" and oldModule ~= M then
    local isManager = oldModule.IsSubClassOf and oldModule.IsSubClassOf(Manager)
    if isManager then
      oldModule:UnInit()
      local oldClass = Class
      rawset(_G, "Class", function()
        return oldModule
      end)
      newModule = require(requiredName)
      rawset(_G, "Class", oldClass)
      oldModule:Init()
    else
      newModule = require(requiredName)
      for k, v in pairs(newModule) do
        oldModule[k] = v
      end
    end
  else
    newModule = require(requiredName)
  end
  package.loaded[requiredName] = oldModule or newModule
end

function debugger.ReloadAllModules()
  for k, v in pairs(package.loaded) do
    if not INIT_LOADED_MODULES[k] then
      print("[debugger] reload module: {0}", k)
      package.loaded[k] = nil
      require(k)
    end
  end
end

function debugger.DumpPeer()
  local fun = require("Kernel.Util.fun")
  local inspect = require("Kernel.Util.inspect")
  local util = require("Kernel.Util.xlua.util")
  local peer = require("Kernel.Common.peer")
  print("dump all lua functions referenced by C#")
  util.print_func_ref_by_csharp()
  local info = "PEER_TABLE count:" .. length(peer.peer_table) .. "\n" .. inspect(peer.peer_table)
  print(info)
  local of = io.open("luap.txt", "wb")
  of:write(info)
  of:close()
  local info = inspect(_G)
  local of = io.open("luag.txt", "wb")
  of:write(info)
  of:close()
  local info = inspect(debug.getregistry())
  local of = io.open("luar.txt", "wb")
  of:write(info)
  of:close()
end

return debugger
