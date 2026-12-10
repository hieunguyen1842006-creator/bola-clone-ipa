function table.pairsByKeys(t, f)
  local a = {}
  
  for n in pairs(t) do
    table.insert(a, n)
  end
  table.sort(a, f)
  local i = 0
  
  local function iter()
    i = i + 1
    if a[i] == nil then
      return nil
    else
      return a[i], t[a[i]]
    end
  end
  
  return iter
end

function table.shallowcopy(t)
  local t2 = {}
  for k, v in pairs(t) do
    t2[k] = v
  end
  return t2
end

function table.GetCount(t, ignoreCheck)
  if not ignoreCheck and UNITY_EDITOR and type(t) == "table" and 0 < #t then
    local count = 0
    for _ in pairs(t) do
      count = count + 1
    end
    if count == #t then
      print_err("for PURE array, please use #table, insteadof table.GetCount")
    end
    return count
  end
  local count = 0
  for _ in pairs(t) do
    count = count + 1
  end
  return count
end

function table.clone(t)
  local record = {}
  
  local function copy(o)
    if type(o) ~= "table" then
      return o
    elseif record[o] then
      return record[o]
    end
    local new = {}
    record[o] = new
    for k, v in pairs(o) do
      new[copy(k)] = copy(v)
    end
    return setmetatable(new, getmetatable(o))
  end
  
  return copy(t)
end

function table.keys(t, isArray)
  local keys = {}
  if type(t) == "table" then
    if isArray then
      for i = 1, #t do
        table.insert(keys, i)
      end
    else
      for k in pairs(t) do
        table.insert(keys, k)
      end
    end
  end
  return keys
end

function table.values(t, isArray)
  local values = {}
  if type(t) == "table" then
    if isArray then
      for _, r in ipairs(t) do
        table.insert(values, r)
      end
    else
      for _, v in pairs(t) do
        table.insert(values, v)
      end
    end
  end
  return values
end

function table.rm(t, predicate, isNotArray, ...)
  if type(t) ~= "table" then
    return t
  end
  if isNotArray then
    for k, v in pairs(t) do
      if predicate(k, v, ...) then
        t[k] = nil
      end
    end
  else
    local i, j, len = 1, 1, #t
    while i <= len do
      local r = t[i]
      t[i] = nil
      if not predicate(i, r, ...) then
        t[j] = r
        j = j + 1
      end
      i = i + 1
    end
  end
  return t
end

if UNITY_EDITOR then
  table.sort_original = table.sort_original or table.sort
  
  function table.sort(t, ...)
    if 20 < #t and type(t[1]) == "userdata" then
      print("[WARN] sort c# objects is slow! count: {0}", #t)
    end
    return table.sort_original(t, ...)
  end
end

function string.endsWith(str, ending)
  return ending == "" or str:sub(-#ending) == ending
end

function string.startsWith(str, start)
  return str:sub(1, #start) == start
end

function string.split(input, delimiter)
  input = tostring(input)
  delimiter = tostring(delimiter)
  if delimiter == "" then
    return false
  end
  local pos, arr = 0, {}
  for st, sp in function()
    return string.find(input, delimiter, pos, true)
  end, nil, nil do
    table.insert(arr, string.sub(input, pos, st - 1))
    pos = sp + 1
  end
  table.insert(arr, string.sub(input, pos))
  return arr
end

function string.isNilOrEmpty(value)
  return not value or value == ""
end

function math.round(v, bracket)
  bracket = bracket or 1
  local sign
  if v == 0 then
    sign = 0
  elseif 0 < v then
    sign = 1
  else
    sign = -1
  end
  return math.floor(v / bracket + sign * 0.5) * bracket
end

function math.precision(x, n)
  local m = 10 ^ n
  local y = math.floor(x * m + 0.5)
  local r = y / m
  local i, f = math.modf(r)
  return f == 0 and i or r
end

function math.isNilOrZero(value)
  return not value or value == 0
end

function table.shuffle(t)
  if type(t) ~= "table" then
    return
  end
  local tab = {}
  local index = 1
  while #t ~= 0 do
    local n = math.random(0, #t)
    if t[n] ~= nil then
      tab[index] = t[n]
      table.remove(t, n)
      index = index + 1
    end
  end
  return tab
end

function table.serialize(obj)
  local dataDumper = require("Kernel.Util.dumper")
  return dataDumper(obj, nil, true)
end

function table.unserialize(lua)
  assert(type(lua) == "string")
  return load(lua)()
end

function math.getbit(num, index)
  return (num & 1 << index) >> index
end

function math.setbit(num, index, value)
  if value == 0 then
    return num & ~(1 << index)
  else
    return num | 1 << index
  end
end

function table.mergeList(origin, t)
  for i, v in pairs(t) do
    origin[#origin] = v
  end
end

function table.clear(t)
  for i, v in pairs(t) do
    t[i] = nil
  end
end

function table.randomList(t)
  if t == nil or #t == 0 then
    return nil
  end
  local index = math.random(1, #t)
  return t[index]
end
