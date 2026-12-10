local getinfo, error, rawset, rawget = debug.getinfo, error, rawset, _ENV.rawget
local mt = getmetatable(_G)
if mt == nil then
  mt = {}
  setmetatable(_G, mt)
end
mt.__declared = {OriginalRequire = true}

local function namewhat()
  local d = getinfo(4, "n")
  return d and d.namewhat or "nil"
end

function mt.__newindex(t, n, v)
  if not mt.__declared[n] then
    local w = namewhat()
    if w ~= "global" and w ~= "nil" then
      error("assign to undeclared variable '" .. n .. "'", 2)
    end
    mt.__declared[n] = true
  end
  rawset(t, n, v)
end

function mt.__index(t, n)
  local w = namewhat()
  if not mt.__declared[n] and w ~= "global" and w ~= "nil" then
    error("variable '" .. n .. "' is not declared", 2)
  end
  return rawget(t, n)
end
