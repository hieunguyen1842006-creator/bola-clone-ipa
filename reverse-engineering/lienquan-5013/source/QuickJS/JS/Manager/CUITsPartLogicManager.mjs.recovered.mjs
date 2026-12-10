/* ===== Module: <prebuilt-mod> ===== */
import { BaseManager } from "gameframework";
import { CPartLogicBase } from "gameframework";
import { bqlog } from "../Plugins/BqLog.mjs";

class CUITsPartLogicManager extends BaseManager {
  constructor() {
    this.partLogicDict = new Map();
  }
  DoInit() {
    if (N.CUITsPartLogic.isHaveLogic) {
      bqlog.SGameLog.info("CUITsPartLogicManager DoInit");
      N.CUITsPartLogic.StartTSPartLogicFun = this.StartTSPartLogicFun.bind(this);
      N.CUITsPartLogic.StoptTSPartLogicFun = this.StopTSPartLogicFun.bind(this);
      N.CUITsPartLogic.CallTsPartLogicFun = this.CallTsPartLogicFun.bind(this);
      bqlog.SGameLog.info("CUITsPartLogicManager DoInit Done");
      return;
    }
    bqlog.SGameLog.info("CUITsPartLogicManager isHaveLogic false");
  }
  DoUnInit() {
    N.CUITsPartLogic.ClearDelegate();
    if (this.partLogicDict) {
      bqlog.SGameLog.info(`CUITsPartLogicManager DoUnInit ${this.partLogicDict.size}`);
      for (const partLogic of this.partLogicDict.values()) {
        try {
          partLogic?.Stop();
        } catch (error) {
          N.reportErrorBugly(error);
        }
      }
    }
  }
  StartTSPartLogicFun(_instanceId, _com, logicModule, startParam) {
    if (this.TtyGetFromCache(_instanceId, startParam)) {
      return;
    }
    try {
      if (this.TtyGetFromCache(_instanceId, startParam)) {
        return;
      }
      if (logicModule) {
        for (const expName of Object.getOwnPropertyNames(logicModule)) {
          const expObj = logicModule[expName];
          if (!(this.CheckIsPartLogicClass(expObj))) {
            continue;
          }
          const partLogic = new expObj();
          if (!(partLogic)) {
            break;
          }
          this.partLogicDict.set(_instanceId, partLogic);
          partLogic.SetRootTrans(_com.transform, false);
          partLogic.Start(startParam);
          bqlog.SGameLog.info(`CUITsPartLogicManager partLogic.Start ${_instanceId}`);
          return undefined;
        }
      }
      return;
    } catch (error) {
      bqlog.SGameLog.error("CUITsPartLogicManager error = {0}", error);
    }
  }
  StopTSPartLogicFun(_instanceId) {
    const partLogic = this.partLogicDict.get(_instanceId);
    if (partLogic) {
      partLogic.Stop();
      this.partLogicDict.delete(_instanceId);
    }
  }
  CallTsPartLogicFun(_instanceId, functionName, param) {
    const partLogic = this.partLogicDict.get(_instanceId);
    if (partLogic?.[functionName]) {
      partLogic[functionName](param);
    }
  }
  CheckIsPartLogicClass(fn) {
    const propertyNames = Object.getOwnPropertyNames(fn);
    if (!propertyNames.includes("prototype")) {
      return false;
    }
    if (propertyNames.includes("arguments")) {
      return false;
    }
    for (const expName of Object.getOwnPropertyNames(CPartLogicBase.prototype)) {
      if (!(fn.prototype[expName] === undefined)) {
        continue;
      }
      return false;
    }
    return true;
  }
  TtyGetFromCache(_instanceId, startParam) {
    const partLogic = this.partLogicDict.get(_instanceId);
    if (partLogic) {
      partLogic.Start(startParam);
      return true;
    }
    return false;
  }
}
export { CUITsPartLogicManager };

