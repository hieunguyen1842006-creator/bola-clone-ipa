/* ===== Module: <prebuilt-mod> ===== */
import { AppManager } from "gameframework";
import { PuertsLogicManager } from "gameframework";
import { PuertsSystemManager } from "gameframework";

export function GetStackTrace() {
  const {stack} = new Error();
  if (stack) {
    return N.translateStacktrace(stack.substring(stack.indexOf("\n") + 1).trim());
  }
  return "";
}
export function JSONstringify(value) {
  try {
    const str = JSON.stringify(value);
    if (str.length >= (32 * 1024)) {
      console.error("should not serialize huge object");
    }
    return str;
  } catch (e) {
    console.error(e);
    return "";
  }
}
export function GetField(_object, fieldName) {
  const object = _object ?? (global);
  const field = object[fieldName];
  const value = (typeof field === "function" ? field.bind(object) : field);
  return value;
}
export function NewClass(Object, param) {
  if (param) {
    return new Object(param);
  }
  return new Object();
}
export function GetSystemField(sysPath, fieldName) {
  const app = AppManager.GetInstance().GetAppByAppId(0);
  const sysMgr = app.GetManager(PuertsSystemManager);
  const sysCls = N.importSync(sysPath).default;
  const sys = sysMgr.m_systemMap.m_interfaceTypeMap.get(sysCls);
  if (!sys) {
    return null;
  }
  return GetField(sys, fieldName);
}
export function GetBusinessLogicFeild(logicPath, fieldName) {
  const app = AppManager.GetInstance().GetAppByAppId(0);
  const logicMgr = app.GetManager(PuertsLogicManager);
  const logicCls = N.importSync(logicPath).default;
  const logics = logicMgr.m_logicTypeDict.get(logicCls);
  if (logics.length > 1) {
    console.error(`should not instantiate multiple BusinessLogic ${logicPath}::${fieldName}`);
  }
  if (logics.length <= 0) {
    return null;
  }
  const logic = logics[0];
  return GetField(logic, fieldName);
}

