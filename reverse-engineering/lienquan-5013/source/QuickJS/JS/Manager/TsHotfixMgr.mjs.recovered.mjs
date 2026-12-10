/* ===== Module: <prebuilt-mod> ===== */
import { bqlog } from "../Plugins/BqLog.mjs";

var HotType;
export function TsILHotFunction(funID, args) {
  if (args != null) {
    bqlog.SGameLog.info("TsILHotFunction... {} argLength = {}", funID, args.Length);
  }
  const fun = HotfixFuncionMgr.get_function(funID);
  if (fun) {
    const lastState = N.TsHotfixBoolWrapper.isNeedHot.get_Item(funID);
    if (lastState === HotType.HT_INSERT_BACK) {
      N.TsHotfixBoolWrapper.SetNeedHotFlag(funID, HotType.HT_NONE);
    }
    const result = fun(args);
    if (lastState === HotType.HT_INSERT_BACK) {
      N.TsHotfixBoolWrapper.SetNeedHotFlag(funID, HotType.HT_INSERT_BACK);
    }
    return result;
  }
  return null;
}
(function (HotType) {
  HotType.HT_NONE = 0;
  HotType[0] = "HT_NONE";
  HotType.HT_REPLACE = 1;
  HotType[1] = "HT_REPLACE";
  HotType.HT_INSERT = 2;
  HotType[2] = "HT_INSERT";
  HotType.HT_INSERT_BACK = 3;
  HotType[3] = "HT_INSERT_BACK";
})(HotType || (HotType = {}));
class HotfixFuncionMgr {
  static register_hotfix_function(funID, flag, func) {
    bqlog.SGameLog.info("HotfixFuncionMgr set {} {}", funID, flag);
    N.TsHotfixBoolWrapper.SetNeedHotFlag(funID, flag);
    this.mappings.set(funID, func);
  }
  static get_function(funID) {
    return this.mappings.get(funID);
  }
  static set_hotfix_flag(funID, flag) {
    N.TsHotfixBoolWrapper.SetNeedHotFlag(funID, flag);
  }
  static register_net_command(page, commonKey, func) {
    N.TsHotfixBoolWrapper.RegisterDebugCommand(page, commonKey);
    this.mappingsNetCommon.set(`${page}_${commonKey}`, func);
    bqlog.SGameLog.info("register_net_command set {} {}", page, commonKey);
  }
  static NetCommand(page, commonKey) {
    const fun = this.mappingsNetCommon.get(`${page}_${commonKey}`);
    if (fun) {
      return fun();
    }
    return null;
  }
}
HotfixFuncionMgr.mappings = new Map();
HotfixFuncionMgr.mappingsNetCommon = new Map();
export { HotType };
export { HotfixFuncionMgr };

