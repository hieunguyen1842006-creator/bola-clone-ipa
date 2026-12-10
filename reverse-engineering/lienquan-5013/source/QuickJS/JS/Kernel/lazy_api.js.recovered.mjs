/* ===== Module: <prebuilt-mod> ===== */
import { bqlog } from "../Plugins/BqLog.mjs";

if (undefined === undefined) {
  const puerts = undefined.puerts;
  const CS = undefined.CS;
  const logger = undefined.console;
} else {
}
const REGISTER_LAZY_API = function () {
  var log = function log(ll, info, jsClass, apiName, isStatic) {
    if (ll < config.LL) {
      return;
    }
    let logstr = info;
    if (jsClass) {
      if (apiName) {
        const className = getClassName(jsClass);
        logstr = `${className}::${apiName.toString()} ${(isStatic ? "static" : "instance")} ${info}`;
      }
    }
    LOG_FUNCS[ll](`[JS] [lazy_api] ${logstr}\n ${new Error().stack}`);
  };
  var wrapAPI = function wrapAPI(csType, jsClass, apiName, api, isStatic, csMemberType, bflags) {
    const addAPITarget = (isStatic ? jsClass : jsClass.prototype);
    if (api === null || (api === undefined)) {
      return false;
    }
    if (csMemberType === (4 | 256)) {
      Object.defineProperty(addAPITarget, apiName, { value: api, writable: false, configurable: true, enumerable: false });
      return true;
    }
    if (csMemberType === 128) {
      if (config.IS_INNER_CLASS_LAZY_ENABLED) {
        if (isStatic) {
          const ok = addNestedType(csType, jsClass, apiName, api);
          return ok;
        }
      }
    }
    if (csMemberType & (4 | 16)) {
      Object.defineProperty(addAPITarget, apiName, { get: (csMemberType & 512 ? undefined : api), set: api, configurable: true, enumerable: false });
      return true;
    }
    if (csMemberType === 8) {
      const isExtensionMethod = !isStatic && (bflags & 8);
      if (isExtensionMethod) {
        const extApi = function (...args) {
          return [null, this, ...args];
        };
        Reflect.set(Object, apiName, extApi, addAPITarget);
        return true;
      }
      if (config.SET_LAZY_API_NAME) {
        const apiNamed = `(api) => {return function ${apiName}(...args){return api.call(this, ...args)}}`(api);
        Reflect.set(Object, apiName, apiNamed, addAPITarget);
        return true;
      }
      Reflect.set(Object, apiName, api, addAPITarget);
      return true;
    }
    return false;
  };
  var addExtensionAPI = function addExtensionAPI(csType, jsClass, apiName, extClses) {
    if (!extClses) {
      return false;
    }
    const flags = 16 | 2 | 8;
    var api;
    for (const extCls of extClses) {
      if (!extCls) {
        continue;
      }
      const tryExtType = puerts.$typeof(extCls);
      if (!tryExtType) {
        continue;
      }
      const typesRef = puerts.$ref(8);
      api = CSIMPL.RegisterAPI(tryExtType, apiName, typesRef, flags);
      if (puerts.$unref(typesRef) === 8) {
        break;
      }
    }
    if (api === null || (api === undefined)) {
      return false;
    }
    const ok = wrapAPI(csType, jsClass, apiName, api, false, 8, flags);
    if (ok) {
      if (!Object.prototype.hasOwnProperty.call(jsClass, "__p_isUseLazyAPI")) {
        if (!Object.prototype.hasOwnProperty.call(jsClass, "__p_extensionAPIList")) {
          const cls = jsClass;
          cls.__p_extensionAPIList = [];
        }
        jsClass.__p_extensionAPIList.push(apiName);
      }
      return true;
    }
    return false;
  };
  var addEnumAPI = function addEnumAPI(csType, jsClass, apiName) {
    if (!isNaN(+apiName)) {
      if (!csType) {
        return false;
      }
      const enumName = CS.System.Enum.GetName(csType, new CS.Puerts.Int32Value(+apiName));
      Object.defineProperty(jsClass, apiName, { value: enumName, writable: false, configurable: true, enumerable: false });
      return true;
    }
    const ok = addAPI(csType, jsClass, apiName, true, 4);
    if (ok) {
      return true;
    }
    return false;
  };
  var addGenericAPI = function addGenericAPI(csType, jsClass, apiName, isStatic) {
    const apiNameImpl = apiName.substring(1);
    const api = function (typeArg, ...args) {
      if (!Object.hasOwnProperty.call(jsClass, "__p_innerType")) {
        jsClass.__p_innerType = csType;
      }
      const apiImpl = [jsClass, apiNameImpl, ...typeArg];
      return [this, ...args];
    };
    Reflect.set(Object, apiName, api, (isStatic ? jsClass : jsClass.prototype));
    return true;
  };
  var addNestedType = function addNestedType(csType, jsClass, apiName, innerType) {
    const flags = 4 | 8 | 16;
    if (innerType = innerType ?? (csType.GetNestedType(apiName.replace("$", "`"), flags))) {
      if (innerType.IsGenericTypeDefinition) {
        if (csType.IsGenericType) {
          const genericArgs = csType.GetGenericArguments();
          const genericArgsJS = [];
          for (let i = 0; i < genericArgs.Length; i++) {
            genericArgsJS.push(genericArgs.get_Item(i));
          }
          const api = innerType([...genericArgsJS]);
          Object.defineProperty(jsClass, apiName, { configurable: false, value: api, writable: false });
          return true;
        }
      }
      api = puerts.$csTypeToClass(innerType);
      Object.defineProperty(jsClass, apiName, { configurable: false, value: api, writable: false });
      return true;
    }
  };
  var addPrivateInterfaceProperty = function addPrivateInterfaceProperty(csType, jsClass, apiName) {
    const flagsNonPub = 4 | 32 | 2;
    const properties = csType.GetProperties(flagsNonPub);
    for (let i = 0; i < properties.Length; i++) {
      const prop = properties.get_Item(i);
      if (prop.Name.endsWith("." + apiName)) {
        const api = CSIMPL.RegisterAPI(csType, prop.Name, puerts.$ref(16), flagsNonPub);
        Object.defineProperty(jsClass.prototype, apiName, { get: api, set: api, configurable: true, enumerable: false });
        return true;
      }
    }
    return false;
  };
  var addAPI = function addAPI(csType, jsClass, apiName, isStatic, filterMemberTypes) {
    if (!csType) {
      return false;
    }
    if (jsClass === CS.System.Object) {
      return false;
    }
    if (Object.prototype.hasOwnProperty.call(jsClass, "__p_notFoundAPIList")) {
      if (jsClass.__p_notFoundAPIList.get(apiName) === isStatic) {
        return false;
      }
    }
    if (!Object.prototype.hasOwnProperty.call(jsClass, "__p_isUseLazyAPI")) {
      if (!isStatic) {
        const ok = addExtensionAPI(csType, jsClass, apiName, config.extensions.get(jsClass));
        if (ok) {
          return ok;
        }
      }
      if (isStatic) {
        if (config.IS_INNER_CLASS_LAZY_ENABLED) {
          ok = addNestedType(csType, jsClass, apiName);
          if (ok) {
            return ok;
          }
        }
      }
      return undefined;
    }
    const bindingFlags = 16 | 2 | (isStatic ? 8 : 4) | 32;
    const memberTypeRef = puerts.$ref(filterMemberTypes);
    const api = CSIMPL.RegisterAPI(csType, apiName, memberTypeRef, bindingFlags);
    const csMemberType = puerts.$unref(memberTypeRef);
    if (csMemberType === 0 || (api === null || (api === undefined))) {
      if (!isStatic) {
        ok = addExtensionAPI(csType, jsClass, apiName, config.extensions.get(jsClass));
        if (ok) {
          return ok;
        }
      }
    }
    ok = wrapAPI(csType, jsClass, apiName, api, isStatic, csMemberType, bindingFlags);
    if (ok) {
      return ok;
    }
  };
  var addAPIHierarchy = function addAPIHierarchy(csType, jsClass, apiName, isStatic, filterMemberTypes) {
    try {
      if (typeof apiName !== "string") {
        return false;
      }
      if (Object.prototype.hasOwnProperty.call(jsClass, "__p_notFoundAPIList")) {
        if (jsClass.__p_notFoundAPIList.get(apiName) === isStatic) {
          return false;
        }
      }
      var begin;
      if (config.LAZY_API_PROFILE_TIMER !== -1) {
        begin = Date.now();
      }
      if (config.IS_SIMPLIFIED_GENERIC_ENABLED) {
        if (apiName.startsWith("$")) {
          const ok = addGenericAPI(csType, jsClass, apiName, isStatic);
          if (config.LAZY_API_PROFILE_TIMER !== -1) {
            config.LAZY_API_PROFILE_TIMER = config.LAZY_API_PROFILE_TIMER + (Date.now() - begin);
          }
          return ok;
        }
      }
      if (IS_LAZY_API_ENABLED) {
        if (isStatic) {
          if (csType.IsEnum) {
            ok = addEnumAPI(csType, jsClass, apiName);
            if (ok) {
              config.TO_CLEAR_API_JSCLASSES.add(jsClass);
              if (config.LAZY_API_PROFILE_TIMER !== -1) {
                config.LAZY_API_PROFILE_TIMER = config.LAZY_API_PROFILE_TIMER + (Date.now() - begin);
              }
              return ok;
            }
          }
        }
        let curClass = jsClass;
        let curType = csType;
        let level = 0;
        ok = addAPI(curType, curClass, apiName, isStatic, filterMemberTypes);
        while (!(ok === false)) {
          if (ok) {
            config.TO_CLEAR_API_JSCLASSES.add(curClass);
            if (config.LAZY_API_PROFILE_TIMER !== -1) {
              config.LAZY_API_PROFILE_TIMER = config.LAZY_API_PROFILE_TIMER + (Date.now() - begin);
            }
            return ok;
          }
          if (!(ok === undefined)) {
            continue;
          }
          curClass = Object.getPrototypeOf(curClass);
          curType = curType.BaseType;
          level += 1;
        }
      }
      if (!isStatic) {
        ok = addPrivateInterfaceProperty(csType, jsClass, apiName);
        if (ok) {
          return ok;
        }
      }
      if (!Object.prototype.hasOwnProperty.call(jsClass, "__p_notFoundAPIList")) {
        const cls = jsClass;
        cls.__p_notFoundAPIList = new Map();
      }
      jsClass.__p_notFoundAPIList.set(apiName, isStatic);
      bqlog.SGameLog.info("register api failed!:P{0}--{1}--{2}", jsClass, apiName, isStatic);
      if (config.LAZY_API_PROFILE_TIMER !== -1) {
        config.LAZY_API_PROFILE_TIMER = config.LAZY_API_PROFILE_TIMER + (Date.now() - begin);
      }
    } catch (e) {
      bqlog.SGameLog.info("register api failed! With exception: {0}----{1}---{2}", jsClass, apiName.toString(), isStatic);
    }
    return false;
  };
  var ensureStaticInherit = function ensureStaticInherit(cls) {
    if (!cls.__static_inherit__) {
      bqlog.SGameLog.info("ensureStaticInherit:{0}--{1}--{2}", cls.name, "", false);
      let currentCls = cls;
      let parentPrototype = Object.getPrototypeOf(currentCls.prototype);
      while (parentPrototype) {
        Object.setPrototypeOf(currentCls, parentPrototype.constructor);
        currentCls.__static_inherit__ = true;
        currentCls = parentPrototype.constructor;
        parentPrototype = Object.getPrototypeOf(currentCls.prototype);
        if (currentCls === Object) {
          continue;
        }
        if (currentCls === Function) {
          continue;
        }
        if (currentCls.__static_inherit__) {
          break;
        }
      }
    }
  };
  var setupSystemObjectInstanceLazyProxy = function setupSystemObjectInstanceLazyProxy() {
    if (puerts.__instance_lazy_proxy__) {
      return;
    }
    const instanceProxyHandler = {};
    instanceProxyHandler.get = function (t, p, r) {
      if (p === "prototype") {
        return null;
      }
      const result = Reflect.get(t, p, r);
      if (result !== undefined) {
        return result;
      }
      let addAPIMt = 8 | 4 | 16;
      const cls = r.constructor;
      ensureStaticInherit(cls);
      const csType = (cls.prototype === r ? puerts.$typeof(cls) : r.GetType());
      if (addAPIHierarchy(csType, cls, p, false, addAPIMt)) {
        return r[p];
      }
    };
    instanceProxyHandler.set = function (t, p, v, r) {
      const receiver = r;
      if (Reflect.has(t, p)) {
        return Reflect.set(t, p, v, r);
      }
      const cls = r.constructor;
      ensureStaticInherit(cls);
      if (cls.prototype === r) {
        return Reflect.set(t, p, v, r);
      }
      if (addAPIHierarchy(r.GetType(), cls, p, false, 4 | 16)) {
        receiver[p] = v;
        return true;
      }
      return Reflect.set(t, p, v, r);
    };
    puerts.__instance_lazy_proxy__ = new Proxy({}, instanceProxyHandler);
    Object.setPrototypeOf(CS.System.Object.prototype, puerts.__instance_lazy_proxy__);
  };
  var setupSystemObjectStaticLazyProxy = function setupSystemObjectStaticLazyProxy() {
    if (puerts.__static_lazy_proxy__) {
      return;
    }
    const staticProxyHandler = {};
    staticProxyHandler.get = function (t, p, r) {
      if (PUERTS_JS_CLASS_INNER_FIELDS.has(p)) {
        return null;
      }
      const result = Reflect.get(t, p, r);
      if (result !== undefined) {
        return result;
      }
      let addAPIMt = 8 | 4 | 16;
      if (addAPIHierarchy(puerts.$typeof(r), r, p, true, addAPIMt)) {
        return r[p];
      }
    };
    staticProxyHandler.set = function (t, p, v, r) {
      if (Reflect.has(t, p) || (PUERTS_JS_CLASS_INNER_FIELDS.has(p))) {
        return Reflect.set(t, p, v, r);
      }
      const receiver = r;
      if (addAPIHierarchy(puerts.$typeof(r), r, p, true, 4 | 16)) {
        receiver[p] = v;
        return true;
      }
      return Reflect.set(t, p, v, r);
    };
    puerts.__static_lazy_proxy__ = new Proxy({}, staticProxyHandler);
    Object.setPrototypeOf(CS.System.Object, puerts.__static_lazy_proxy__);
  };
  var setupSystemObjectInnerClassLazyAccess = function setupSystemObjectInnerClassLazyAccess() {
    var getNestedTypesLazyInnerPatched = function getNestedTypesLazyInnerPatched(csTypeOrName) {
      if (config.IS_INNER_CLASS_LAZY_ENABLED) {
        return null;
      }
      return puerts.__originalPuertsGetNestedTypes(csTypeOrName);
    };
    puerts.__originalPuertsGetNestedTypes ?? (puerts.__originalPuertsGetNestedTypes = puerts.getNestedTypes);
    puerts.getNestedTypes = getNestedTypesLazyInnerPatched;
  };
  var setupExtensionAPIAccessHook = function setupExtensionAPIAccessHook() {
    var $extensionPatched = function $extensionPatched(cls, extension) {
      if (IS_LAZY_API_ENABLED) {
        const arr = config.extensions.get(cls) ?? ([]);
        arr.push(extension);
        config.extensions.set(cls, arr);
        return;
      }
      return puerts.__originalPuerts$extension(cls, extension);
    };
    puerts.__originalPuerts$extension ?? (puerts.__originalPuerts$extension = puerts.$extension);
    puerts.$extension = $extensionPatched;
  };
  var setupGenericMethodCache = function setupGenericMethodCache() {
    var $genericMethodCached = function $genericMethodCached(cls, methodName, ...args) {
      if (!config.IS_GENERIC_METHOD_CACHED) {
        return [cls, methodName, ...args];
      }
      let apiName = "";
      try {
        apiName = `$${methodName}[${args.map(function (x) {
          return getClassName(x);
        }).join(",")}]`;
        if (Object.prototype.hasOwnProperty.call(cls, apiName)) {
          return cls[apiName];
        }
      } catch (e) {
      }
      const api = [cls, methodName, ...args];
      if (apiName) {
        Reflect.set(Object, apiName, api, cls);
      }
      return api;
    };
    puerts.__originalPuerts$genericMethod ?? (puerts.__originalPuerts$genericMethod = puerts.$genericMethod);
    puerts.$genericMethod = $genericMethodCached;
  };
  var SetEnabled = function SetEnabled(enabled, debug) {
    config.LL = (debug ? 0 : 3);
    CSIMPL.SetEnabled(enabled);
    IS_LAZY_API_ENABLED = enabled;
    config.IS_INNER_CLASS_LAZY_ENABLED = enabled;
    if (enabled) {
      puerts.LazyAPI.AddAPI(CS.System.Type, "GetMember", false, 8);
    }
  };
  var Clear = function Clear() {
    bqlog.SGameLog.info("LazyAPI Clear called");
    if (!config.IS_CLEAR_LAZY_API_ENABLED) {
      return "";
    }
    const clearInfo = [];
    for (const jsClass of config.TO_CLEAR_API_JSCLASSES) {
      if (!Object.prototype.hasOwnProperty.call(jsClass, "__p_isUseLazyAPI")) {
        if (!(Object.prototype.hasOwnProperty.call(jsClass, "__p_extensionAPIList"))) {
          continue;
        }
        for (const apiName of jsClass.__p_extensionAPIList) {
          clearInfo.push(`[lazy_api] CSharp.${getClassName(jsClass)}, ${apiName}, false`);
        }
      } else {
        for (const [apiName, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(jsClass))) {
          if (!descriptor.configurable || (PUERTS_JS_CLASS_INNER_FIELDS.has(apiName))) {
            continue;
          }
          clearInfo.push(`[lazy_api] ${getClassName(jsClass)}::${apiName} 'static' cleared api`);
        }
        for (const [apiName, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(jsClass.prototype))) {
          if (!descriptor.configurable || (apiName === "constructor")) {
            continue;
          }
          clearInfo.push(`[lazy_api] ${getClassName(jsClass)}::${apiName} 'instance' cleared api`);
        }
      }
    }
    CSIMPL.ClearAllAPI();
    config.TO_CLEAR_API_JSCLASSES.clear();
    bqlog.SGameLog.info(`cleared api total count: ${clearInfo.length}`);
    clearInfo.push(`[lazy_api] cleared api total count: ${clearInfo.length}`);
    return clearInfo.join("\n");
  };
  var Dump = function Dump() {
    if (!config.IS_CLEAR_LAZY_API_ENABLED) {
      return "";
    }
    const dumpInfo = [];
    const addDumpInfo = function (jsClass, apiName, isStatic) {
      const clsName = getClassName(jsClass);
      if (clsName.includes("`")) {
        dumpInfo.push(`// AddAPI(CSharp.${clsName}, '${apiName}', ${isStatic})`);
        return;
      }
      dumpInfo.push(`AddAPI(CSharp.${clsName}, '${apiName}', ${isStatic})`);
    };
    for (const jsClass of config.TO_CLEAR_API_JSCLASSES) {
      if (!Object.prototype.hasOwnProperty.call(jsClass, "__p_isUseLazyAPI")) {
        continue;
      }
      for (const [apiName, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(jsClass))) {
        if (PUERTS_JS_CLASS_INNER_FIELDS.has(apiName)) {
          continue;
        }
        if (!descriptor.configurable) {
          continue;
        }
        addDumpInfo(jsClass, apiName, true);
      }
      for (const [apiName, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(jsClass.prototype))) {
        if (apiName === "constructor") {
          continue;
        }
        if (!descriptor.configurable) {
          continue;
        }
        addDumpInfo(jsClass, apiName, false);
      }
    }
    const csApplication = CS.UnityEngine.Application;
    const path = `${csApplication.dataPath}/../js_registered.txt`;
    CS.System.IO.File.WriteAllText(path, dumpInfo.join("\n"));
  };
  const bridge = CS.Puerts.LazyAPINative;
  const CSIMPL = { RegisterAPI: function (csType, apiName, memberType, bindingFlags) {
    return bridge.RegisterAPI(csType, apiName, memberType, bindingFlags);
  }, ClearAllAPI: bridge.ClearAllAPI, SetEnabled: bridge.SetEnabled };
  const PUERTS_JS_CLASS_INNER_FIELDS = new Set(["name", "length", "__static_inherit__", "__puertsMetadata", "__p_isEnum", "__p_innerType", "__p_isUseLazyAPI", "__p_notFoundAPIList", "__p_extensionAPIList"]);
  const LOG_FUNCS = {};
  const getClassName = function (jsClass) {
    return jsClass.name?.split(",")[0] ?? ("");
  };
  setupGenericMethodCache();
  setupExtensionAPIAccessHook();
  setupSystemObjectInnerClassLazyAccess();
  setupSystemObjectInstanceLazyProxy();
  setupSystemObjectStaticLazyProxy();
  let IS_LAZY_API_ENABLED = false;
  const config = { IS_INNER_CLASS_LAZY_ENABLED: true, IS_CLEAR_LAZY_API_ENABLED: true, IS_SIMPLIFIED_GENERIC_ENABLED: false, IS_GENERIC_METHOD_CACHED: true, LAZY_API_PROFILE_TIMER: -1, SET_LAZY_API_NAME: false, TO_CLEAR_API_JSCLASSES: new Set(), extensions: new Map(), LL: 3 };
  const LazyAPI = (LazyAPI = undefined);
  LazyAPI.config = config;
  LazyAPI.Clear = Clear;
  LazyAPI.Dump = Dump;
  LazyAPI.addAPIHierarchy = addAPIHierarchy;
  LazyAPI.SetEnabled = SetEnabled;
  LazyAPI.AddAPI = addAPIHierarchy;
  puerts.LazyAPI = LazyAPI;
  return LazyAPI;
};
if (!puerts.LazyAPI) {
  REGISTER_LAZY_API();
  puerts.LazyAPI.SetEnabled(true);
}

