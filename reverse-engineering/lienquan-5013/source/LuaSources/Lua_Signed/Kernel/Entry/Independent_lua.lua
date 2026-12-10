local util = require("Kernel.Util.xlua.util")

function N.LoadIndependentModule(codeList, dlc)
  if not N.ActivitySys.JWTInfoNtf then
    print_err("N.ActivitySys.JWTInfoNtf is nil \229\166\130\230\158\156\230\178\161\231\153\187\233\148\153\230\156\141\229\138\161\229\153\168\239\188\140\229\143\175\228\187\165\232\129\148\231\179\187\230\156\141\229\138\161\229\153\168\232\167\163\229\134\179 M.SCID_JWTINFO_NTF = 14100")
    return false
  end
  if not N.DLCDowloanderMgrExten.IsTypedDLCDownload(N.DLCDownloaderMgrImp.instance, dlc) then
    N.DLCDownloadUISystem.instance:TryDownloadDLCByType(dlc)
    return false
  end
  local prefixPath = "UGUI/Independent/"
  local extension = ".lua.txt"
  for _, path in pairs(codeList) do
    assert(path:startsWith(prefixPath) and path:endsWith(extension))
    local relPath = path:sub(#prefixPath + 1)
    local moduleName = relPath:sub(1, -(#extension + 1)):gsub("/", ".")
    if not package.loaded[moduleName] then
      local r = N.CResourceManager.instance:GetResource(path, typeof(U.TextAsset), N.enResourceType.UIPrefab)
      if not (r and r.m_content) or not r.m_content.m_data then
        print_err("no such source {0}", path)
        return false
      end
      local f, err = load(r.m_content.m_data, "@" .. relPath)
      if f then
        local ok, module = xpcall(f, print_err)
        if not ok then
          return false
        end
        package.loaded[moduleName] = module
        print("DLC module loaded: {0} {1}", moduleName, path)
      else
        print_err(err)
        return false
      end
    end
  end
  return true
end
