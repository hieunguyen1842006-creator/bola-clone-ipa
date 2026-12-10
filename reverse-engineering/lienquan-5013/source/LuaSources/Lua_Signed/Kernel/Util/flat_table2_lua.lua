local TdrDefineLoader = require("Kernel.Tdr.TdrDefineLoader")
local string_unpack = string.unpack

local function read_int32_le(c, p)
  return string_unpack("i4<", c, p)
end

local function ensure_tdr_loader(t)
  if not t.__flat_tdr_loader_clt and not t.__flat_tdr_loader_svr then
    local table_config = t.cfg
    if table_config.file then
      t.__flat_tdr_loader_clt = TdrDefineLoader.LoadOnce()[table_config.type]
      if table_config.svr_type then
        t.__flat_tdr_loader_svr = TdrDefineLoader.LoadOnce()[table_config.svr_type]
      end
    else
      t.__flat_tdr_loader_svr = TdrDefineLoader.LoadOnce()[table_config.type]
    end
  end
end

local function unpack_line_clt(c, tdrdefine, p)
  local len, offset = read_int32_le(c, p)
  local rc, line, rs = tdrdefine.unpackle(c:sub(offset, offset + len - 1))
  if rc == 0 then
    return line, offset + len
  else
    print_err("flat_table2, unpack_line_clt error: {0} {1}", rc, rs)
    return nil, offset + len
  end
end

local function unpack_line_svr(content, tdrdefine)
  local rc, line, rs = tdrdefine.unpack(content)
  if rc == 0 then
    return line
  else
    print_err("flat_table2, unpack_line_svr error: {0} {1}", rc, rs)
    return nil
  end
end

local function get_from_compact_data(t, k)
  ensure_tdr_loader(t)
  local clt_bytes_offset, clt_data, svr_bytes, svr_data
  if t.svr_bytes then
    svr_bytes = t.svr_bytes[k]
    if svr_bytes ~= nil then
      svr_data = unpack_line_svr(svr_bytes, t.__flat_tdr_loader_svr)
    end
  end
  if t.clt_bytes and t.clt_bytes_offsets then
    clt_bytes_offset = t.clt_bytes_offsets[k]
    if clt_bytes_offset ~= nil then
      clt_data = unpack_line_clt(t.clt_bytes, t.__flat_tdr_loader_clt, clt_bytes_offset)
    end
  end
  local d = clt_data or svr_data
  if not d then
    return
  end
  if clt_data and svr_data then
    for k, v in pairs(svr_data) do
      clt_data[k] = v
    end
  end
  return t.cfg.extension and N.GameDataMgr.instance:ExtendDataLine(d, t.cfg.extension) or d
end

local function collect_keys_to_keymap(tbl, keys, count)
  keys, count = keys or {}, count or 0
  if not tbl then
    return keys, count
  end
  for k, v in pairs(tbl) do
    if not keys[k] then
      keys[k] = true
      count = count + 1
    end
  end
  return keys, count
end

local flat_table_meta = {
  __pairs = function(t)
    if USE_FLAT_DATA_TABLE_PAIRS_META and t.__is_flat_table then
      local keys, count = collect_keys_to_keymap(t.clt_bytes_offsets)
      keys, count = collect_keys_to_keymap(t.svr_bytes, keys, count)
      if 50 < count then
        print("\233\129\141\229\142\134\232\161\168\230\160\188\230\128\167\232\131\189\229\190\136\229\183\174!\232\175\183\233\133\140\230\131\133\229\164\132\231\144\134 {0} {1}", t.cfg.field, t.cfg.type)
      end
      return function(t, k)
        local k = next(keys, k)
        return k, get_from_compact_data(t, k)
      end, t, nil
    else
      return next, t, nil
    end
  end,
  __index = function(t, k)
    return get_from_compact_data(t, k)
  end,
  __newindex = function(t, k, v)
    if type(v) == "string" then
      if not t.svr_bytes then
        t.svr_bytes = {}
      end
      t.svr_bytes[k] = v
    elseif type(v) == "number" then
      assert(t.clt_bytes)
      if not t.clt_bytes_offsets then
        t.clt_bytes_offsets = {}
      end
      t.clt_bytes_offsets[k] = v
    else
      assert(false)
    end
  end,
  __len = function(t)
    local count = 0
    for _ in pairs(t) do
      count = count + 1
    end
    return count
  end
}

local function flat_table(data, table_config, client_bytes)
  if getmetatable(data) == flat_table_meta then
    print_err("data is flat table already!")
    return data
  elseif data.__is_flat_table then
    setmetatable(data, flat_table_meta)
    return data
  end
  assert(table_config)
  local t = {
    __is_flat_table = true,
    __flat_tdr_loader_clt = false,
    __flat_tdr_loader_svr = false,
    clt_bytes_offsets = false,
    cfg = table_config,
    clt_bytes = client_bytes or false,
    svr_bytes = false
  }
  ensure_tdr_loader(t)
  setmetatable(t, flat_table_meta)
  for k, v in pairs(data) do
    t[k] = v.__bytes_offset
  end
  return t
end

return flat_table
