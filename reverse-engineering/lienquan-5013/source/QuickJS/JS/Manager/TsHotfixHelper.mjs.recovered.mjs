/* ===== Module: <prebuilt-mod> ===== */
import { bqlog } from "../Plugins/BqLog.mjs";
import { HotfixFuncionMgr } from "./TsHotfixMgr.mjs";
import { HotType } from "./TsHotfixMgr.mjs";

function InitNetCommand() {
  HotfixFuncionMgr.register_hotfix_function(3, HotType.HT_REPLACE, function (args) {
    bqlog.SGameLog.info("TsHotfixCommon TsHotfixCommon custom js code NetCommand {} {}", args.GetValue(1), args.GetValue(2));
    HotfixFuncionMgr.NetCommand(args.GetValue(1), args.GetValue(2));
  });
}
export function DelayExeHotFix() {
  bqlog.SGameLog.info("TsHotfixCommon DelayExeHotFix ...");
}
function openForm_HierarchyDebug() {
  const formPath = `${N.CUIUtility.s_Form_Common_Dir}Form_HierarchyDebug.prefab`;
  let dumpHierarchyForm = N.OLDSYS_CUIManager.GetInstance().GetForm(formPath);
  if (dumpHierarchyForm === null) {
    dumpHierarchyForm = N.OLDSYS_CUIManager.GetInstance().OpenForm(formPath, false);
  }
  if (dumpHierarchyForm === null) {
    const rootObj = dumpHierarchyForm.transform.Find("MobileHierarchy");
    if (rootObj === null) {
      rootObj.gameObject.CustomSetActive(true);
    }
  }
}
function clear_one_config(configStr) {
  const parts = configStr.split(",");
  const timeStr = (parts[0] ?? ("")).trim();
  const boxStr = (parts[1] ?? ("")).trim();
  const subdir = (parts[2] ?? ("")).trim() || ("bqLog");
  const nameFilter = (parts[3] ?? ("")).trim();
  const clearTimeNum = parseInt(timeStr, 10);
  if (isNaN(clearTimeNum)) {
    bqlog.SGameLog.error("[clear_log_files] invalid config: {0}", configStr);
    return;
  }
  const is_box = (isNaN(parseInt(boxStr, 10)) ? 1 : parseInt(boxStr, 10));
  bqlog.SGameLog.info("[clear_log_files] config: {0}", configStr);
  const logdir = CSharp.bq.log.get_file_base_dir(is_box);
  const clearpath = `${logdir}/${subdir}`;
  const ioDir = CSharp.System.IO.Directory;
  const ioFile = CSharp.System.IO.File;
  const ioPath = CSharp.System.IO.Path;
  if (!ioDir.Exists(clearpath)) {
    bqlog.SGameLog.info("[clear_log_files] directory not found: {0}", clearpath);
    return;
  }
  const datePattern = /\d{8}/g;
  const isBqLogDir = subdir === "bqLog";
  let deletedCount = 0;
  const tryDeleteFile = function (file) {
    try {
      ioFile.Delete(file);
      deletedCount += 1;
      bqlog.SGameLog.info("[clear_log_files] deleted: {0}", file);
      return;
    } catch (e) {
      bqlog.SGameLog.error("[clear_log_files] failed to delete {0}: {1}", file, e);
    }
  };
  let timeApiWarned = false;
  const getFileDateNum = function (file) {
    const staticMethods = ["GetLastWriteTime", "GetCreationTime", "GetLastAccessTime"];
    for (const m of staticMethods) {
      const fn = ioFile[m];
      if (!((typeof fn === "function"))) {
        continue;
      }
      try {
        const t = fn.call(ioFile, file);
        if (t) {
          return t.Year * 10000 + t.Month * 100 + t.Day;
        }
      } catch (e) {
      }
    }
    try {
      const FileInfoCls = CSharp.System.IO.FileInfo;
      if (typeof FileInfoCls === "function") {
        const fi = new FileInfoCls(file);
        t = fi.LastWriteTime ?? (fi.CreationTime);
        if (t) {
          return t.Year * 10000 + t.Month * 100 + t.Day;
        }
      }
    } catch (e) {
    }
    if (!timeApiWarned) {
      timeApiWarned = true;
      bqlog.SGameLog.error("[clear_log_files] no available file-time API (GetLastWriteTime/GetCreationTime/FileInfo not bound), subdir: {0}", subdir);
    }
    return -1;
  };
  const isFileExpired = function (file, fileName) {
    if (isBqLogDir) {
      const matches = fileName.match(datePattern);
      if (!matches) {
        return false;
      }
      for (const dateStr of matches) {
        const dateNum = parseInt(dateStr, 10);
        if (!(dateNum >= 20200101)) {
          continue;
        }
        if (!(dateNum <= 20991231)) {
          continue;
        }
        if (!(dateNum <= clearTimeNum)) {
          continue;
        }
        return true;
      }
      return false;
    }
    const fileDateNum = getFileDateNum(file);
    if (fileDateNum < 0) {
      return false;
    }
    return fileDateNum <= clearTimeNum;
  };
  const processDirectory = function (dir) {
    try {
      const files = ioDir.GetFiles(dir);
      for (let i = 0; i < files.Length; i += 1) {
        const file = files.get_Item(i);
        const fileName = ioPath.GetFileName(file);
        if (nameFilter !== "") {
          if (fileName.indexOf(nameFilter) < 0) {
            continue;
          }
        }
        if (isFileExpired(file, fileName)) {
          tryDeleteFile(file);
        }
      }
      const subDirs = ioDir.GetDirectories(dir);
      for (i = 0; i < subDirs.Length; i += 1) {
        processDirectory(subDirs.get_Item(i));
      }
      return;
    } catch (e) {
      bqlog.SGameLog.error("[clear_log_files] error processing dir {0}: {1}", dir, e);
    }
  };
  processDirectory(clearpath);
  bqlog.SGameLog.info("[clear_log_files] config done, deleted {0} files", deletedCount);
}
function clear_log_files() {
  const clear_log_time = N.ccs.get_settings_value_string("bq.clear_log_time", "");
  if (clear_log_time === "") {
    return;
  }
  const PREFS_KEY_LAST_CLEAR = "bq.clear_log_last_time";
  const clearIntervalSecs = Number(N.ccs.get_settings_value_integer("bq.clear_log_interval", 0n));
  if (clearIntervalSecs > 0) {
    const lastClearTime = CSharp.UnityEngine.PlayerPrefs.GetInt(PREFS_KEY_LAST_CLEAR, 0);
    if (lastClearTime > 0) {
      const now = Math.floor(Date.now() / 1000);
      const elapsed = now - lastClearTime;
      if (elapsed < clearIntervalSecs) {
        bqlog.SGameLog.info("[clear_log_files] skip, last clear was {0}s ago, interval: {1}s", elapsed, clearIntervalSecs);
        return;
      }
    }
  }
  bqlog.SGameLog.info("[clear_log_files] clear_log_time: {0}", clear_log_time);
  const configs = clear_log_time.split(";");
  for (const cfg of configs) {
    const trimmed = cfg.trim();
    if (trimmed === "") {
      continue;
    }
    clear_one_config(trimmed);
  }
  if (clearIntervalSecs > 0) {
    CSharp.UnityEngine.PlayerPrefs.SetInt(PREFS_KEY_LAST_CLEAR, Math.floor(Date.now() / 1000));
    CSharp.UnityEngine.PlayerPrefs.Save();
  }
}
InitNetCommand();
HotfixFuncionMgr.register_hotfix_function(0, HotType.HT_REPLACE, function (args) {
  bqlog.SGameLog.info("TsHotfixCommon TsHotfixCommon custom js code TestFun0... v1={} v2={} ", args.GetValue(1), args.GetValue(2));
  const go = new U.GameObject();
  go.name = "Test";
  return go;
});
HotfixFuncionMgr.register_hotfix_function(1, HotType.HT_INSERT, function (args) {
  bqlog.SGameLog.info("TsHotfixCommon custom js code TestFun1... {}", (args ? "args" : "null"));
  return null;
});
HotfixFuncionMgr.register_hotfix_function(2, HotType.HT_INSERT_BACK, function (args) {
  bqlog.SGameLog.info("TsHotfixCommon custom js code TestFun2... {}", (args ? "args" : "null"));
  if (args.Length > 0) {
    bqlog.SGameLog.info("TsHotfixCommon custom js code args[0] addr:{}", args.GetValue(1));
  }
  return null;
});
HotfixFuncionMgr.register_hotfix_function(4, HotType.HT_REPLACE, function (args) {
  bqlog.SGameLog.info("TsHotfixCommon custom js code TestFun4... {} {}", args.GetValue(1), args.GetValue(2));
  const ien = puerts.cs_generator(function* () {
    yield null;
    bqlog.SGameLog.info("TsHotfixCommon custom js code 4 IEnumerator ien1 ...");
    yield null;
    bqlog.SGameLog.info("TsHotfixCommon custom js code 4 IEnumerator ien2 ...");
    yield null;
  });
  return ien;
});
HotfixFuncionMgr.register_hotfix_function(27643, HotType.HT_INSERT, function (args) {
  bqlog.SGameLog.info("TsHotfixCommon custom js code TestFun27643... {}", (args ? "args" : "null"));
  return null;
});
if (N.ccs.get_settings_value_bool("bq.LingBao.time", false)) {
  HotfixFuncionMgr.register_hotfix_function(11572, HotType.HT_REPLACE, function (args) {
    const obj = args.GetValue(0);
    const data = N.GameDataMgr.ResLingBaoShopCfgDatabin.GetDataByKey(obj.m_baseID, 31);
    if (data === null) {
      bqlog.SGameLog.info("TsHotfixCommon custom js code TestFun11572... data is null");
      return null;
    }
    obj.m_showInMgr = data.bShowInManager === 1;
    obj.m_onTime = N.Utility.DatetimeToTimestamp(data.stSaleInfo.stOnOffTime.ullOnTime);
    obj.m_endTime = N.Utility.DatetimeToTimestamp(data.stSaleInfo.stOnOffTime.ullOffTime);
    if (N.ccs.get_settings_value_bool("bq.LingBao.log", false)) {
      bqlog.SGameLog.info("TsHotfixCommon custom js code TestFun11572... data updated {} {}", obj.m_onTime, obj.m_endTime);
    }
    return null;
  });
  HotfixFuncionMgr.register_hotfix_function(11590, HotType.HT_REPLACE, function (args) {
    const obj = args.GetValue(0);
    const data = N.GameDataMgr.ResLingBaoShopCfgDatabin.GetDataByKey(obj.m_baseID, 32);
    if (data === null) {
      bqlog.SGameLog.info("TsHotfixCommon custom js code TestFun11590... data is null");
      return null;
    }
    obj.m_showInMgr = data.bShowInManager === 1;
    obj.m_onTime = N.Utility.DatetimeToTimestamp(data.stSaleInfo.stOnOffTime.ullOnTime);
    obj.m_endTime = N.Utility.DatetimeToTimestamp(data.stSaleInfo.stOnOffTime.ullOffTime);
    if (N.ccs.get_settings_value_bool("bq.LingBao.log", false)) {
      bqlog.SGameLog.info("TsHotfixCommon custom js code TestFun11590... data updated {} {}", obj.m_onTime, obj.m_endTime);
    }
    return null;
  });
  HotfixFuncionMgr.register_hotfix_function(11585, HotType.HT_REPLACE, function (args) {
    const obj = args.GetValue(0);
    if (!obj.m_showInMgr) {
      return false;
    }
    const curTime = N.CRoleInfo.GetCurrentUTCTime();
    if (obj.m_endTime === 0 || (obj.m_endTime === 4294967295.0)) {
      return curTime >= obj.m_onTime;
    }
    return curTime >= obj.m_onTime && (curTime < obj.m_endTime);
  });
}
HotfixFuncionMgr.register_net_command("TsHotfixCommon", "CommandTsTest1", function () {
  bqlog.SGameLog.info("TsHotfixCommon custom js code TsHotfixCommon.CommandTsTest1 ...");
});
HotfixFuncionMgr.register_net_command("TsHotfixCommon", "CommandTsTest2", function () {
  bqlog.SGameLog.info("TsHotfixCommon custom js code TsHotfixCommon.CommandTsTest2 ...");
});
HotfixFuncionMgr.register_net_command("TsHotfixCommon", "CommandTsTest3", function () {
  bqlog.SGameLog.info("TsHotfixCommon custom js code TsHotfixCommon.CommandTsTest3 ...");
});
HotfixFuncionMgr.register_net_command("LobbyDebugCommand", "ShowLobbyOnly", function () {
  bqlog.SGameLog.info("LobbyDebugCommand ShowLobbyOnly ...");
  const forms = N.CUIManager.GetInstance().GetForms();
  for (let i = 0; i < forms.Count; i++) {
    const form = forms.get_Item(i);
    if (form.m_formPath === N.CLobbySystem.LOBBY_FORM_PATH) {
      form.Appear();
    } else {
      form.Hide();
    }
  }
});
HotfixFuncionMgr.register_net_command("LobbyDebugCommand", "ShowOtherStep", function () {
  bqlog.SGameLog.info("LobbyDebugCommand ShowOtherStep ...");
  const forms = N.CUIManager.GetInstance().GetForms();
  for (let i = 0; i < forms.Count; i++) {
    const form = forms.get_Item(i);
    if (form.IsHided()) {
      bqlog.SGameLog.info("LobbyDebugCommand ShowOtherStep ...{0}", form.m_formPath);
      form.Appear();
      return;
    }
  }
});
HotfixFuncionMgr.register_net_command("LobbyDebugCommand", "HideAllLobbyNode", function () {
  bqlog.SGameLog.info("LobbyDebugCommand HideAllLobbyNode ...");
  const lobby = N.CUIManager.GetInstance().GetForm(N.CLobbySystem.LOBBY_FORM_PATH);
  if (lobby === null) {
    let node = lobby.m_root.transform.Find("LeftNodeRoot");
    if (node === null) {
      node.gameObject.SetActive(false);
    }
    node = lobby.m_root.transform.Find("LobbyLeftBottom");
    if (node === null) {
      node.gameObject.SetActive(false);
    }
    node = lobby.m_root.transform.Find("LobbyBottom");
    if (node === null) {
      node.gameObject.SetActive(false);
    }
    node = lobby.m_root.transform.Find("BtnCon");
    if (node === null) {
      node.gameObject.SetActive(false);
    }
    node = lobby.m_root.transform.Find("PlayerHead");
    if (node === null) {
      node.gameObject.SetActive(false);
    }
    node = lobby.m_root.transform.Find("RightBottom");
    if (node === null) {
      node.gameObject.SetActive(false);
    }
  }
});
HotfixFuncionMgr.register_net_command("LobbyDebugCommand", "ShowLobbyNodeStep", function () {
  bqlog.SGameLog.info("LobbyDebugCommand HideAllLobbyNode ...");
  const lobby = N.CUIManager.GetInstance().GetForm(N.CLobbySystem.LOBBY_FORM_PATH);
  if (lobby === null) {
    let node = lobby.m_root.transform.Find("LeftNodeRoot");
    if (node === null) {
      if (node.gameObject.activeSelf === false) {
        bqlog.SGameLog.info("LobbyDebugCommand HideAllLobbyNode ...{0}", node.name);
        node.gameObject.SetActive(true);
        return;
      }
    }
    node = lobby.m_root.transform.Find("LobbyLeftBottom");
    if (node === null) {
      if (node.gameObject.activeSelf === false) {
        bqlog.SGameLog.info("LobbyDebugCommand HideAllLobbyNode ...{0}", node.name);
        node.gameObject.SetActive(true);
        return;
      }
    }
    node = lobby.m_root.transform.Find("LobbyBottom");
    if (node === null) {
      if (node.gameObject.activeSelf === false) {
        bqlog.SGameLog.info("LobbyDebugCommand HideAllLobbyNode ...{0}", node.name);
        node.gameObject.SetActive(true);
        return;
      }
    }
    node = lobby.m_root.transform.Find("BtnCon");
    if (node === null) {
      if (node.gameObject.activeSelf === false) {
        bqlog.SGameLog.info("LobbyDebugCommand HideAllLobbyNode ...{0}", node.name);
        node.gameObject.SetActive(true);
        return;
      }
    }
    node = lobby.m_root.transform.Find("PlayerHead");
    if (node === null) {
      if (node.gameObject.activeSelf === false) {
        bqlog.SGameLog.info("LobbyDebugCommand HideAllLobbyNode ...{0}", node.name);
        node.gameObject.SetActive(true);
        return;
      }
    }
    node = lobby.m_root.transform.Find("RightBottom");
    if (node === null) {
      if (node.gameObject.activeSelf === false) {
        bqlog.SGameLog.info("LobbyDebugCommand HideAllLobbyNode ...{0}", node.name);
        node.gameObject.SetActive(true);
        return;
      }
    }
  }
});
HotfixFuncionMgr.register_net_command("LobbyDebugCommand", "HideLobbyEffect", function () {
  bqlog.SGameLog.info("LobbyDebugCommand HideLobbyEffect ...");
  const lobby = N.CUIManager.GetInstance().GetForm(N.CLobbySystem.LOBBY_FORM_PATH);
  if (lobby === null) {
    lobby.m_root.transform.Find("Eff_Dimension_up").gameObject.SetActive(!lobby.m_root.transform.Find("Eff_Dimension_up").gameObject.activeSelf);
    lobby.m_root.transform.Find("LobbyBottom/LobbyBottom/Eff_Dimension_down").gameObject.SetActive(!lobby.m_root.transform.Find("LobbyBottom/LobbyBottom/Eff_Dimension_down").gameObject.activeSelf);
  }
});
HotfixFuncionMgr.register_net_command("LobbyDebugCommand", "ShowLobbyTop", function () {
  bqlog.SGameLog.info("LobbyDebugCommand ShowLobbyTop ...");
  const lobby = N.CUIManager.GetInstance().GetForm(N.CLobbySystem.LOBBY_FORM_PATH);
  if (lobby === null) {
    if (lobby.Priority === 1) {
      lobby.Priority = 9;
      return;
    }
    lobby.Priority = 1;
  }
});
HotfixFuncionMgr.register_net_command("LobbyDebugCommand", "HideLobbyBottom", function () {
  bqlog.SGameLog.info("LobbyDebugCommand HideLobbyBottom ...");
});
HotfixFuncionMgr.register_net_command("LobbyDebugCommand", "chanfei_test", function () {
});
HotfixFuncionMgr.register_net_command("LobbyDebugCommand", "openForm_HierarchyDebug", function () {
  openForm_HierarchyDebug();
});
HotfixFuncionMgr.register_net_command("CcsReflectWindow", "OpenSetCcsWindow", function () {
  bqlog.SGameLog.info("[LobbyDebugCommand] OpenSetCcsWindow");
  N.CcsReflectCmd.OpenSetCcsWindow();
});
HotfixFuncionMgr.register_net_command("LobbyDebugCommand", "ExecCommonTsTestCCS", function () {
  if (N.TsHotfixTest.instance.CommonTsTest9999() === null) {
    bqlog.SGameLog.info("return CommonTsTest9999 success");
  }
});
clear_log_files();

