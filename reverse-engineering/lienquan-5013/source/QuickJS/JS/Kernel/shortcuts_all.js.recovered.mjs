var U = CS.UnityEngine;
var N = global.N ?? ({});
(global.N ?? ({})).N = N;
global.U = U;
var UGC = global.UGC ?? ({});
(global.UGC ?? ({})).UGC = UGC;
(function (UGC) {
  let appInstance = null;
})(UGC || (UGC));
(function (N) {
  var $ = function $(clsOrObj) {
    if (!clsOrObj) {
      return clsOrObj;
    }
    if (global.puerts.LazyAPI?.IS_SIMPLIFIED_GENERIC_ENABLED) {
      return clsOrObj;
    }
    const isStatic = !(clsOrObj instanceof CS.System.Object);
    const jsClass = (isStatic ? clsOrObj : Object.getPrototypeOf(clsOrObj).constructor);
    return new Proxy(clsOrObj, { get: function (clsOrObj, api, _r) {
      if (typeof api === "string") {
        if (api.startsWith("$")) {
          const apiNameImpl = api.substring(1);
          return function (typeArgs, ...args) {
            const apiImpl = [jsClass, apiNameImpl, ...typeArgs];
            return [clsOrObj, ...args];
          };
        }
      }
      return Reflect.get(clsOrObj, api);
    } });
  };
  N.CSharpInterface = CS.com.tencent.pandora.CSharpInterface;
  N.CPuertsProxyView = CS.Assets.Scripts.BusinessComponent.CPuertsProxyView;
  N.enNewFlagKey = CS.Assets.Scripts.GameSystem.enNewFlagKey;
  N.enUIClickReportID = CS.Assets.Scripts.GameSystem.enUIClickReprotID;
  N.UI_BINDING = undefined;
  N.$ = $;
})(N || (N));
(function (N) {
  N.GameDataMgrs = undefined;
})(N || (N));
global;

