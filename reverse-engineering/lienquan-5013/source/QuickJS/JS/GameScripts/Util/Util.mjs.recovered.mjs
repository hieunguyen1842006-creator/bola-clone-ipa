/* ===== Module: <prebuilt-mod> ===== */
import { PuertsEventRouter } from "gameframework";
import { PuertsTimerManager } from "gameframework";
import { appInstance } from "../../MainApp.mjs";

let increasingCallId = 100000;
class Utils {
  static LoadSystemModule(moduleName) {
    const {JsEnvManager} = CSharp.com.tencent.pandora;
    JsEnvManager.DoFile(`InGamePath:JS/GameScripts/GameSystem/${moduleName}/Main.mjs`);
  }
  static GenId() {
    increasingCallId += 1;
    return increasingCallId;
  }
  static TsAddEventListener(eventStr, callBack, target) {
    appInstance.GetManager(PuertsEventRouter).AddEventListener(eventStr, callBack, target);
  }
  static TsRemoveEventListener(eventStr, callBack, target) {
    appInstance.GetManager(PuertsEventRouter).RemoveEventListener(eventStr, callBack, target);
  }
  static TsDispatchEvent(eventStr, data) {
    appInstance.GetManager(PuertsEventRouter).DispatchEvent(eventStr, data);
  }
  static DispatchAfter(time, func) {
    const timer = appInstance.GetManager(PuertsTimerManager).AddTimer(time, 1, new CSharp.System.Action(function () {
      appInstance.GetManager(PuertsTimerManager).RemoveTimer(timer);
      if (func) {
        func();
      }
    }));
  }
  static DispatchAsync(func) {
    this.DispatchAfter(0, func);
  }
  static GetGlobeValue(num) {
    const value = N.TdrData.globalInfoDatabin.get(num);
    if (value) {
      return value.dwConfValue;
    }
    return 0;
  }
  static GetSrv2CltGlobalValue(num) {
    return 0;
  }
  static GetSrv2CltGlobalTextValue(num) {
    return "";
  }
  static GetMultiAreaGlobalInfoValue(num) {
    return N.GameDataMgr.GetGlobeValue(num);
  }
  static RandomNum(minNum, maxNum) {
    const range = maxNum - minNum;
    const rand = Math.random();
    return minNum + Math.round(rand * range);
  }
  static NewTinyList(type) {
    const LstViewType = puerts.$generic(CSharp.UnityService.Collections.TinyList$1, type);
    return new LstViewType();
  }
  static NewListView(type) {
    const LstViewType = puerts.$generic(CSharp.ListView$1, type);
    return new LstViewType();
  }
  static NewList(type) {
    const ListType = puerts.$generic(CSharp.System.Collections.Generic.List$1, type);
    return new ListType();
  }
  static NewTinyValueList(type) {
    const ListType = puerts.$generic(CSharp.UnityService.Collections.TinyValueList$1, type);
    return new ListType();
  }
  static NewNumberList(type, data) {
    const list = Utils.NewList(type);
    if (data) {
      for (const value of data) {
        list.Add(value);
      }
    }
    return list;
  }
  static NewStringList(data) {
    const list = Utils.NewList(CSharp.System.String);
    if (data) {
      for (const value of data) {
        list.Add(value);
      }
    }
    return list;
  }
  static NewDictionary(type1, type2) {
    const DictionaryType = puerts.$generic(CSharp.System.Collections.Generic.Dictionary$2, type1, type2);
    return new DictionaryType();
  }
  static FormatString(format, ...args) {
    return format.replace(/{(\d+)}/g, function (match, index) {
      if (typeof args[index] !== undefined) {
        return args[index];
      }
      return match;
    });
  }
  static IsStringNullOrEmpty(str) {
    return str === null || (str === undefined || (str === ""));
  }
  static NewNumberArray(type, data) {
    const array = CSharp.System.Array.CreateInstance(puerts.$typeof(type), data.length);
    for (let i = 0; i < data.length; i++) {
      array.set_Item(i, data[i]);
    }
    return array;
  }
  static NewStringArray(data) {
    const array = CSharp.System.Array.CreateInstance(puerts.$typeof(CSharp.System.String), data.length);
    for (let i = 0; i < data.length; i++) {
      array.set_Item(i, data[i]);
    }
    return array;
  }
  static ToBoolean(data) {
    return data === "true" || (data === "True");
  }
  static CreateTypedValueByTypeCode(value, typecode) {
    switch (typecode) {
      case CSharp.System.TypeCode.Char:
        return new CSharp.Puerts.CharValue(value);
      case CSharp.System.TypeCode.SByte:
        return new CSharp.Puerts.SByteValue(value);
      case CSharp.System.TypeCode.Byte:
        return new CSharp.Puerts.ByteValue(value);
      case CSharp.System.TypeCode.Int16:
        return new CSharp.Puerts.Int16Value(value);
      case CSharp.System.TypeCode.UInt16:
        return new CSharp.Puerts.UInt16Value(value);
      case CSharp.System.TypeCode.Int32:
        return new CSharp.Puerts.Int32Value(value);
      case CSharp.System.TypeCode.UInt32:
        return new CSharp.Puerts.UInt32Value(value);
      case CSharp.System.TypeCode.Int64:
        return new CSharp.Puerts.Int64Value(value);
      case CSharp.System.TypeCode.UInt64:
        return new CSharp.Puerts.UInt64Value(value);
      case CSharp.System.TypeCode.Single:
        return new CSharp.Puerts.FloatValue(value);
      case CSharp.System.TypeCode.Double:
        return new CSharp.Puerts.DoubleValue(value);
      default:
        return value;
    }
  }
  static HasMethod(obj, methodName) {
    return typeof obj[methodName] === "function";
  }
  static HasField(obj, fieldName) {
    return fieldName in obj;
  }
  static GetUIEventParam(type) {
    return N.$(N.CUIEventParamManager.instance).$GetUIEventParam([type]);
  }
}
export { Utils };

