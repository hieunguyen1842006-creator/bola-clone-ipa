local assert, type, getmetatable, rawget, pcall, debug, rawset, pairs, setmetatable, UNITY_EDITOR = assert, type, getmetatable, rawget, pcall, debug, rawset, pairs, setmetatable, _ENV.UNITY_EDITOR
local peer_table = setmetatable({}, {__mode = "k"})

local function setpeer(userdata, peer, lifeHolderUI)
  assert(peer == nil or type(peer) == "table")
  peer_table[userdata] = peer
  local csobj_mt = getmetatable(userdata)
  csobj_mt = csobj_mt.__csobj_mt or csobj_mt
  local meta = peer == nil and csobj_mt or {__csobj_mt = csobj_mt}
  if peer ~= nil then
    for k, v in pairs(csobj_mt) do
      rawset(meta, k, v)
    end
    local csobj_index, csobj_newindex = csobj_mt.__index, csobj_mt.__newindex
    
    function meta.__index(obj, k)
      local v = peer[k]
      if v ~= nil then
        return v
      end
      return csobj_index(obj, k)
    end
    
    function meta.__newindex(obj, k, v)
      if peer[k] ~= nil then
        peer[k] = v
        return
      end
      local s = pcall(csobj_newindex, obj, k, v)
      if not s then
        peer[k] = v
      end
    end
  end
  debug.setmetatable(userdata, meta)
  if lifeHolderUI then
    local holderPeer = peer_table[lifeHolderUI]
    holderPeer.__hold_userdata = holderPeer.__hold_userdata or {}
    holderPeer.__hold_userdata[userdata] = true
  elseif lifeHolderUI == nil and UNITY_EDITOR then
    print_err("you should pass lifeHolder to hold life of userdata, or else it will be garbage collected")
  end
  return peer
end

local function getpeer(userdata)
  return peer_table[userdata]
end

return {
  setpeer = setpeer,
  getpeer = getpeer,
  peer_table = peer_table
}
