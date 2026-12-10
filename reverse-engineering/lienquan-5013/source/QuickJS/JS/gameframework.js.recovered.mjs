/* ===== Module: <prebuilt-mod> ===== */

var _a;
var extension_a;
var extension_N;
var serialization_a;
var serialization_N;
var TdrData_a;
var TdrData_N;
var _b;
var ProtoHandlerErrMsg;
var TdrProto_a;
var TdrProto_N;
var TdrProto_b;
function importSync(path) {
  return __webpack_require__.g.CSharp.Assets.Scripts.GameSystem.JSInterface.ImportSync(path);
}
function jsonStringifyReplacer(key, value) {
  if (typeof value === "object") {
    if (value !== null) {
      if (value instanceof Map) {
        return { _meta: { type: "map" }, value: Array.from(value.entries()) };
      }
      if (value instanceof Set) {
        return { _meta: { type: "set" }, value: Array.from(value.values()) };
      }
      if ("_meta" in value) {
        return __assign(__assign({}, value), { _meta: { type: "escaped-meta", value: value._meta } });
      }
    }
  }
  if (typeof value === "bigint") {
    if (value !== null) {
      return value.toString();
    }
  }
  return value;
}
function jsonParseReviver(key, value, errorCallback) {
  if (typeof value === "object") {
    if (value !== null) {
      if ("_meta" in value) {
        if (value._meta.type === "map") {
          return new Map(value.value);
        }
        if (value._meta.type === "set") {
          return new Set(value.value);
        }
        if (value._meta.type === "escaped-meta") {
          return __assign(__assign({}, value), { _meta: value._meta.value });
        }
      }
    }
  }
  return value;
}
function crossBattleSerializeDisable(target) {
  serializationRegisteredSystems.set(target, false);
}
function crossBattleSerializeField(target, key) {
  if (!(fields = serializationRegisteredSystems.get(target.constructor))) {
    var fields = new Array();
  }
  fields.push(key);
  serializationRegisteredSystems.set(target.constructor, fields);
}
function CheckSerializeDataType(value) {
  if ((typeof value === "function") || (typeof value === "symbol" || (typeof value === "bigint"))) {
    return false;
  }
  if (typeof value === "object") {
    if (value instanceof external_global_CSharp_default().System.Object) {
      return false;
    }
  }
  return true;
}
function SerializeSystem(sys) {
  if (!(fieldNames = serializationRegisteredSystems.get(sys.constructor))) {
    return;
  }
  var serializeObj = {};
  try {
    for (var fieldNames_1_1 = (fieldNames_1 = __values(fieldNames)).next(); !fieldNames_1_1.done; fieldNames_1_1 = fieldNames_1.next()) {
      var fieldName = fieldNames_1_1.value;
      var field = sys[fieldName];
      if (!(!CheckSerializeDataType(field))) {
        serializeObj[fieldName] = field;
      } else {
      }
    }
  } catch (e_1_1) {
    e_1 = { error: e_1_1 };
  } finally {
    try {
      if (fieldNames_1_1) {
        if (!fieldNames_1_1.done) {
          if (_a = fieldNames_1.return) {
            _a.call(fieldNames_1);
          }
        }
      }
    } finally {
      if (e_1) {
        throw e_1.error;
      }
    }
  }
  try {
    var data = JsonSerializer.stringify(serializeObj);
    __webpack_require__.g.CSharp.System.JSInterface.SetSystemData(sys.constructor, data);
    return;
  } catch (e) {
  }
}
function DeserializeSystem(_sys, showWarnIfNoConfig) {
  var sysName = (sys = _sys).constructor.name;
  if (!(fieldNames = serializationRegisteredSystems.get(sysName))) {
    return;
  }
  if (data = __webpack_require__.g.CSharp.System.JSInterface.GetSystemData(sysName)) {
    var serializeObj = {};
    try {
      serializeObj = JsonSerializer.parse(data);
    } catch (e) {
    }
    try {
      for (var _c = (_b = __values(Object.keys(serializeObj))).next(); !_c.done; _c = _b.next()) {
        var fieldName = _c.value;
        var field = {};
        field = serializeObj[fieldName];
        sys[fieldName] = field;
      }
    } catch (e_2_1) {
      e_2 = { error: e_2_1 };
    } finally {
      try {
        if (_c) {
          if (!_c.done) {
            if (_a = _b.return) {
              _a.call(_b);
            }
          }
        }
      } finally {
        if (e_2) {
          throw e_2.error;
        }
      }
    }
    __webpack_require__.g.CSharp.System.JSInterface.SetSystemData(sysName, null);
  }
}
function BindTsComponent(view, component) {
  if (view) {
    if (component) {
      if (tscom = component) {
        if (componentArr = tscom.componentParams) {
          for (var i = 0; i < componentArr.Length; i++) {
            var param = componentArr.GetValue(i);
            view[param.Key] = param.Obj;
          }
        }
      }
    }
  }
}
function UnbindTsComponent(view, component) {
  if (view) {
    if (component) {
      if (tscom = component) {
        if (componentArr = tscom.componentParams) {
          for (var i = 0; i < componentArr.Length; i++) {
            var param = componentArr.GetValue(i);
            view[param.Key] = null;
          }
        }
      }
    }
  }
}
var __webpack_require__ = {};
(function () {
  __webpack_require__.n = function (module) {
    var getter = function () {
      return module.default;
    };
    __webpack_require__.d(getter, { a: getter });
    return getter;
  };
})();
(function () {
  __webpack_require__.d = function (exports, definition) {
    for (var key in definition) {
      if (!(__webpack_require__.o(definition, key))) {
        continue;
      }
      if (!(!__webpack_require__.o(exports, key))) {
        continue;
      }
      Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
    }
  };
})();
(function () {
  __webpack_require__.g = (function () {
    if (typeof globalThis === "object") {
      return globalThis;
    }
    try {
      return this || (new Function("return this")());
    } catch (e) {
      if (typeof window === "object") {
        return window;
      }
      return;
    }
  })();
})();
(function () {
  __webpack_require__.o = function (obj, prop) {
    return Object.prototype.hasOwnProperty.call(obj, prop);
  };
})();
var __webpack_exports__ = {};
__webpack_require__.d(__webpack_exports__, { cb: function () {
  return AppManager;
}, wM: function () {
  return BaseApp;
}, qL: function () {
  return BaseManager;
}, yW: function () {
  return BindTsComponent;
}, Sp: function () {
  return CBusinessLogicBase;
}, Lg: function () {
  return CBusinessViewController;
}, kz: function () {
  return CBusinessViewControllerBase;
}, t2: function () {
  return CFormLogic;
}, KQ: function () {
  return CFormLogicBase;
}, yZ: function () {
  return CPartLogic;
}, SL: function () {
  return CPartLogicBase;
}, px: function () {
  return CSharpEventRouterManager;
}, I_: function () {
  return CUITsViewManager;
}, bi: function () {
  return EventHandler;
}, z8: function () {
  return PartLogicContainer;
}, a1: function () {
  return PuertsEventRouter;
}, RE: function () {
  return PuertsGameCommandRouter;
}, eV: function () {
  return PuertsLogicManager;
}, vN: function () {
  return PuertsResourceManager;
}, pI: function () {
  return PuertsSystemManager;
}, OK: function () {
  return PuertsTimerManager;
}, Xx: function () {
  return PuertsUIEventManager;
}, Dm: function () {
  return UnbindTsComponent;
} });
const external_global_CSharp_namespaceObject = global.CSharp;
var external_global_CSharp_default = __webpack_require__.n(external_global_CSharp_namespaceObject);
__webpack_require__.g.M = _a;
M.UNITY_EDITOR = external_global_CSharp_default().PuertsExt.TdrJs.UNITY_EDITOR;
M.SGAME_TEST = external_global_CSharp_default().PuertsExt.TdrJs.SGAME_TEST;
M.AUTOTEST_PERFORMANCE = external_global_CSharp_default().PuertsExt.TdrJs.AUTOTEST_PERFORMANCE;
M.SGAME_AI_SERVER = external_global_CSharp_default().PuertsExt.TdrJs.SGAME_AI_SERVER;
M.FORCE_LOG = external_global_CSharp_default().PuertsExt.TdrJs.FORCE_LOG;
M.USE_CE = external_global_CSharp_default().PuertsExt.TdrJs.USE_CE;
M.UNITY_ANDROID = external_global_CSharp_default().PuertsExt.TdrJs.UNITY_ANDROID;
M.UNITY_IOS = external_global_CSharp_default().PuertsExt.TdrJs.UNITY_IOS;
M.GLOBAL_GENERAL = true;
M.UGC_EDITOR_PLAYER = external_global_CSharp_default().PuertsExt.TdrJs.UGC_EDITOR_PLAYER;
M.SGAME_PROFILE = external_global_CSharp_default().PuertsExt.TdrJs.SGAME_PROFILE;
M.PERFORMANCE_SPECIAL = external_global_CSharp_default().PuertsExt.TdrJs.PERFORMANCE_SPECIAL;
M.UNITY_STANDALONE_WIN = external_global_CSharp_default().PuertsExt.TdrJs.UNITY_STANDALONE_WIN;
M.IIPS_COMPETITION_OFFICIAL = external_global_CSharp_default().PuertsExt.TdrJs.IIPS_COMPETITION_OFFICIAL;
M.WASTE_ANALYSIS = external_global_CSharp_default().PuertsExt.TdrJs.WASTE_ANALYSIS;
M.ACTIVITY_MOCK = external_global_CSharp_default().PuertsExt.TdrJs.ACTIVITY_MOCK;
M.SGAME_LOG_ENABLED = external_global_CSharp_default().PuertsExt.TdrJs.SGAME_LOG_ENABLED;
__webpack_require__.g.N = extension_a;
(extension_N = __webpack_require__.g.N).importSync = importSync;
const external_global_Puerts_namespaceObject = global.Puerts;
var external_global_Puerts_default = __webpack_require__.n(external_global_Puerts_namespaceObject);
var __read = undefined && (undefined.__read) || (function (o, n) {
  if (!(m = (typeof Symbol === "function") && (o[Symbol.iterator]))) {
    return o;
  }
  var i = m.call(o);
  var ar = [];
  try {
    while (n === undefined || (n > 0)) {
      if (!(!(r = i.next()).done)) {
        break;
      }
      ar.push(r.value);
    }
  } catch (error) {
    e = { error: error };
  } finally {
    try {
      if (r) {
        if (!r.done) {
          if (m = i.return) {
            m.call(i);
          }
        }
      }
    } finally {
      if (e) {
        throw e.error;
      }
    }
  }
  return ar;
});
var __spreadArray = undefined && (undefined.__spreadArray) || (function (to, from, pack) {
  if (pack || (arguments.length === 2)) {
    var i = 0;
    var l = from.length;
    while (i < l) {
      if (ar) {
        continue;
      }
      if (!(i in from)) {
        if (!ar) {
          var ar = Array.prototype.slice.call(from, 0, i);
        }
        ar[i] = from[i];
      }
      i++;
    }
  }
  return to.concat(ar || (Array.prototype.slice.call(from)));
});
external_global_Puerts_default().cs_generator = function (func) {
  var args = [];
  for (var _i = 1; _i < arguments.length; _i++) {
    args[_i - 1] = arguments[_i];
  }
  if (typeof func === "function") {
    var generator = func.apply(undefined, __spreadArray([], __read(args), false));
  } else {
    generator = func;
  }
  return __webpack_require__.g.CSharp.PuertsExt.IEnumeratorUtil.Generator(function (_tick) {
    var tick = _tick;
    try {
      var next = generator.next();
      tick.value = next.value;
      tick.done = !!next.done;
      return;
    } catch (e) {
      tick.value = null;
      tick.done = true;
      message = `[Generator] ${(e instanceof Error ? `${e.message}\n`.concat(e.stack) : `${e}`)}`;
      N.reportErrorBugly(message);
      return;
    }
  });
};
const cs_generator = {};
var __assign = undefined && (undefined.__assign) || (function () {
  return (__assign = Object.assign || (function (t) {
    var i = 1;
    var n = arguments.length;
    while (i < n) {
      var s = arguments[i];
      for (var p in s) {
        if (!(Object.prototype.hasOwnProperty.call(s, p))) {
          continue;
        }
        t[p] = s[p];
      }
      i++;
    }
    return t;
  })).apply(this, arguments);
});
var __values = undefined && (undefined.__values) || (function (o) {
  var m = (s = (typeof Symbol === "function") && (Symbol.iterator)) && (o[s]);
  var i = 0;
  if (m) {
    return m.call(o);
  }
  if (o) {
    if (typeof o.length === "number") {
      return { next: function () {
        if (o) {
          if (i >= o.length) {
            o = undefined;
          }
        }
        return { value: o && (o[i]), done: !o };
      } };
    }
  }
  throw new TypeError((s ? "Object is not iterable." : "Symbol.iterator is not defined."));
});
var JsonSerializer = (function () {
  (JsonSerializer = function JsonSerializer() {
  }).stringify = function (value, space) {
    return JSON.stringify(value, function (key, value) {
      return jsonStringifyReplacer(key, value);
    }, space);
  };
  JsonSerializer.parse = function (text, errorCallback) {
    return JSON.parse(text, function (key, value) {
      return jsonParseReviver(key, value, errorCallback);
    });
  };
  return JsonSerializer;
})();
var serializationRegisteredSystems = new Map();
__webpack_require__.g.N = serialization_a;
(serialization_N = __webpack_require__.g.N).SerializeSystem = SerializeSystem;
serialization_N.DeserializeSystem = DeserializeSystem;
serialization_N.crossBattleSerializeDisable = crossBattleSerializeDisable;
serialization_N.crossBattleSerializeField = crossBattleSerializeField;
var log_read = undefined && (undefined.__read) || (function (o, n) {
  if (!(m = (typeof Symbol === "function") && (o[Symbol.iterator]))) {
    return o;
  }
  var i = m.call(o);
  var ar = [];
  try {
    while (n === undefined || (n > 0)) {
      if (!(!(r = i.next()).done)) {
        break;
      }
      ar.push(r.value);
    }
  } catch (error) {
    e = { error: error };
  } finally {
    try {
      if (r) {
        if (!r.done) {
          if (m = i.return) {
            m.call(i);
          }
        }
      }
    } finally {
      if (e) {
        throw e.error;
      }
    }
  }
  return ar;
});
var log_spreadArray = undefined && (undefined.__spreadArray) || (function (to, from, pack) {
  if (pack || (arguments.length === 2)) {
    var i = 0;
    var l = from.length;
    while (i < l) {
      if (ar) {
        continue;
      }
      if (!(i in from)) {
        if (!ar) {
          var ar = Array.prototype.slice.call(from, 0, i);
        }
        ar[i] = from[i];
      }
      i++;
    }
  }
  return to.concat(ar || (Array.prototype.slice.call(from)));
});
(function () {
  var translate = function translate(stacktrace, force) {
    if (M.G_LOG_LEVEL === -2 || (force)) {
      return N.translateStacktrace(stacktrace);
    }
    return stacktrace;
  };
  var nthIndexOf = function nthIndexOf(str, pattern, _n) {
    var i = -1;
    var n = _n;
    n--;
    while (n) {
      i++;
      if (!(i < str.length)) {
        break;
      }
      if ((i = str.indexOf(pattern, i)) < 0) {
        break;
      }
    }
    return i;
  };
  __webpack_require__.g.N = _b;
  var N = __webpack_require__.g.N;
  M.G_LOG_LEVEL = (M.SGAME_LOG_ENABLED ? 0 : 3);
  var sGameLog = __webpack_require__.g.CSharp.SGameLog;
  N.translateStacktrace = function (stacktrace) {
    return stacktrace;
  };
  var getLogContent = function () {
    var args = [];
    for (var _i = 0; _i < arguments.length; _i++) {
      args[_i] = arguments[_i];
    }
    return Array.prototype.map.call(args, function (x) {
      try {
        if (x instanceof Error) {
          return `${x}\n`.concat(x.stack);
        }
        return `${x}`;
      } catch (err) {
        return err;
      }
    }).join(" ");
  };
  (_a = {})[0] = { cslogger: sGameLog.Debug, jslogger: __webpack_require__.g.console.log, tag: "[I]" };
  _a[1] = { cslogger: sGameLog.Debug, jslogger: __webpack_require__.g.console.log, tag: "[D]" };
  _a[2] = { cslogger: sGameLog.Warning, jslogger: __webpack_require__.g.console.warn, tag: "[W]" };
  _a[3] = { cslogger: sGameLog.Error, jslogger: __webpack_require__.g.console.error, tag: "[E]" };
  var CFG = _a;
  var logger = function (lv) {
    var args = [];
    for (var _i = 1; _i < arguments.length; _i++) {
      args[_i - 1] = arguments[_i];
    }
    if (!M.SGAME_TEST) {
      (_a = CFG[lv]).jslogger.apply(_a, log_spreadArray([], log_read(args), false));
    }
    var tag = (_b = CFG[lv]).tag;
    var cslogger = _b.cslogger;
    if (lv === 3 || (M.G_LOG_LEVEL <= -1)) {
      var stack = (stackRaw = new Error().stack).substring(nthIndexOf(stackRaw, "\n", 2) + 1);
      cslogger(translate(`[JS] ${tag} `.concat(getLogContent.apply(undefined, log_spreadArray([], log_read(args), false)), "\n").concat(stack), lv === 3));
      return;
    }
    cslogger(`[JS] ${tag} `.concat(getLogContent.apply(undefined, log_spreadArray([], log_read(args), false))));
  };
  var nconsole = { assert: function (cond) {
    var args = [];
    for (var _i = 1; _i < arguments.length; _i++) {
      args[_i - 1] = arguments[_i];
    }
    if (!cond) {
      throw new Error(getLogContent.apply(undefined, log_spreadArray([], log_read(args), false)));
    }
  }, info: function () {
    var args = [];
    for (var _i = 0; _i < arguments.length; _i++) {
      args[_i] = arguments[_i];
    }
    return logger.apply(undefined, log_spreadArray([0], log_read(args), false));
  }, log: function () {
    var args = [];
    for (var _i = 0; _i < arguments.length; _i++) {
      args[_i] = arguments[_i];
    }
    return logger.apply(undefined, log_spreadArray([0], log_read(args), false));
  }, trace: function () {
    var args = [];
    for (var _i = 0; _i < arguments.length; _i++) {
      args[_i] = arguments[_i];
    }
    return logger.apply(undefined, log_spreadArray([0], log_read(args), false));
  }, debug: function () {
    var args = [];
    for (var _i = 0; _i < arguments.length; _i++) {
      args[_i] = arguments[_i];
    }
    return logger.apply(undefined, log_spreadArray([1], log_read(args), false));
  }, warn: function () {
    var args = [];
    for (var _i = 0; _i < arguments.length; _i++) {
      args[_i] = arguments[_i];
    }
    return logger.apply(undefined, log_spreadArray([2], log_read(args), false));
  }, error: function () {
    var args = [];
    for (var _i = 0; _i < arguments.length; _i++) {
      args[_i] = arguments[_i];
    }
    return logger.apply(undefined, log_spreadArray([3], log_read(args), false));
  }, clear: __webpack_require__.g.console.clear, count: __webpack_require__.g.console.count, countReset: __webpack_require__.g.console.countReset, dir: __webpack_require__.g.console.dir, dirxml: __webpack_require__.g.console.dirxml, group: __webpack_require__.g.console.group, groupCollapsed: __webpack_require__.g.console.groupCollapsed, groupEnd: __webpack_require__.g.console.groupEnd, table: __webpack_require__.g.console.table, time: __webpack_require__.g.console.time, timeEnd: __webpack_require__.g.console.timeEnd, timeLog: __webpack_require__.g.console.timeLog, timeStamp: __webpack_require__.g.console.timeStamp };
  N.console = nconsole;
  N.reportErrorBugly = function () {
    var args = [];
    for (var _i = 0; _i < arguments.length; _i++) {
      args[_i] = arguments[_i];
    }
    var stackOmmitLogger = (stack = new Error().stack).substring(stack.indexOf("\n") + 1);
    var msg = translate(`[JS] [JSScriptException] ${getLogContent.apply(undefined, log_spreadArray([], log_read(args), false))}\n`.concat(stackOmmitLogger), true);
    sGameLog.Exception(new __webpack_require__.g.CSharp.System.Exception(msg));
  };
  if (typeof window === "undefined") {
    window.addEventListener("error", function (event, _source, _lineno, _colno, _error) {
      var message = `${(typeof event === "string" ? event : event.message)}`;
      N.reportErrorBugly(`[error]${message}`);
    });
    window.addEventListener("unhandledrejection", function (event) {
      N.reportErrorBugly(`[unhandledrejection]${event.reason}`);
    });
  }
})();
const log = {};
var __generator = undefined && (undefined.__generator) || (function (thisArg, body) {
  var verb = function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  };
  var step = function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
                while (g && (g = 0, op[0] && (_ = 0)), _) try {
                    if (f = 1, y && (t = op[0] & 2 ? y.return : op[0] ? y.throw || ((t = y.return) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
                    if (y = 0, t) op = [op[0] & 2, t.value];
                    switch (op[0]) {
                        case 0: case 1: t = op; break;
                        case 4: _.label++; return { value: op[1], done: false };
                        case 5: _.label++; y = op[1]; op = [0]; continue;
                        case 7: op = _.ops.pop(); _.trys.pop(); continue;
                        default:
                            if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                            if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                            if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                            if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                            if (t[2]) _.ops.pop();
                            _.trys.pop(); continue;
                    }
                    op = body.call(thisArg, _);
                } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
                if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
  };
  var _ = { label: 0, sent: function () {
    if (t[0] & 1) {
      throw t[1];
    }
    return t[1];
  }, trys: [], ops: [] };
  var g = { next: verb(0), throw: verb(1), return: verb(2) };
  (typeof Symbol === "function") && (function () {
    return this;
  });
  return g;
});
var TdrData_values = undefined && (undefined.__values) || (function (o) {
  var m = (s = (typeof Symbol === "function") && (Symbol.iterator)) && (o[s]);
  var i = 0;
  if (m) {
    return m.call(o);
  }
  if (o) {
    if (typeof o.length === "number") {
      return { next: function () {
        if (o) {
          if (i >= o.length) {
            o = undefined;
          }
        }
        return { value: o && (o[i]), done: !o };
      } };
    }
  }
  throw new TypeError((s ? "Object is not iterable." : "Symbol.iterator is not defined."));
});
var TdrData_read = undefined && (undefined.__read) || (function (o, n) {
  if (!(m = (typeof Symbol === "function") && (o[Symbol.iterator]))) {
    return o;
  }
  var i = m.call(o);
  var ar = [];
  try {
    while (n === undefined || (n > 0)) {
      if (!(!(r = i.next()).done)) {
        break;
      }
      ar.push(r.value);
    }
  } catch (error) {
    e = { error: error };
  } finally {
    try {
      if (r) {
        if (!r.done) {
          if (m = i.return) {
            m.call(i);
          }
        }
      }
    } finally {
      if (e) {
        throw e.error;
      }
    }
  }
  return ar;
});
var TdrData_spreadArray = undefined && (undefined.__spreadArray) || (function (to, from, pack) {
  if (pack || (arguments.length === 2)) {
    var i = 0;
    var l = from.length;
    while (i < l) {
      if (ar) {
        continue;
      }
      if (!(i in from)) {
        if (!ar) {
          var ar = Array.prototype.slice.call(from, 0, i);
        }
        ar[i] = from[i];
      }
      i++;
    }
  }
  return to.concat(ar || (Array.prototype.slice.call(from)));
});
var PuertsDataHandler = external_global_CSharp_default().Assets.Scripts.GameSystem.PuertsDataHandler;
var TdrJS = __webpack_require__.g.CSharp.PuertsExt.TdrJs;
var CSTdrWrapper = (function () {
  (CSTdrWrapper = function CSTdrWrapper(databinName, keyNames) {
    this.databinName = databinName;
    this.keyNames = keyNames;
  }).prototype.forEach = function (callbackfn, thisArg) {
    try {
      for (var _c = (_b = TdrData_values(this.entries())).next(); !_c.done; _c = _b.next()) {
        var k = (_d = TdrData_read(_c.value, 2))[0];
        var v = _d[1];
        callbackfn.call(thisArg, v, k, this);
      }
      return;
    } catch (e_1_1) {
      e_1 = { error: e_1_1 };
    } finally {
      try {
        if (_c) {
          if (!_c.done) {
            if (_a = _b.return) {
              _a.call(_b);
            }
          }
        }
      } finally {
        if (e_1) {
          throw e_1.error;
        }
      }
    }
  };
  CSTdrWrapper.prototype.has = function (key) {
    return !!this.get(key);
  };
  Object.defineProperty(CSTdrWrapper.prototype, "size", { get: function () {
    return PuertsDataHandler.dataCount(this.databinName);
  }, enumerable: false, configurable: true });
  CSTdrWrapper.prototype.entries = function () {
    return this[Symbol.iterator]();
  };
  CSTdrWrapper.prototype.keys = function () {
    return (function () {
      return __generator(this, function (_e) {
        if (_e.label === 0) {
          _e.trys.push([0, 5, 6, 7]);
          _b = (_a = TdrData_values(this.entries())).next();
          _e.label = 1;
        } else {
          if (_e.label === 1) {
            if (!!_b.done) {
              return [3, 4];
            }
            k = (_c = TdrData_read(_b.value, 2))[0];
            _v = _c[1];
            return [4, k];
          }
        }
        if (!!_b.done) {
          return [3, 4];
        }
        k = (_c = TdrData_read(_b.value, 2))[0];
        _v = _c[1];
        return [4, k];
      });
    }).call(this);
  };
  CSTdrWrapper.prototype.values = function () {
    return (function () {
      return __generator(this, function (_e) {
        if (_e.label === 0) {
          _e.trys.push([0, 5, 6, 7]);
          _b = (_a = TdrData_values(this.entries())).next();
          _e.label = 1;
        } else {
          if (_e.label === 1) {
            if (!!_b.done) {
              return [3, 4];
            }
            _k = (_c = TdrData_read(_b.value, 2))[0];
            v = _c[1];
            return [4, v];
          }
        }
        if (!!_b.done) {
          return [3, 4];
        }
        _k = (_c = TdrData_read(_b.value, 2))[0];
        v = _c[1];
        return [4, v];
      });
    }).call(this);
  };
  CSTdrWrapper.prototype.get = function (key) {
    if (this.keyNames.length === 1) {
      return PuertsDataHandler.dataFindByKey(this.databinName, key);
    }
    if (typeof key === "string") {
      var key1_1 = external_global_Puerts_default().$ref(0);
      var key2_1 = external_global_Puerts_default().$ref(0);
      PuertsDataHandler.dataUnMakeKey(key, key1_1, key2_1);
      return PuertsDataHandler.dataFindByKey(this.databinName, external_global_Puerts_default().$unref(key1_1), external_global_Puerts_default().$unref(key2_1));
    }
    var key1 = (key / Math.pow(2, 32)) | 0;
    var key2 = key & 4294967295.0;
    return PuertsDataHandler.dataFindByKey(this.databinName, key1, key2);
  };
  CSTdrWrapper.prototype[Symbol.iterator] = function () {
    var keyName1 = this.keyNames[0];
    var keyName2 = this.keyNames[1];
    var count = PuertsDataHandler.dataCount(this.databinName);
    return (function () {
      return __generator(this, function (_a) {
        if (_a.label === 0) {
          if (!keyName2) {
            return [3, 5];
          }
          i = 0;
          _a.label = 1;
        } else {
          if (_a.label === 1) {
            if (!(i < count)) {
              return [3, 4];
            }
            data = PuertsDataHandler.dataGetByIndex(this.databinName, i);
            key = TdrData_N.TdrDataTS.MakeKey(data[keyName1], data[keyName2]);
            return [4, [key, data]];
          }
        }
        if (!(i < count)) {
          return [3, 4];
        }
        data = PuertsDataHandler.dataGetByIndex(this.databinName, i);
        key = TdrData_N.TdrDataTS.MakeKey(data[keyName1], data[keyName2]);
        return [4, [key, data]];
      });
    }).call(this);
  };
  return CSTdrWrapper;
})();
var TSTdrWrapper = (function () {
  (TSTdrWrapper = function TSTdrWrapper(data, databinName) {
    this.databinName = "";
    this.data = data;
    this.databinName = databinName;
  }).prototype.updateData = function (svrData, isAdd) {
    if (isAdd) {
      try {
        for (var svrData_1_1 = (svrData_1 = TdrData_values(svrData)).next(); !svrData_1_1.done; svrData_1_1 = svrData_1.next()) {
          var k = (_b = TdrData_read(svrData_1_1.value, 2))[0];
          var v = _b[1];
          this.data.set(k, v);
        }
      } catch (e_4_1) {
        e_4 = { error: e_4_1 };
      } finally {
        try {
          if (svrData_1_1) {
            if (!svrData_1_1.done) {
              if (_a = svrData_1.return) {
                _a.call(svrData_1);
              }
            }
          }
        } finally {
          if (e_4) {
            throw e_4.error;
          }
        }
      }
      this.data.patchBuffer = svrData.buffer;
      return;
    }
    this.data = svrData;
  };
  TSTdrWrapper.prototype.forEach = function (callbackfn, thisArg) {
    try {
      for (var _c = (_b = TdrData_values(this.entries())).next(); !_c.done; _c = _b.next()) {
        var k = (_d = TdrData_read(_c.value, 2))[0];
        var v = _d[1];
        callbackfn.call(thisArg, v, k, this);
      }
      return;
    } catch (e_5_1) {
      e_5 = { error: e_5_1 };
    } finally {
      try {
        if (_c) {
          if (!_c.done) {
            if (_a = _b.return) {
              _a.call(_b);
            }
          }
        }
      } finally {
        if (e_5) {
          throw e_5.error;
        }
      }
    }
  };
  TSTdrWrapper.prototype.get = function (key) {
    if (!this.data.has(key)) {
      return undefined;
    }
    var ptr = this.data.get(key);
    return libtdrjs.find_by_item_ptr(this.data, ptr);
  };
  TSTdrWrapper.prototype.has = function (key) {
    return this.data.has(key);
  };
  Object.defineProperty(TSTdrWrapper.prototype, "size", { get: function () {
    return this.data.size;
  }, enumerable: false, configurable: true });
  TSTdrWrapper.prototype.entries = function () {
    return this[Symbol.iterator]();
  };
  TSTdrWrapper.prototype.keys = function () {
    return this.data.keys();
  };
  TSTdrWrapper.prototype.values = function () {
    return (function () {
      return __generator(this, function (_e) {
        if (_e.label === 0) {
          _e.trys.push([0, 5, 6, 7]);
          _b = (_a = TdrData_values(this.entries())).next();
          _e.label = 1;
        } else {
          if (_e.label === 1) {
            if (!!_b.done) {
              return [3, 4];
            }
            _k = (_c = TdrData_read(_b.value, 2))[0];
            v = _c[1];
            return [4, v];
          }
        }
        if (!!_b.done) {
          return [3, 4];
        }
        _k = (_c = TdrData_read(_b.value, 2))[0];
        v = _c[1];
        return [4, v];
      });
    }).call(this);
  };
  TSTdrWrapper.prototype[Symbol.iterator] = function () {
    return (function () {
      return __generator(this, function (_e) {
        if (_e.label === 0) {
          _e.trys.push([0, 5, 6, 7]);
          _b = (_a = TdrData_values(this.data.entries())).next();
          _e.label = 1;
        } else {
          if (_e.label === 1) {
            if (!!_b.done) {
              return [3, 4];
            }
            k = (_c = TdrData_read(_b.value, 2))[0];
            v = _c[1];
            return [4, [k, libtdrjs.find_by_item_ptr(this.data, v)]];
          }
        }
        if (!!_b.done) {
          return [3, 4];
        }
        k = (_c = TdrData_read(_b.value, 2))[0];
        v = _c[1];
        return [4, [k, libtdrjs.find_by_item_ptr(this.data, v)]];
      });
    }).call(this);
  };
  return TSTdrWrapper;
})();
var TdrDataClass = (function () {
  (TdrDataClass = function TdrDataClass() {
  }).Init = function (tdrDataCfg, csharpDataCfg) {
    TdrDataClass.databinCfgs = new Map(tdrDataCfg.map(function (x) {
      return [x.field, x];
    }));
    try {
      for (var _d = (_c = TdrData_values(Object.entries(csharpDataCfg))).next(); !_d.done; _d = _c.next()) {
        var fieldName = (_e = TdrData_read(_d.value, 2))[0];
        var cfg = _e[1];
        TdrDataClass[fieldName] = new CSTdrWrapper(fieldName, cfg.keys);
      }
    } catch (e_8_1) {
      e_8 = { error: e_8_1 };
    } finally {
      try {
        if (_d) {
          if (!_d.done) {
            if (_a = _c.return) {
              _a.call(_c);
            }
          }
        }
      } finally {
        if (e_8) {
          throw e_8.error;
        }
      }
    }
    var databinNamesCs = external_global_CSharp_default().System.Array.CreateInstance(external_global_Puerts_default().$typeof(external_global_CSharp_default().System.String), TdrDataClass.databinCfgs.size);
    try {
      for (var _g = (_f = TdrData_values(TdrData_spreadArray([], TdrData_read(TdrDataClass.databinCfgs.keys()), false).entries())).next(); !_g.done; _g = _f.next()) {
        var i = (_h = TdrData_read(_g.value, 2))[0];
        var name_1 = _h[1];
        databinNamesCs.set_Item(i, name_1);
      }
    } catch (e_9_1) {
      e_9 = { error: e_9_1 };
    } finally {
      try {
        if (_g) {
          if (!_g.done) {
            if (_b = _f.return) {
              _b.call(_f);
            }
          }
        }
      } finally {
        if (e_9) {
          throw e_9.error;
        }
      }
    }
    PuertsDataHandler.RegisterPuertsDataNames(databinNamesCs);
    PuertsDataHandler.RegisterPuertsRecvHandler(function (name, buffer, isAdd) {
      var cfg = TdrDataClass.databinCfgs.get(name);
      var databin = TdrData_N.TdrDataTS[cfg.field];
      var meta = libtdrjs.get_meta(TdrDataClass.dataMetaLib, cfg.type);
      var svrData = libtdrjs.load_lazy_databin(meta, buffer, cfg.keys[0], cfg.keys[1]);
      if (isAdd) {
        if (!databin) {
          return false;
        }
        try {
          for (var svrData_2_1 = (svrData_2 = TdrData_values(svrData)).next(); !svrData_2_1.done; svrData_2_1 = svrData_2.next()) {
            var k = (_b = TdrData_read(svrData_2_1.value, 2))[0];
            var v = _b[1];
            databin.set(k, v);
          }
        } catch (e_10_1) {
          e_10 = { error: e_10_1 };
        } finally {
          try {
            if (svrData_2_1) {
              if (!svrData_2_1.done) {
                if (_a = svrData_2.return) {
                  _a.call(svrData_2);
                }
              }
            }
          } finally {
            if (e_10) {
              throw e_10.error;
            }
          }
        }
      } else {
        TdrData_N.TdrDataTS[cfg.field] = svrData;
      }
      return true;
    });
    var dataTdrdefBuffer = TdrJS.ReadToArrayBuffer(TdrDataClass.dataMetaLibPath);
    TdrDataClass.dataMetaLib = libtdrjs.load_metalib_buf(dataTdrdefBuffer);
  };
  TdrDataClass.Load = function () {
    try {
      for (var _c = (_b = TdrData_values(TdrDataClass.databinCfgs.values())).next(); !_c.done; _c = _b.next()) {
        var cfg = _c.value;
        if (!(buffer = TdrJS.ReadToArrayBuffer(cfg.file))) {
          continue;
        }
        if (!(buffer.byteLength === 0)) {
          try {
            var meta = libtdrjs.get_meta(TdrDataClass.dataMetaLib, cfg.type);
            var data = new TSTdrWrapper(libtdrjs.load_lazy_databin(meta, buffer, cfg.keys[0], cfg.keys[1]), cfg.field);
            TdrData_N.TdrDataTS[cfg.field] = data;
          } catch (e) {
          }
        } else {
        }
      }
      return;
    } catch (e_11_1) {
      e_11 = { error: e_11_1 };
    } finally {
      try {
        if (_c) {
          if (!_c.done) {
            if (_a = _b.return) {
              _a.call(_b);
            }
          }
        }
      } finally {
        if (e_11) {
          throw e_11.error;
        }
      }
    }
  };
  TdrDataClass.Uninit = function () {
    TdrDataClass.dataMetaLib = null;
    try {
      for (var _c = (_b = TdrData_values(TdrDataClass.databinCfgs.values())).next(); !_c.done; _c = _b.next()) {
        var k = _c.value;
        TdrData_N.TdrDataTS[k.field] = null;
      }
      return;
    } catch (e_12_1) {
      e_12 = { error: e_12_1 };
    } finally {
      try {
        if (_c) {
          if (!_c.done) {
            if (_a = _b.return) {
              _a.call(_b);
            }
          }
        }
      } finally {
        if (e_12) {
          throw e_12.error;
        }
      }
    }
  };
  TdrDataClass.MakeKey = function (key1, key2) {
    if ((key = key1 * Math.pow(2, 32) + key2) >= Number.MAX_SAFE_INTEGER) {
      var key = PuertsDataHandler.dataMakeKey(key1, key2);
    }
    return key;
  };
  TdrDataClass.errorCodeDatabin = new CSTdrWrapper("errorCodeDatabin", ["iErrorId"]);
  TdrDataClass.ERROR_ITERATE_MAX_SIZE = 64;
  TdrDataClass.dataMetaLibPath = "InGamePath:JS/Kernel/Tdr/tdrdef_data.bytes";
  return TdrDataClass;
})();
__webpack_require__.g.N = TdrData_a;
if (!((_b = (TdrData_N = __webpack_require__.g.N).TdrDataTS) === null)) {
  TdrData_N.TdrDataTS = TdrDataClass;
} else {
}
var BaseManager = (function () {
  (BaseManager = function BaseManager() {
  }).prototype.Init = function () {
    this.DoInit();
  };
  BaseManager.prototype.UnInit = function () {
    this.DoUnInit();
  };
  BaseManager.prototype.SetApp = function (app) {
    this.m_parentApp = app;
  };
  return BaseManager;
})();
var EventHandle_read = undefined && (undefined.__read) || (function (o, n) {
  if (!(m = (typeof Symbol === "function") && (o[Symbol.iterator]))) {
    return o;
  }
  var i = m.call(o);
  var ar = [];
  try {
    while (n === undefined || (n > 0)) {
      if (!(!(r = i.next()).done)) {
        break;
      }
      ar.push(r.value);
    }
  } catch (error) {
    e = { error: error };
  } finally {
    try {
      if (r) {
        if (!r.done) {
          if (m = i.return) {
            m.call(i);
          }
        }
      }
    } finally {
      if (e) {
        throw e.error;
      }
    }
  }
  return ar;
});
var EventHandle_spreadArray = undefined && (undefined.__spreadArray) || (function (to, from, pack) {
  if (pack || (arguments.length === 2)) {
    var i = 0;
    var l = from.length;
    while (i < l) {
      if (ar) {
        continue;
      }
      if (!(i in from)) {
        if (!ar) {
          var ar = Array.prototype.slice.call(from, 0, i);
        }
        ar[i] = from[i];
      }
      i++;
    }
  }
  return to.concat(ar || (Array.prototype.slice.call(from)));
});
var EventHandle_values = undefined && (undefined.__values) || (function (o) {
  var m = (s = (typeof Symbol === "function") && (Symbol.iterator)) && (o[s]);
  var i = 0;
  if (m) {
    return m.call(o);
  }
  if (o) {
    if (typeof o.length === "number") {
      return { next: function () {
        if (o) {
          if (i >= o.length) {
            o = undefined;
          }
        }
        return { value: o && (o[i]), done: !o };
      } };
    }
  }
  throw new TypeError((s ? "Object is not iterable." : "Symbol.iterator is not defined."));
});
var EventHandler = (function () {
  (EventHandler = function EventHandler(target, delegate) {
    if (target) {
      this.m_weakRefTarget = target;
    }
    this.m_delegate = delegate;
  }).prototype.Clear = function () {
  };
  EventHandler.prototype.Call = function () {
    var argArray = [];
    for (var _i = 0; _i < arguments.length; _i++) {
      argArray[_i] = arguments[_i];
    }
    if (this.m_delegate) {
      if (this.m_weakRefTarget) {
        if (target = this.Target()) {
          (_a = this.m_delegate).call.apply(_a, EventHandle_spreadArray([target], EventHandle_read(argArray), false));
          return;
        }
      }
      this.m_delegate.apply(this, EventHandle_spreadArray([], EventHandle_read(argArray), false));
      return;
    }
    M.G_LOG_LEVEL <= 3 && (N.console.error("EventHandler call error No target or function"));
  };
  EventHandler.prototype.CallInEditor = function () {
    var argArray = [];
    for (var _i = 0; _i < arguments.length; _i++) {
      argArray[_i] = arguments[_i];
    }
    if (this.m_delegate) {
      if (this.m_weakRefTarget) {
        if (target = this.Target()) {
          if (this.m_delegate.name) {
            target[this.m_delegate.name].apply(target, EventHandle_spreadArray([], EventHandle_read(argArray), false));
            return;
          }
          (_a = this.m_delegate).call.apply(_a, EventHandle_spreadArray([target], EventHandle_read(argArray), false));
          return;
        }
      }
      this.m_delegate.apply(this, EventHandle_spreadArray([], EventHandle_read(argArray), false));
      return;
    }
    M.G_LOG_LEVEL <= 3 && (N.console.error("EventHandler call error No target or function"));
  };
  EventHandler.prototype.Target = function () {
    return this.m_weakRefTarget;
  };
  EventHandler.prototype.DelegateFunction = function () {
    return this.m_delegate;
  };
  return EventHandler;
})();
var EventHandlerWeakMap = (function () {
  (EventHandlerWeakMap = function EventHandlerWeakMap() {
    this.map = new Map();
  }).prototype.Clear = function () {
    this.map.clear();
  };
  EventHandlerWeakMap.prototype.AddEventHandler = function (eventID, callBack, target) {
    if (target === undefined) {
      target = undefined;
    }
    if ((tmp = this.GetEventHandlerIndex(eventID, callBack, target)) !== -1) {
      return;
    }
    if ((handleres = this.map.get(eventID)) === undefined) {
      this.map.set(eventID, [new EventHandler(target, callBack)]);
      return;
    }
    handleres.push(new EventHandler(target, callBack));
  };
  EventHandlerWeakMap.prototype.RemoveEventHandler = function (eventID, callBack, target) {
    if (target === undefined) {
      target = undefined;
    }
    if ((index = this.GetEventHandlerIndex(eventID, callBack, target)) === -1) {
      M.G_LOG_LEVEL <= 2 && (N.console.warn("RemoveEventHandler Error Cannt Find Handler :", eventID));
      return;
    }
    if (handleres = this.map.get(eventID)) {
      handleres.splice(index, 1);
    }
  };
  EventHandlerWeakMap.prototype.RemoveEventHandlerByTarget = function (target) {
    if (!target) {
      M.G_LOG_LEVEL <= 3 && (N.console.error("RemoveEventHandlerByTarget target is undefined"));
      return;
    }
    for (var tmp = (it = this.map.values()).next(); !tmp.done; tmp = it.next()) {
      if (handlers = tmp.value) {
        for (var i = handlers.length - 1; i >= 0; i--) {
          if (handlers[i].Target() === target) {
            handlers.splice(i, 1);
          }
        }
      }
    }
  };
  EventHandlerWeakMap.prototype.GetEventHandersByeventID = function (eventID) {
    if (tmpHandlers = this.map.get(eventID)) {
      var tmpArray = [];
      try {
        for (var tmpHandlers_1_1 = (tmpHandlers_1 = EventHandle_values(tmpHandlers)).next(); !tmpHandlers_1_1.done; tmpHandlers_1_1 = tmpHandlers_1.next()) {
          var handler = tmpHandlers_1_1.value;
          tmpArray.push(handler);
        }
      } catch (e_1_1) {
        e_1 = { error: e_1_1 };
      } finally {
        try {
          if (tmpHandlers_1_1) {
            if (!tmpHandlers_1_1.done) {
              if (_a = tmpHandlers_1.return) {
                _a.call(tmpHandlers_1);
              }
            }
          }
        } finally {
          if (e_1) {
            throw e_1.error;
          }
        }
      }
      return tmpArray;
    }
    return tmpHandlers;
  };
  EventHandlerWeakMap.prototype.GetEventHandlerIndex = function (eventID, callBack, target) {
    if (target === undefined) {
      target = undefined;
    }
    if (this.map.has(eventID)) {
      if ((handleres = this.map.get(eventID)) === undefined) {
        return -1;
      }
      for (var i = 0; i < handleres.length; i++) {
        if (tmp = handleres[i]) {
          if (tmp.DelegateFunction() === callBack) {
            if (tmp.Target() === target) {
              return i;
            }
          }
        }
      }
    }
    return -1;
  };
  return EventHandlerWeakMap;
})();
var __extends = undefined && (undefined.__extends) || ((function () {
  var extendStatics = function (d, b) {
    return (extendStatics = Object.setPrototypeOf || ([] instanceof Array && (function (d, b) {
      d.__proto__ = b;
    }) || (function (d, b) {
      for (var p in b) {
        if (!(Object.prototype.hasOwnProperty.call(b, p))) {
          continue;
        }
        d[p] = b[p];
      }
    })))(d, b);
  };
  return function (d, b) {
    var __ = function __() {
      this.constructor = d;
    };
    if (typeof b === "function") {
      if (b !== null) {
        throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
      }
    }
    extendStatics(d, b);
    if (!(b === null)) {
      __.prototype = b.prototype;
    } else {
    }
    d.prototype = Object.create(b);
  };
})());
var PuertsEventRouter = (function (_super) {
  var PuertsEventRouter = function PuertsEventRouter() {
    (_this = _super !== null && (_super.apply(this, arguments)) || (this)).map = new EventHandlerWeakMap();
    return _this;
  };
  __extends(PuertsEventRouter, _super);
  PuertsEventRouter.prototype.DoInit = function () {
  };
  PuertsEventRouter.prototype.DoUnInit = function () {
    this.map.Clear();
  };
  PuertsEventRouter.prototype.DispatchEvent = function (eventStr, data) {
    if (data === undefined) {
      data = undefined;
    }
    if (handleres = this.map.GetEventHandersByeventID(eventStr)) {
      for (var index = 0; index < handleres.length; index++) {
        try {
          handleres[index].Call(data);
        } catch (e) {
          N.reportErrorBugly(e);
        }
      }
    }
  };
  PuertsEventRouter.prototype.AddEventListener = function (eventStr, callBack, target) {
    if (target === undefined) {
      target = undefined;
    }
    this.map.AddEventHandler(eventStr, callBack, target);
  };
  PuertsEventRouter.prototype.RemoveEventListener = function (eventStr, callBack, target) {
    if (target === undefined) {
      target = undefined;
    }
    this.map.RemoveEventHandler(eventStr, callBack, target);
  };
  PuertsEventRouter.prototype.RemoveEventListenerByTarget = function (target) {
    this.map.RemoveEventHandlerByTarget(target);
  };
  return PuertsEventRouter;
})(BaseManager);
var PuertsUIEventManager_extends = undefined && (undefined.__extends) || ((function () {
  var extendStatics = function (d, b) {
    return (extendStatics = Object.setPrototypeOf || ([] instanceof Array && (function (d, b) {
      d.__proto__ = b;
    }) || (function (d, b) {
      for (var p in b) {
        if (!(Object.prototype.hasOwnProperty.call(b, p))) {
          continue;
        }
        d[p] = b[p];
      }
    })))(d, b);
  };
  return function (d, b) {
    var __ = function __() {
      this.constructor = d;
    };
    if (typeof b === "function") {
      if (b !== null) {
        throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
      }
    }
    extendStatics(d, b);
    if (!(b === null)) {
      __.prototype = b.prototype;
    } else {
    }
    d.prototype = Object.create(b);
  };
})());
var PuertsUIEventManager = (function (_super) {
  var PuertsUIEventManager = function PuertsUIEventManager() {
    (_this = _super !== null && (_super.apply(this, arguments)) || (this)).map = new EventHandlerWeakMap();
    _this.map_str = new EventHandlerWeakMap();
    return _this;
  };
  PuertsUIEventManager_extends(PuertsUIEventManager, _super);
  PuertsUIEventManager.prototype.DoInit = function () {
  };
  PuertsUIEventManager.prototype.DoUnInit = function () {
    this.map.Clear();
  };
  PuertsUIEventManager.prototype.DispatchUIEvent = function (eventID, event) {
    if (typeof eventID === "string") {
      if (handleres = this.map_str.GetEventHandersByeventID(eventID)) {
        var index = 0;
        if (index < handleres.length) {
          try {
            handleres[index].Call(event);
          } catch (e) {
            N.reportErrorBugly(e);
          }
          index++;
          if (handleres = this.map.GetEventHandersByeventID(eventID)) {
            for (var i = 0; i < handleres.length; i++) {
              try {
                handleres[i].Call(event);
              } catch (e) {
                N.reportErrorBugly(e);
              }
            }
          }
        }
      }
    }
    if (handleres = this.map.GetEventHandersByeventID(eventID)) {
      for (i = 0; i < handleres.length; i++) {
        try {
          handleres[i].Call(event);
        } catch (e) {
          N.reportErrorBugly(e);
        }
      }
    }
  };
  PuertsUIEventManager.prototype.AddUIEventListener = function (eventID, callBack, target) {
    if (target === undefined) {
      target = undefined;
    }
    if (typeof eventID === "string") {
      this.map_str.AddEventHandler(eventID, callBack, target);
      return;
    }
    this.map.AddEventHandler(eventID, callBack, target);
    if ((_a = this.m_parentApp) === null || (_a === undefined) ? undefined : _a.IsIngame()) {
      if (sys = external_global_CSharp_namespaceObject.CPuertsProxyInterface.GetSystem(external_global_Puerts_namespaceObject.$typeof(external_global_CSharp_namespaceObject.Assets.Scripts.GameSystem.CPuertsProxyUIEventManager))) {
        sys.AddUIEventID(eventID);
      }
    }
  };
  PuertsUIEventManager.prototype.RemoveUIEventListener = function (eventID, callBack, target) {
    if (target === undefined) {
      target = undefined;
    }
    if (typeof eventID === "string") {
      this.map_str.RemoveEventHandler(eventID, callBack, target);
      return;
    }
    this.map.RemoveEventHandler(eventID, callBack, target);
  };
  PuertsUIEventManager.prototype.RemoveUIEventListenerByTarget = function (target) {
    this.map.RemoveEventHandlerByTarget(target);
    this.map_str.RemoveEventHandlerByTarget(target);
  };
  return PuertsUIEventManager;
})(BaseManager);
var JsEnvManager = external_global_CSharp_namespaceObject.com.tencent.pandora.JsEnvManager;
var AppManager = (function () {
  (AppManager = function AppManager() {
    this.appMap = new Map();
    this.m_isInit = false;
  }).GetInstance = function () {
    if (AppManager.instance) {
      return AppManager.instance;
    }
    AppManager.instance = new AppManager();
    AppManager.instance.Init();
    return AppManager.instance;
  };
  AppManager.prototype.Init = function () {
    if (this.m_isInit) {
      M.G_LOG_LEVEL <= 3 && (N.console.error("appmanger is no inited"));
      return;
    }
    JsEnvManager.AddExecuteCallbackDelegate(this.InternalExecuteCallback.bind(this));
    JsEnvManager.AddCommandFromGameDelegate(this.InternalHandleGameCmd.bind(this));
    JsEnvManager.AddCUIEventDispatchDelegate(this.CUIEventDispatchDelegate.bind(this));
    JsEnvManager.AddCUIStrEventDispatchDelegate(this.CUIStrEventDispatchDelegate.bind(this));
    this.m_isInit = true;
  };
  AppManager.prototype.UnInit = function () {
    if (!this.m_isInit) {
      M.G_LOG_LEVEL <= 3 && (N.console.error("appmanger is no init"));
      return;
    }
    this.appMap.forEach(function (value, key) {
      value.UnInit();
    });
    this.appMap.clear();
    this.m_isInit = false;
  };
  AppManager.prototype.RegisteApp = function (ctr) {
    var app = new ctr();
    if (this.appMap.has(app.GetAppId())) {
      return this.appMap.get(app.GetAppId());
    }
    app.Init();
    this.appMap.set(app.GetAppId(), app);
    return app;
  };
  AppManager.prototype.GetAppByAppId = function (appId) {
    return this.appMap.get(appId);
  };
  AppManager.prototype.DispatchUIEventToApp = function (appId, eventID, event) {
    if (app = this.GetAppByAppId(appId)) {
      if (uiEventManager = app.GetManager(PuertsUIEventManager)) {
        uiEventManager.DispatchUIEvent(eventID, event);
      }
    }
  };
  AppManager.prototype.DispatchEventToApp = function (appId, eventStr, data) {
    if (app = this.GetAppByAppId(appId)) {
      if (eventRouter = app.GetManager(PuertsEventRouter)) {
        eventRouter.DispatchEvent(eventStr, data);
      }
    }
  };
  AppManager.prototype.CUIEventDispatchDelegate = function (appId, eventID, event) {
    this.DispatchUIEventToApp(appId, eventID, event);
  };
  AppManager.prototype.CUIStrEventDispatchDelegate = function (appId, eventID, event) {
    this.DispatchUIEventToApp(appId, eventID, event);
  };
  AppManager.prototype.InternalExecuteCallback = function (id, jsonCmd) {
    try {
      if (!(cmdObj = JSON.parse(jsonCmd)) || (typeof cmdObj != "object")) {
        var cmdObj = jsonCmd;
      }
      var baseApp_1;
      this.appMap.forEach(function (value, key) {
        if (baseApp_1 = value) {
          baseApp_1.GameCommandDispatch("InternalExecuteCallback" + id.toString(), cmdObj);
        }
      });
      return;
    } catch (error) {
      baseApp_2 = undefined;
      this.appMap.forEach(function (value, key) {
        if (baseApp_2 = value) {
          baseApp_2.GameCommandDispatch("InternalExecuteCallback" + id.toString(), jsonCmd);
        }
      });
    }
  };
  AppManager.prototype.InternalHandleGameCmd = function (jsonCmd) {
    try {
      if (cmdObj_1 = JSON.parse(jsonCmd)) {
        if (this.m_isInit) {
          if (cmdObj_1.type === "puertsEnvDestory" || (cmdObj_1.type === "logout")) {
            this.UnInit();
            AppManager.instance = undefined;
          }
        } else {
          var baseApp_3;
          this.appMap.forEach(function (value, key) {
            if (baseApp_3 = value) {
              baseApp_3.GameCommandDispatch(cmdObj_1.type, cmdObj_1);
            }
          });
        }
      }
      return;
    } catch (error) {
      stack = (error instanceof Error ? error.stack : "");
      msg = `AppManager InternalExecuteCallback error : ${error}\n`.concat(stack);
      N.reportErrorBugly(msg);
      return;
    }
  };
  return AppManager;
})();
var __awaiter = undefined && (undefined.__awaiter) || (function (thisArg, _arguments, P, generator) {
  var adopt = function adopt(value) {
    if (value instanceof P) {
      return value;
    }
    return new P(function (resolve) {
      resolve(value);
    });
  };
  return new P || (P = Promise)(function (resolve, reject) {
    var fulfilled = function fulfilled(value) {
      try {
        step(generator.next(value));
        return;
      } catch (e) {
        reject(e);
      }
    };
    var rejected = function rejected(value) {
      try {
        step(generator.throw(value));
        return;
      } catch (e) {
        reject(e);
      }
    };
    (step = function step(result) {
      if (result.done) {
        resolve(result.value);
        return;
      }
      adopt(result.value).then(fulfilled, rejected);
    })((generator = generator.apply(thisArg, _arguments || ([]))).next());
  });
});
var TdrProto_generator = undefined && (undefined.__generator) || (function (thisArg, body) {
  var verb = function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  };
  var step = function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
                while (g && (g = 0, op[0] && (_ = 0)), _) try {
                    if (f = 1, y && (t = op[0] & 2 ? y.return : op[0] ? y.throw || ((t = y.return) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
                    if (y = 0, t) op = [op[0] & 2, t.value];
                    switch (op[0]) {
                        case 0: case 1: t = op; break;
                        case 4: _.label++; return { value: op[1], done: false };
                        case 5: _.label++; y = op[1]; op = [0]; continue;
                        case 7: op = _.ops.pop(); _.trys.pop(); continue;
                        default:
                            if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                            if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                            if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                            if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                            if (t[2]) _.ops.pop();
                            _.trys.pop(); continue;
                    }
                    op = body.call(thisArg, _);
                } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
                if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
  };
  var _ = { label: 0, sent: function () {
    if (t[0] & 1) {
      throw t[1];
    }
    return t[1];
  }, trys: [], ops: [] };
  var g = { next: verb(0), throw: verb(1), return: verb(2) };
  (typeof Symbol === "function") && (function () {
    return this;
  });
  return g;
});
var TdrProto_values = undefined && (undefined.__values) || (function (o) {
  var m = (s = (typeof Symbol === "function") && (Symbol.iterator)) && (o[s]);
  var i = 0;
  if (m) {
    return m.call(o);
  }
  if (o) {
    if (typeof o.length === "number") {
      return { next: function () {
        if (o) {
          if (i >= o.length) {
            o = undefined;
          }
        }
        return { value: o && (o[i]), done: !o };
      } };
    }
  }
  throw new TypeError((s ? "Object is not iterable." : "Symbol.iterator is not defined."));
});
var TdrProto_read = undefined && (undefined.__read) || (function (o, n) {
  if (!(m = (typeof Symbol === "function") && (o[Symbol.iterator]))) {
    return o;
  }
  var i = m.call(o);
  var ar = [];
  try {
    while (n === undefined || (n > 0)) {
      if (!(!(r = i.next()).done)) {
        break;
      }
      ar.push(r.value);
    }
  } catch (error) {
    e = { error: error };
  } finally {
    try {
      if (r) {
        if (!r.done) {
          if (m = i.return) {
            m.call(i);
          }
        }
      }
    } finally {
      if (e) {
        throw e.error;
      }
    }
  }
  return ar;
});
var PuertsMsgHandler = external_global_CSharp_default().Assets.Scripts.GameSystem.PuertsMsgHandler;
var TdrProto_TdrJS = __webpack_require__.g.CSharp.PuertsExt.TdrJs;
(function (ProtoHandlerErrMsg) {
  ProtoHandlerErrMsg.TIMEOUT = "timeout";
  ProtoHandlerErrMsg.HANDLER_REMOVED_BY_TARGET = "handler removed by target";
  ProtoHandlerErrMsg.CONNECTION_CLOSED = "connection colsed";
})(ProtoHandlerErrMsg || (ProtoHandlerErrMsg = {}));
var TdrProtoClass = (function () {
  (TdrProtoClass = function TdrProtoClass() {
  }).Init = function (tdrProtoCfg) {
    (appInstance = AppManager.GetInstance().GetAppByAppId(0)).GetManager(PuertsUIEventManager).AddUIEventListener(56923, TdrProtoClass.onDisconnect, TdrProtoClass);
    var protoTdrdefBuffer = TdrProto_TdrJS.ReadToArrayBuffer(TdrProtoClass.protoMetaLibPath);
    TdrProtoClass.protoMetaLib = libtdrjs.load_metalib_buf(protoTdrdefBuffer);
    TdrProtoClass.tdrProtoCfg = tdrProtoCfg;
    TdrProtoClass.protoVer = TdrProtoClass.protoMetaLib.version;
    TdrProtoClass.tdrPkgMeta = libtdrjs.get_meta(TdrProtoClass.protoMetaLib, "CSPkg");
    var csPkgMaxSize = libtdrjs.metamaxbufsize(TdrProtoClass.protoMetaLib, "CSPkg");
    TdrProtoClass.tdrPkgPackBuffer = new ArrayBuffer(csPkgMaxSize);
    PuertsMsgHandler.RegisterPuertsProtoIds(Uint32Array.from(tdrProtoCfg.keys()).buffer);
    PuertsMsgHandler.RegisterPuertsRecvHandler(function (msgId, buffer, _cspkg) {
      try {
        var msg = libtdrjs.buf2table(TdrProtoClass.tdrPkgMeta, buffer);
        return TdrProtoClass.HandleLobbyMsgRecv(msgId, msg);
      } catch (e) {
        if (e instanceof Error) {
          e.message = `[TDRJS] Error While Handle Recv MsgId: ${msgId}, `.concat(e.message);
        }
        throw e;
      }
    });
  };
  TdrProtoClass.Uninit = function () {
    PuertsMsgHandler.RegisterPuertsProtoIds(Uint32Array.from([]).buffer);
    PuertsMsgHandler.RegisterPuertsRecvHandler(null);
    TdrProtoClass.protoMetaLib = null;
    TdrProtoClass.tdrPkgMeta = null;
    TdrProtoClass.tdrPkgPackBuffer = null;
    TdrProtoClass.registeredHandlers.clear();
    TdrProtoClass.trackingPromises.clear();
  };
  TdrProtoClass.CreateCSPKG = function (msgId, msgBody) {
    var fieldName = TdrProtoClass.tdrProtoCfg.get(msgId);
    (_a = {})[fieldName] = msgBody;
    return { PkgHead: { MsgID: msgId, Version: TdrProtoClass.protoVer, SvrPkgSeq: 0, Reserve: 0 }, PkgData: _a };
  };
  TdrProtoClass.SendMsgPromise = function (reqMsgId, rspMsgId, request, target, needReject) {
    return __awaiter(this, undefined, undefined, function () {
      return TdrProto_generator(this, function (_a) {
        req = TdrProtoClass.CreateCSPKG(reqMsgId, request);
        if (!TdrProtoClass.CanSendMsg(reqMsgId)) {
          return [2, new Promise(function (_resolve, _reject) {
            var errMsg = `[TDRJS] send lobby msg while not logged in ${JsonSerializer.stringify(req)}`;
            if (needReject) {
              setTimeout(function () {
                _reject(new Error(errMsg));
              }, 0);
              return;
            }
          })];
        }
        needTrack = true;
        promise = new Promise(function (_resolve, _reject) {
          resolve = function (rsp) {
            cleanup();
            _resolve(rsp);
          };
          var cleanup = function () {
            external_global_CSharp_default().Assets.Scripts.UI.CMessageBoxHelper.instance.CloseSendMsgAlert();
            TdrProtoClass.trackingPromises.delete(promise);
            TdrProtoClass.UnRegisterMsgHandlerInternal(rspMsgId, resolve, target);
            external_global_CSharp_default().CTimerManager.instance.RemoveTimer(timeoutTimer);
            needTrack = false;
          };
          var reqStack = new Error().stack;
          reject = function (e) {
            cleanup();
            var errMsg = (errMsg = (errMsg = `[TDRJS][Reject] SendMsgPromise failed ${JsonSerializer.stringify(req)}`) + `Err: ${e} while waiting msg: `.concat(rspMsgId)) + `\nreq_stack_begin\n${reqStack}\nreq_stack_end\n`;
            if (needReject) {
              _reject(new Error(errMsg));
              return;
            }
          };
          var timeoutTimer = external_global_CSharp_default().CTimerManager.instance.AddTimer(TdrProtoClass.sendMessagePromiseTimeoutMS, 1, function () {
            reject(ProtoHandlerErrMsg.TIMEOUT);
          });
          TdrProtoClass.RegisterMsgHandler(rspMsgId, resolve, target);
          TdrProtoClass.SendLobbyMsg(req, true);
        });
        if (needTrack) {
          promise.resolve = resolve;
          promise.reject = reject;
          promise.target = target;
          promise.rspMsgId = rspMsgId;
          TdrProtoClass.trackingPromises.add(promise);
        }
        return [2, promise];
      });
    });
  };
  TdrProtoClass.SendLobbyMsg = function (req, isShowAlert) {
    if (isShowAlert === undefined) {
      isShowAlert = true;
    }
    if (!TdrProtoClass.CanSendMsg(req.PkgHead.MsgID)) {
      M.G_LOG_LEVEL <= 3 && (TdrProto_N.console.error(`[TDRJS] send lobby msg while not logged in ${JsonSerializer.stringify(req)}`));
      return;
    }
    if (TdrProto_TdrJS.IS_DISABLE_PANDORA_PUERTS_TDRJS) {
      return;
    }
    if (isShowAlert) {
      external_global_CSharp_default().Assets.Scripts.UI.CMessageBoxHelper.instance.OpenSendMsgAlert(TdrProtoClass.sendMessagePromiseTimeoutMS);
    }
    TdrProtoClass.PrintSend(req);
    if (M.UNITY_EDITOR) {
      if (TdrProtoClass.TryInterceptReq(req)) {
        return;
      }
    }
    try {
      var usedSize = libtdrjs.table2buf(TdrProtoClass.tdrPkgMeta, req, TdrProtoClass.tdrPkgPackBuffer);
      PuertsMsgHandler.PushSendMsg(TdrProtoClass.tdrPkgPackBuffer.slice(0, usedSize));
      return;
    } catch (e) {
      if (e instanceof Error) {
        e.message = `[TDRJS] Error While Send Msg: ${JsonSerializer.stringify(req)}, `.concat(e.message);
      }
      throw e;
    }
  };
  TdrProtoClass.PackTsMsg2CSComm = function (msg) {
    var usedSize = libtdrjs.table2buf(TdrProtoClass.tdrPkgMeta, msg, TdrProtoClass.tdrPkgPackBuffer);
    return PuertsMsgHandler.PackTsMsg2CSComm(TdrProtoClass.tdrPkgPackBuffer.slice(0, usedSize));
  };
  TdrProtoClass.PackTsMsgSubObj2CSComm = function (msgSubObject, metaStr, cType) {
    var meta = libtdrjs.get_meta(TdrProtoClass.protoMetaLib, metaStr);
    var usedSize = libtdrjs.table2buf(meta, msgSubObject, TdrProtoClass.tdrPkgPackBuffer);
    return PuertsMsgHandler.PackTsMsgSubObj2CSComm(TdrProtoClass.tdrPkgPackBuffer.slice(0, usedSize), cType);
  };
  TdrProtoClass.RegisterMsgHandler = function (msgId, handler, target) {
    TdrProtoClass.RegisterMsgHandlerInternal(msgId, handler, target);
  };
  TdrProtoClass.CanSendMsg = function (msgId) {
    if (external_global_CSharp_default().Assets.Scripts.GameLogic.LobbyLogic.instance.isLogin) {
      if (external_global_CSharp_default().Assets.Scripts.Framework.NetworkModule.instance.lobbySvr.connected) {
        return true;
      }
    }
    return M.UNITY_EDITOR && (TdrProtoClass.IsReqMsgIntercepted(msgId));
  };
  TdrProtoClass.onDisconnect = function () {
    try {
      for (var _c = (_b = TdrProto_values(TdrProtoClass.trackingPromises)).next(); !_c.done; _c = _b.next()) {
        (promise = _c.value).reject(ProtoHandlerErrMsg.CONNECTION_CLOSED);
      }
      return;
    } catch (e_1_1) {
      e_1 = { error: e_1_1 };
    } finally {
      try {
        if (_c) {
          if (!_c.done) {
            if (_a = _b.return) {
              _a.call(_b);
            }
          }
        }
      } finally {
        if (e_1) {
          throw e_1.error;
        }
      }
    }
  };
  TdrProtoClass.RegisterMsgHandlerInternal = function (msgId, handler, target) {
    if (!(handlers = TdrProtoClass.registeredHandlers.get(msgId))) {
      var handlers = new Array();
      TdrProtoClass.registeredHandlers.set(msgId, handlers);
    }
    handlers.push({ t: target, h: handler });
  };
  TdrProtoClass.UnRegisterMsgHandlerInternal = function (msgId, handler, target) {
    try {
      for (var _d = (_c = TdrProto_values(TdrProtoClass.registeredHandlers)).next(); !_d.done; _d = _c.next()) {
        var id = (_e = TdrProto_read(_d.value, 2))[0];
        var handlers = _e[1];
        if (!msgId) {
          continue;
        }
        if (id === msgId) {
          var new_handlers = handlers.filter(function (hi) {
            return !(shouldRemove = (!target || (hi.t === target)) && (!handler || (hi.h === handler)));
          });
          TdrProtoClass.registeredHandlers.set(id, new_handlers);
        }
      }
    } catch (e_2_1) {
      e_2 = { error: e_2_1 };
    } finally {
      try {
        if (_d) {
          if (!_d.done) {
            if (_a = _c.return) {
              _a.call(_c);
            }
          }
        }
      } finally {
        if (e_2) {
          throw e_2.error;
        }
      }
    }
    if (target) {
      try {
        for (var _g = (_f = TdrProto_values(TdrProtoClass.trackingPromises)).next(); !_g.done; _g = _f.next()) {
          if ((promise = _g.value).target === target) {
            promise.reject(ProtoHandlerErrMsg.HANDLER_REMOVED_BY_TARGET);
          }
        }
        return;
      } catch (e_3_1) {
        e_3 = { error: e_3_1 };
      } finally {
        try {
          if (_g) {
            if (!_g.done) {
              if (_b = _f.return) {
                _b.call(_f);
              }
            }
          }
        } finally {
          if (e_3) {
            throw e_3.error;
          }
        }
      }
    }
  };
  TdrProtoClass.DebugPrintRegisteredMsgHandler = function () {
    try {
      for (var _d = (_c = TdrProto_values(TdrProto_N.TdrProto.registeredHandlers)).next(); !_d.done; _d = _c.next()) {
        var id = (_e = TdrProto_read(_d.value, 2))[0];
        var handlers = _e[1];
        try {
          for (var handlers_1_1 = (handlers_1 = TdrProto_values(handlers)).next(); !handlers_1_1.done; handlers_1_1 = handlers_1.next()) {
            var t = (_f = handlers_1_1.value).t;
            var h = _f.h;
          }
        } catch (e_5_1) {
          e_5 = { error: e_5_1 };
        } finally {
          try {
            if (handlers_1_1) {
              if (!handlers_1_1.done) {
                if (_b = handlers_1.return) {
                  _b.call(handlers_1);
                }
              }
            }
          } finally {
            if (e_5) {
              throw e_5.error;
            }
          }
        }
      }
      return;
    } catch (e_4_1) {
      e_4 = { error: e_4_1 };
    } finally {
      try {
        if (_d) {
          if (!_d.done) {
            if (_a = _c.return) {
              _a.call(_c);
            }
          }
        }
      } finally {
        if (e_4) {
          throw e_4.error;
        }
      }
    }
  };
  TdrProtoClass.HandleLobbyMsgRecv = function (msgId, msg) {
    TdrProtoClass.PrintRecv(msg);
    if (handlers = TdrProtoClass.registeredHandlers.get(msgId)) {
      var fieldName = TdrProtoClass.tdrProtoCfg.get(msgId);
      try {
        for (var handlers_2_1 = (handlers_2 = TdrProto_values(handlers)).next(); !handlers_2_1.done; handlers_2_1 = handlers_2.next()) {
          var t = (_b = handlers_2_1.value).t;
          var h = _b.h;
          if (M.UNITY_EDITOR) {
            var funName = h.name;
            var tObj = t;
            if (funName) {
              if (typeof tObj[funName] === "function") {
                tObj[funName](msg.PkgData[fieldName]);
              }
            } else {
              h.call(t, msg.PkgData[fieldName]);
              h.call(t, msg.PkgData[fieldName]);
            }
          } else {
            h.call(t, msg.PkgData[fieldName]);
          }
        }
      } catch (e_6_1) {
        e_6 = { error: e_6_1 };
      } finally {
        try {
          if (handlers_2_1) {
            if (!handlers_2_1.done) {
              if (_a = handlers_2.return) {
                _a.call(handlers_2);
              }
            }
          }
        } finally {
          if (e_6) {
            throw e_6.error;
          }
        }
      }
      return true;
    }
    return false;
  };
  TdrProtoClass.Format = function (template) {
    var substitutions = [];
    for (var _i = 1; _i < arguments.length; _i++) {
      substitutions[_i - 1] = arguments[_i];
    }
    var result = template;
    for (var i = 0; i < substitutions.length; i++) {
      result = result.replace(`{${i}}`, substitutions[i]);
    }
    return result;
  };
  TdrProtoClass.CanPrint = function (msgId) {
    if (!TdrProtoClass.filterMsgIds) {
      TdrProtoClass.filterMsgIds = new Set([]);
    }
    return !TdrProtoClass.filterMsgIds.has(msgId);
  };
  TdrProtoClass.GetOpenId = function () {
    if (openId = external_global_CSharp_default().ApolloHelper.GetInstance().OpenId) {
      if (openId !== "") {
        return openId;
      }
    }
    return "none";
  };
  TdrProtoClass.GetMsgName = function (msgId) {
    return external_global_CSharp_default().Assets.Scripts.Framework.NetworkModule.instance.GetMsgName(msgId);
  };
  TdrProtoClass.GetTime = function () {
    var hours = (date = new Date()).getHours();
    var minutes = date.getMinutes();
    var seconds = date.getSeconds();
    var millis = date.getMilliseconds();
    return `${hours}:`.concat(minutes, ":").concat(seconds, ".").concat(millis);
  };
  TdrProtoClass.PrintSend = function (msg) {
    if (!TdrProtoClass.CanPrint(msg.PkgHead.MsgID)) {
      return;
    }
    var msgId = msg.PkgHead.MsgID;
  };
  TdrProtoClass.PrintRecv = function (msg) {
    if (!TdrProtoClass.CanPrint(msg.PkgHead.MsgID)) {
      return;
    }
    var msgId = msg.PkgHead.MsgID;
  };
  TdrProtoClass.ClearReqMsgInterceptions = function () {
    TdrProtoClass.interceptedReqMsg = undefined;
  };
  TdrProtoClass.LobbyMsgRecvSimulated = function (msg) {
    TdrProtoClass.HandleLobbyMsgRecv(msg.PkgHead.MsgID, msg);
  };
  TdrProtoClass.SetReqMsgInterception = function (msgId, h, target) {
    if (!TdrProtoClass.interceptedReqMsg) {
      TdrProtoClass.interceptedReqMsg = new Map();
    }
    var handler = { t: target, h: h };
    TdrProtoClass.interceptedReqMsg.set(msgId, handler);
  };
  TdrProtoClass.IsReqMsgIntercepted = function (msgId) {
    if (!TdrProtoClass.interceptedReqMsg) {
      return false;
    }
    return TdrProtoClass.interceptedReqMsg.has(msgId);
  };
  TdrProtoClass.TryInterceptReq = function (msg) {
    if (!TdrProtoClass.interceptedReqMsg) {
      return false;
    }
    var msgId = msg.PkgHead.MsgID;
    if (!(handler = TdrProtoClass.interceptedReqMsg.get(msgId))) {
      return false;
    }
    var t = handler.t;
    var h = handler.h;
    var fieldName = TdrProtoClass.tdrProtoCfg.get(msgId);
    h.call(t, msg.PkgData[fieldName]);
    return true;
  };
  TdrProtoClass.sendMessagePromiseTimeoutMS = 5000;
  TdrProtoClass.protoMetaLibPath = "InGamePath:JS/Kernel/Tdr/tdrdef_proto.bytes";
  TdrProtoClass.trackingPromises = new Set();
  TdrProtoClass.registeredHandlers = new Map();
  TdrProtoClass.protoVer = 0;
  return TdrProtoClass;
})();
__webpack_require__.g.N = TdrProto_a;
if (!((TdrProto_b = (TdrProto_N = __webpack_require__.g.N).TdrProto) === null)) {
  TdrProto_N.TdrProto = TdrProtoClass;
} else {
}
var InterfaceMap = (function () {
  (InterfaceMap = function InterfaceMap() {
    this.m_interfaceTypeMap = new Map();
  }).prototype.Clear = function (deleget) {
    if (deleget) {
      for (var tmp = (it = this.m_interfaceTypeMap.values()).next(); !tmp.done; tmp = it.next()) {
        if (itf = tmp.value) {
          deleget(itf);
        }
      }
    }
    this.m_interfaceTypeMap.clear();
  };
  InterfaceMap.prototype.Get = function (T) {
    return this.m_interfaceTypeMap.get(T);
  };
  InterfaceMap.prototype.Regist = function (T, deleget) {
    if (i = this.m_interfaceTypeMap.get(T)) {
      return i;
    }
    var i = new T();
    if (deleget) {
      deleget(i);
    }
    this.m_interfaceTypeMap.set(T, i);
    return i;
  };
  InterfaceMap.prototype.UnRegist = function (T, deleget) {
    if (i = this.m_interfaceTypeMap.get(T)) {
      if (deleget) {
        deleget(i);
      }
      this.m_interfaceTypeMap.delete(T);
    }
  };
  return InterfaceMap;
})();
var PuertsSystemManager_extends = undefined && (undefined.__extends) || ((function () {
  var extendStatics = function (d, b) {
    return (extendStatics = Object.setPrototypeOf || ([] instanceof Array && (function (d, b) {
      d.__proto__ = b;
    }) || (function (d, b) {
      for (var p in b) {
        if (!(Object.prototype.hasOwnProperty.call(b, p))) {
          continue;
        }
        d[p] = b[p];
      }
    })))(d, b);
  };
  return function (d, b) {
    var __ = function __() {
      this.constructor = d;
    };
    if (typeof b === "function") {
      if (b !== null) {
        throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
      }
    }
    extendStatics(d, b);
    if (!(b === null)) {
      __.prototype = b.prototype;
    } else {
    }
    d.prototype = Object.create(b);
  };
})());
var PuertsSystemManager = (function (_super) {
  var PuertsSystemManager = function PuertsSystemManager() {
    (_this = _super !== null && (_super.apply(this, arguments)) || (this)).m_systemMap = new InterfaceMap();
    return _this;
  };
  PuertsSystemManager_extends(PuertsSystemManager, _super);
  PuertsSystemManager.prototype.DoInit = function () {
  };
  PuertsSystemManager.prototype.DoUnInit = function () {
    this.m_systemMap.Clear(function (system) {
      try {
        system.UnInit();
      } catch (e) {
        N.reportErrorBugly(e);
      }
      N.TdrProto.UnRegisterMsgHandlerInternal(0, undefined, system);
    });
  };
  PuertsSystemManager.prototype.GetSystem = function (T) {
    return this.m_systemMap.Get(T);
  };
  PuertsSystemManager.prototype.RegistSystem = function (T) {
    return this.m_systemMap.Regist(T, function (system) {
      system.Init();
    });
  };
  PuertsSystemManager.prototype.UnRegistSystem = function (T) {
    this.m_systemMap.UnRegist(T, function (system) {
      system.UnInit();
      N.TdrProto.UnRegisterMsgHandlerInternal(0, undefined, system);
      N.SerializeSystem(system);
    });
  };
  return PuertsSystemManager;
})(BaseManager);
var PuertsLogicManager_extends = undefined && (undefined.__extends) || ((function () {
  var extendStatics = function (d, b) {
    return (extendStatics = Object.setPrototypeOf || ([] instanceof Array && (function (d, b) {
      d.__proto__ = b;
    }) || (function (d, b) {
      for (var p in b) {
        if (!(Object.prototype.hasOwnProperty.call(b, p))) {
          continue;
        }
        d[p] = b[p];
      }
    })))(d, b);
  };
  return function (d, b) {
    var __ = function __() {
      this.constructor = d;
    };
    if (typeof b === "function") {
      if (b !== null) {
        throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
      }
    }
    extendStatics(d, b);
    if (!(b === null)) {
      __.prototype = b.prototype;
    } else {
    }
    d.prototype = Object.create(b);
  };
})());
var PuertsLogicManager_values = undefined && (undefined.__values) || (function (o) {
  var m = (s = (typeof Symbol === "function") && (Symbol.iterator)) && (o[s]);
  var i = 0;
  if (m) {
    return m.call(o);
  }
  if (o) {
    if (typeof o.length === "number") {
      return { next: function () {
        if (o) {
          if (i >= o.length) {
            o = undefined;
          }
        }
        return { value: o && (o[i]), done: !o };
      } };
    }
  }
  throw new TypeError((s ? "Object is not iterable." : "Symbol.iterator is not defined."));
});
var PuertsLogicManager = (function (_super) {
  var PuertsLogicManager = function PuertsLogicManager() {
    (_this = _super !== null && (_super.apply(this, arguments)) || (this)).m_Strategy = 0;
    _this.m_logicTypeDict = new Map();
    _this.m_logicDict = new Map();
    return _this;
  };
  PuertsLogicManager_extends(PuertsLogicManager, _super);
  PuertsLogicManager.prototype.DoInit = function () {
  };
  PuertsLogicManager.prototype.DoUnInit = function () {
    var tmpArray = [];
    for (var tmp = (it = this.m_logicDict.values()).next(); !tmp.done; tmp = it.next()) {
      if (logic = tmp.value) {
        tmpArray.push(logic);
      }
    }
    try {
      for (var tmpArray_1_1 = (tmpArray_1 = PuertsLogicManager_values(tmpArray)).next(); !tmpArray_1_1.done; tmpArray_1_1 = tmpArray_1.next()) {
        var logic = tmpArray_1_1.value;
        try {
          this.StopLogic(logic);
        } catch (e) {
          N.reportErrorBugly(e);
        }
      }
    } catch (e_1_1) {
      e_1 = { error: e_1_1 };
    } finally {
      try {
        if (tmpArray_1_1) {
          if (!tmpArray_1_1.done) {
            if (_a = tmpArray_1.return) {
              _a.call(tmpArray_1);
            }
          }
        }
      } finally {
        if (e_1) {
          throw e_1.error;
        }
      }
    }
    this.m_logicDict.clear();
    this.m_logicTypeDict.clear();
  };
  PuertsLogicManager.prototype.AddLogic = function (logic) {
    if (!logic) {
      M.G_LOG_LEVEL <= 3 && (N.console.error("CBusinessLogicManager.AddLogic", "invalid params"));
      return;
    }
    this.m_logicDict.set(logic.GetId(), logic);
    if (!(logicList = this.m_logicTypeDict.get(logic.constructor))) {
      var logicList = [];
      this.m_logicTypeDict.set(logic.constructor, logicList);
    }
    if (!logicList.find(function (element) {
    return element === logic;
  })) {
      logicList.push(logic);
    }
  };
  PuertsLogicManager.prototype.RemoveLogic = function (logic) {
    if (!logic) {
      return;
    }
    if (this.m_logicDict.has(logic.GetId())) {
      this.m_logicDict.delete(logic.GetId());
    }
    if (logicList = this.m_logicTypeDict.get(logic.constructor)) {
      if ((index = logicList.indexOf(logic)) >= 0) {
        logicList.splice(index, 1);
        return;
      }
    }
  };
  PuertsLogicManager.prototype.StartLogic = function (ctr, param) {
    var logicType = ctr;
    if (typeof ctr === "string") {
      logicType = N.importSync(ctr).default;
    }
    try {
      var logic = new logicType();
    } catch (e) {
      return null;
    }
    logic.Start(param);
    return logic;
  };
  PuertsLogicManager.prototype.StopLogicByType = function (ctr) {
    if (logicList = this.m_logicTypeDict.get(ctr)) {
      for (var i = (logicList === null || (logicList === undefined) ? undefined : logicList.length) - 1; i >= 0; i--) {
        logicList[i].Stop();
      }
    }
  };
  PuertsLogicManager.prototype.StopLogic = function (logic) {
    if (!logic) {
      return;
    }
    var id = logic.GetId();
    this.StopLogicById(id);
  };
  PuertsLogicManager.prototype.StopLogicById = function (id) {
    if (logic = this.m_logicDict.get(id)) {
      logic.Stop();
    }
  };
  PuertsLogicManager.prototype.GetLogicById = function (id) {
    return this.m_logicDict.get(id);
  };
  PuertsLogicManager.prototype.GetLogic = function (ctr) {
    if (logicList = this.m_logicTypeDict.get(ctr)) {
      if (logicList.length > 0) {
        return logicList[0];
      }
    }
  };
  return PuertsLogicManager;
})(BaseManager);
var PuertsGameCommandRouter_extends = undefined && (undefined.__extends) || ((function () {
  var extendStatics = function (d, b) {
    return (extendStatics = Object.setPrototypeOf || ([] instanceof Array && (function (d, b) {
      d.__proto__ = b;
    }) || (function (d, b) {
      for (var p in b) {
        if (!(Object.prototype.hasOwnProperty.call(b, p))) {
          continue;
        }
        d[p] = b[p];
      }
    })))(d, b);
  };
  return function (d, b) {
    var __ = function __() {
      this.constructor = d;
    };
    if (typeof b === "function") {
      if (b !== null) {
        throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
      }
    }
    extendStatics(d, b);
    if (!(b === null)) {
      __.prototype = b.prototype;
    } else {
    }
    d.prototype = Object.create(b);
  };
})());
var PuertsGameCommandRouter = (function (_super) {
  var PuertsGameCommandRouter = function PuertsGameCommandRouter() {
    (_this = _super !== null && (_super.apply(this, arguments)) || (this)).map = new EventHandlerWeakMap();
    return _this;
  };
  PuertsGameCommandRouter_extends(PuertsGameCommandRouter, _super);
  PuertsGameCommandRouter.prototype.DoInit = function () {
  };
  PuertsGameCommandRouter.prototype.DoUnInit = function () {
    this.map.Clear();
  };
  PuertsGameCommandRouter.prototype.DispatchGameCommand = function (commandId, command) {
    if (command === undefined) {
      command = undefined;
    }
    if (handleres = this.map.GetEventHandersByeventID(commandId)) {
      for (var index = 0; index < handleres.length; index++) {
        try {
          handleres[index].Call(command);
        } catch (e) {
          N.reportErrorBugly(e);
        }
      }
    }
  };
  PuertsGameCommandRouter.prototype.AddGameCommandListener = function (commandId, callBack, target) {
    if (target === undefined) {
      target = undefined;
    }
    this.map.AddEventHandler(commandId, callBack, target);
  };
  PuertsGameCommandRouter.prototype.RemoveGameCommandListener = function (commandId, callBack, target) {
    if (target === undefined) {
      target = undefined;
    }
    this.map.RemoveEventHandler(commandId, callBack, target);
  };
  PuertsGameCommandRouter.prototype.RemoveGameCommandListenerByTarget = function (target) {
    this.map.RemoveEventHandlerByTarget(target);
  };
  return PuertsGameCommandRouter;
})(BaseManager);
var CSharpEventRouterManager_extends = undefined && (undefined.__extends) || ((function () {
  var extendStatics = function (d, b) {
    return (extendStatics = Object.setPrototypeOf || ([] instanceof Array && (function (d, b) {
      d.__proto__ = b;
    }) || (function (d, b) {
      for (var p in b) {
        if (!(Object.prototype.hasOwnProperty.call(b, p))) {
          continue;
        }
        d[p] = b[p];
      }
    })))(d, b);
  };
  return function (d, b) {
    var __ = function __() {
      this.constructor = d;
    };
    if (typeof b === "function") {
      if (b !== null) {
        throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
      }
    }
    extendStatics(d, b);
    if (!(b === null)) {
      __.prototype = b.prototype;
    } else {
    }
    d.prototype = Object.create(b);
  };
})());
var CSharpEventRouterManager_values = undefined && (undefined.__values) || (function (o) {
  var m = (s = (typeof Symbol === "function") && (Symbol.iterator)) && (o[s]);
  var i = 0;
  if (m) {
    return m.call(o);
  }
  if (o) {
    if (typeof o.length === "number") {
      return { next: function () {
        if (o) {
          if (i >= o.length) {
            o = undefined;
          }
        }
        return { value: o && (o[i]), done: !o };
      } };
    }
  }
  throw new TypeError((s ? "Object is not iterable." : "Symbol.iterator is not defined."));
});
var CSharpEventRouterManager_read = undefined && (undefined.__read) || (function (o, n) {
  if (!(m = (typeof Symbol === "function") && (o[Symbol.iterator]))) {
    return o;
  }
  var i = m.call(o);
  var ar = [];
  try {
    while (n === undefined || (n > 0)) {
      if (!(!(r = i.next()).done)) {
        break;
      }
      ar.push(r.value);
    }
  } catch (error) {
    e = { error: error };
  } finally {
    try {
      if (r) {
        if (!r.done) {
          if (m = i.return) {
            m.call(i);
          }
        }
      }
    } finally {
      if (e) {
        throw e.error;
      }
    }
  }
  return ar;
});
var CSharpEventRouterManager_spreadArray = undefined && (undefined.__spreadArray) || (function (to, from, pack) {
  if (pack || (arguments.length === 2)) {
    var i = 0;
    var l = from.length;
    while (i < l) {
      if (ar) {
        continue;
      }
      if (!(i in from)) {
        if (!ar) {
          var ar = Array.prototype.slice.call(from, 0, i);
        }
        ar[i] = from[i];
      }
      i++;
    }
  }
  return to.concat(ar || (Array.prototype.slice.call(from)));
});
var CSharpEventRouterManager = (function (_super) {
  var CSharpEventRouterManager = function CSharpEventRouterManager() {
    (_this = _super !== null && (_super.apply(this, arguments)) || (this)).bindCache = new Map();
    return _this;
  };
  CSharpEventRouterManager_extends(CSharpEventRouterManager, _super);
  CSharpEventRouterManager.prototype.DoInit = function () {
  };
  CSharpEventRouterManager.prototype.DoUnInit = function () {
    var _this = this;
    this.bindCache.forEach(function (value, _key) {
      if (value) {
        value.forEach(function (funval, _funkey) {
          if (funval) {
            try {
              for (var funval_1_1 = (funval_1 = CSharpEventRouterManager_values(funval)).next(); !funval_1_1.done; funval_1_1 = funval_1.next()) {
                var funObj = funval_1_1.value;
                try {
                  _this.RemoveEventHandlerByFunObj(funObj);
                } catch (error) {
                  N.reportErrorBugly(error);
                }
                funObj.fun = null;
              }
              return;
            } catch (e_1_1) {
              e_1 = { error: e_1_1 };
            } finally {
              try {
                if (funval_1_1) {
                  if (!funval_1_1.done) {
                    if (_a = funval_1.return) {
                      _a.call(funval_1);
                    }
                  }
                }
              } finally {
                if (e_1) {
                  throw e_1.error;
                }
              }
            }
          }
        });
        value.clear();
      }
    });
    this.bindCache.clear();
  };
  CSharpEventRouterManager.prototype.AddEventHandler = function (eventId, func, target) {
    external_global_CSharp_namespaceObject.EventRouter.GetInstance().AddEventHandler(eventId, this.BindFun(func, target, eventId));
  };
  CSharpEventRouterManager.prototype.RemoveEventHandler = function (eventId, func, target) {
    M.G_LOG_LEVEL <= 1 && (N.console.log(`CSharpEventRouterManager -- RemoveEventHandler eventId:${eventId}`));
    if (funObj = this.GetBindFunAndRemove(func, target, eventId)) {
      external_global_CSharp_namespaceObject.EventRouter.GetInstance().RemoveEventHandler(eventId, funObj.fun);
    }
  };
  CSharpEventRouterManager.prototype.BroadCastEvent = function (eventId) {
    external_global_CSharp_namespaceObject.EventRouter.GetInstance().BroadCastEvent(eventId);
  };
  CSharpEventRouterManager.prototype.AddEventHandler1 = function (eventId, func, target, type) {
    (addEventHandlerFun = external_global_Puerts_default().$genericMethod(external_global_CSharp_namespaceObject.EventRouter, "AddEventHandler", type)).call(external_global_CSharp_namespaceObject.EventRouter.GetInstance(), eventId, this.BindFun(func, target, eventId, type));
  };
  CSharpEventRouterManager.prototype.RemoveEventHandler1 = function (eventId, func, target, type) {
    if (funObj = this.GetBindFunAndRemove(func, target, eventId, type)) {
      (removeEventHandlerFun = external_global_Puerts_default().$genericMethod(external_global_CSharp_namespaceObject.EventRouter, "RemoveEventHandler", type)).call(external_global_CSharp_namespaceObject.EventRouter.GetInstance(), eventId, funObj.fun);
    }
  };
  CSharpEventRouterManager.prototype.BroadCastEvent1 = function (eventId, type, param) {
    (broadCastEventFun = external_global_Puerts_default().$genericMethod(external_global_CSharp_namespaceObject.EventRouter, "BroadCastEvent", type)).call(external_global_CSharp_namespaceObject.EventRouter.GetInstance(), eventId, param);
  };
  CSharpEventRouterManager.prototype.AddEventHandler2 = function (eventId, func, target, type1, type2) {
    (addEventHandlerFun = external_global_Puerts_default().$genericMethod(external_global_CSharp_namespaceObject.EventRouter, "AddEventHandler", type1, type2)).call(external_global_CSharp_namespaceObject.EventRouter.GetInstance(), eventId, this.BindFun(func, target, eventId, type1, type2));
  };
  CSharpEventRouterManager.prototype.RemoveEventHandler2 = function (eventId, func, target, type1, type2) {
    if (funObj = this.GetBindFunAndRemove(func, target, eventId, type1, type2)) {
      (removeEventHandlerFun = external_global_Puerts_default().$genericMethod(external_global_CSharp_namespaceObject.EventRouter, "RemoveEventHandler", type1, type2)).call(external_global_CSharp_namespaceObject.EventRouter.GetInstance(), eventId, funObj.fun);
    }
  };
  CSharpEventRouterManager.prototype.BroadCastEvent2 = function (eventId, type1, param1, type2, param2) {
    (broadCastEventFun = external_global_Puerts_default().$genericMethod(external_global_CSharp_namespaceObject.EventRouter, "BroadCastEvent", type1, type2)).call(external_global_CSharp_namespaceObject.EventRouter.GetInstance(), eventId, param1, param2);
  };
  CSharpEventRouterManager.prototype.AddEventHandler3 = function (eventId, func, target, type1, type2, type3) {
    (addEventHandlerFun = external_global_Puerts_default().$genericMethod(external_global_CSharp_namespaceObject.EventRouter, "AddEventHandler", type1, type2, type3)).call(external_global_CSharp_namespaceObject.EventRouter.GetInstance(), eventId, this.BindFun(func, target, eventId, type1, type2, type3));
  };
  CSharpEventRouterManager.prototype.RemoveEventHandler3 = function (eventId, func, target, type1, type2, type3) {
    if (funObj = this.GetBindFunAndRemove(func, target, eventId, type1, type2, type3)) {
      (removeEventHandlerFun = external_global_Puerts_default().$genericMethod(external_global_CSharp_namespaceObject.EventRouter, "RemoveEventHandler", type1, type2, type3)).call(external_global_CSharp_namespaceObject.EventRouter.GetInstance(), eventId, funObj.fun);
    }
  };
  CSharpEventRouterManager.prototype.BroadCastEvent3 = function (eventId, type1, param1, type2, param2, type3, param3) {
    (broadCastEventFun = external_global_Puerts_default().$genericMethod(external_global_CSharp_namespaceObject.EventRouter, "BroadCastEvent", type1, type2, type3)).call(external_global_CSharp_namespaceObject.EventRouter.GetInstance(), eventId, param1, param2, param3);
  };
  CSharpEventRouterManager.prototype.AddEventHandler4 = function (eventId, func, target, type1, type2, type3, type4) {
    (addEventHandlerFun = external_global_Puerts_default().$genericMethod(external_global_CSharp_namespaceObject.EventRouter, "AddEventHandler", type1, type2, type3, type4)).call(external_global_CSharp_namespaceObject.EventRouter.GetInstance(), eventId, this.BindFun(func, target, eventId, type1, type2, type3, type4));
  };
  CSharpEventRouterManager.prototype.RemoveEventHandler4 = function (eventId, func, target, type1, type2, type3, type4) {
    if (funObj = this.GetBindFunAndRemove(func, target, eventId, type1, type2, type3, type4)) {
      (removeEventHandlerFun = external_global_Puerts_default().$genericMethod(external_global_CSharp_namespaceObject.EventRouter, "RemoveEventHandler", type1, type2, type3, type4)).call(external_global_CSharp_namespaceObject.EventRouter.GetInstance(), eventId, funObj.fun);
    }
  };
  CSharpEventRouterManager.prototype.BroadCastEvent4 = function (eventId, type1, param1, type2, param2, type3, param3, type4, param4) {
    (broadCastEventFun = external_global_Puerts_default().$genericMethod(external_global_CSharp_namespaceObject.EventRouter, "BroadCastEvent", type1, type2, type3, type4)).call(external_global_CSharp_namespaceObject.EventRouter.GetInstance(), eventId, param1, param2, param3, param4);
  };
  CSharpEventRouterManager.prototype.RemoveEventHandlerByTarget = function (self) {
    var _this = this;
    if (valObj = this.bindCache.get(self)) {
      valObj.forEach(function (value, _key) {
        if (value) {
          try {
            for (var value_1_1 = (value_1 = CSharpEventRouterManager_values(value)).next(); !value_1_1.done; value_1_1 = value_1.next()) {
              var funObj = value_1_1.value;
              _this.RemoveEventHandlerByFunObj(funObj);
            }
            return;
          } catch (e_2_1) {
            e_2 = { error: e_2_1 };
          } finally {
            try {
              if (value_1_1) {
                if (!value_1_1.done) {
                  if (_a = value_1.return) {
                    _a.call(value_1);
                  }
                }
              }
            } finally {
              if (e_2) {
                throw e_2.error;
              }
            }
          }
        }
      });
      valObj.clear();
      this.bindCache.delete(self);
    }
  };
  CSharpEventRouterManager.prototype.RemoveEventHandlerByFunObj = function (funObj) {
    if (funObj.type1 === undefined || (funObj.type1 === null)) {
      if (funObj.type2 === undefined || (funObj.type2 === null)) {
        if (funObj.type3 === undefined || (funObj.type3 === null)) {
          if (funObj.type4 === undefined || (funObj.type4 === null)) {
            external_global_CSharp_namespaceObject.EventRouter.GetInstance().RemoveEventHandler(funObj.eventId, funObj.fun);
            return;
          }
        }
      }
    }
    if (funObj.type1 !== undefined) {
      if (funObj.type1 === null) {
        if (funObj.type2 === undefined || (funObj.type2 === null)) {
          if (funObj.type3 === undefined || (funObj.type3 === null)) {
            if (funObj.type4 === undefined || (funObj.type4 === null)) {
              (removeEventHandlerFun = external_global_Puerts_default().$genericMethod(external_global_CSharp_namespaceObject.EventRouter, "RemoveEventHandler", funObj.type1)).call(external_global_CSharp_namespaceObject.EventRouter.GetInstance(), funObj.eventId, funObj.fun);
              return;
            }
          }
        }
      }
    }
    if (funObj.type1 !== undefined) {
      if (funObj.type1 === null) {
        if (funObj.type2 === null) {
          if (funObj.type2 !== undefined) {
            if (funObj.type3 === undefined || (funObj.type3 === null)) {
              if (funObj.type4 === undefined || (funObj.type4 === null)) {
                (removeEventHandlerFun = external_global_Puerts_default().$genericMethod(external_global_CSharp_namespaceObject.EventRouter, "RemoveEventHandler", funObj.type1, funObj.type2)).call(external_global_CSharp_namespaceObject.EventRouter.GetInstance(), funObj.eventId, funObj.fun);
                return;
              }
            }
          }
        }
      }
    }
    if (funObj.type1 !== undefined) {
      if (funObj.type1 === null) {
        if (funObj.type2 === null) {
          if (funObj.type2 !== undefined) {
            if (funObj.type3 === null) {
              if (funObj.type3 !== undefined) {
                if (funObj.type4 === undefined || (funObj.type4 === null)) {
                  (removeEventHandlerFun = external_global_Puerts_default().$genericMethod(external_global_CSharp_namespaceObject.EventRouter, "RemoveEventHandler", funObj.type1, funObj.type2, funObj.type3)).call(external_global_CSharp_namespaceObject.EventRouter.GetInstance(), funObj.eventId, funObj.fun);
                  return;
                }
              }
            }
          }
        }
      }
    }
    if (funObj.type1 !== undefined) {
      if (funObj.type1 === null) {
        if (funObj.type2 === null) {
          if (funObj.type2 !== undefined) {
            if (funObj.type3 === null) {
              if (funObj.type3 !== undefined) {
                if (funObj.type4 === null) {
                  if (funObj.type4 !== undefined) {
                    (removeEventHandlerFun = external_global_Puerts_default().$genericMethod(external_global_CSharp_namespaceObject.EventRouter, "RemoveEventHandler", funObj.type1, funObj.type2, funObj.type3, funObj.type4)).call(external_global_CSharp_namespaceObject.EventRouter.GetInstance(), funObj.eventId, funObj.fun);
                  }
                }
              }
            }
          }
        }
      }
    }
  };
  CSharpEventRouterManager.prototype.GetBindFunAndRemove = function (theFunction, self, eventId, _type1, _type2, _type3, _type4) {
    if (valObj = this.bindCache.get(self)) {
      if (funList = valObj.get(theFunction)) {
        for (var i = 0; i < funList.length; i++) {
          if ((funtypeObj = funList[i]).eventId === eventId) {
            if (funtypeObj.type1 === _type1) {
              if (funtypeObj.type2 === _type2) {
                if (funtypeObj.type3 === _type3) {
                  if (funtypeObj.type4 === _type4) {
                    funList.splice(i, 1);
                    return funtypeObj;
                  }
                }
              }
            }
          }
        }
      }
    }
    return null;
  };
  CSharpEventRouterManager.prototype.BindFun = function (theFunction, self, eventId, _type1, _type2, _type3, _type4) {
    if (!(valObj = this.bindCache.get(self))) {
      var valObj = new Map();
      this.bindCache.set(self, valObj);
      var funList = [];
      valObj.set(theFunction, funList);
    } else {
      if (funList = valObj.get(theFunction)) {
        try {
          for (var _c = (_b = CSharpEventRouterManager_values(funList)).next(); !_c.done; _c = _b.next()) {
            if ((funtypeObj = _c.value).eventId === eventId) {
              if (funtypeObj.type1 === _type1) {
                if (funtypeObj.type2 === _type2) {
                  if (funtypeObj.type3 === _type3) {
                    if (funtypeObj.type4 === _type4) {
                      return funtypeObj.fun;
                    }
                  }
                }
              }
            }
          }
        } catch (e_3_1) {
          e_3 = { error: e_3_1 };
        } finally {
          try {
            if (_c) {
              if (!_c.done) {
                if (_a = _b.return) {
                  _a.call(_b);
                }
              }
            }
          } finally {
            if (e_3) {
              throw e_3.error;
            }
          }
        }
      } else {
        funList = [];
        valObj.set(theFunction, funList);
      }
    }
    var retFun = (ret = theFunction.bind(self));
    if (M.UNITY_EDITOR) {
      if (!(functuionName = theFunction.name)) {
        retFun = function () {
          var args = [];
          for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
          }
          if (self[functuionName]) {
            (_a = self)[functuionName].apply(_a, CSharpEventRouterManager_spreadArray([], CSharpEventRouterManager_read(args), false));
            return;
          }
          ret.apply(undefined, CSharpEventRouterManager_spreadArray([], CSharpEventRouterManager_read(args), false));
        };
      }
    }
    if (funList) {
      funList.push({ fun: retFun, funcName: functuionName, eventId: eventId, type1: _type1, type2: _type2, type3: _type3, type4: _type4 });
    }
    return retFun;
  };
  return CSharpEventRouterManager;
})(BaseManager);
var Logic_extends = undefined && (undefined.__extends) || ((function () {
  var extendStatics = function (d, b) {
    return (extendStatics = Object.setPrototypeOf || ([] instanceof Array && (function (d, b) {
      d.__proto__ = b;
    }) || (function (d, b) {
      for (var p in b) {
        if (!(Object.prototype.hasOwnProperty.call(b, p))) {
          continue;
        }
        d[p] = b[p];
      }
    })))(d, b);
  };
  return function (d, b) {
    var __ = function __() {
      this.constructor = d;
    };
    if (typeof b === "function") {
      if (b !== null) {
        throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
      }
    }
    extendStatics(d, b);
    if (!(b === null)) {
      __.prototype = b.prototype;
    } else {
    }
    d.prototype = Object.create(b);
  };
})());
var CBusinessLogicBaseInternal = (function () {
  (CBusinessLogicBaseInternal = function CBusinessLogicBaseInternal() {
    this.m_instanceId = 0;
    this.m_strategy = 0;
  }).prototype.Start = function (param) {
    if (param === undefined) {
      param = undefined;
    }
    CBusinessLogicBaseInternal.s_curId = CBusinessLogicBaseInternal.s_curId + 1;
    this.m_instanceId = CBusinessLogicBaseInternal.s_curId;
    this.m_startParam = param;
    this.InternalStart();
  };
  CBusinessLogicBaseInternal.prototype.Stop = function () {
    this.InternalStop();
    this.m_startParam = undefined;
  };
  CBusinessLogicBaseInternal.prototype.GetId = function () {
    return this.m_instanceId;
  };
  CBusinessLogicBaseInternal.prototype.DoStart = function () {
  };
  CBusinessLogicBaseInternal.prototype.DoStop = function () {
  };
  CBusinessLogicBaseInternal.prototype.InternalStart = function () {
    try {
      this.DoStart();
      return;
    } catch (e) {
      N.reportErrorBugly(e);
    }
  };
  CBusinessLogicBaseInternal.prototype.InternalStop = function () {
    try {
      this.DoStop();
    } catch (e) {
      N.reportErrorBugly(e);
    }
    var puieventManager = this.GetCurentApp().GetManager(PuertsUIEventManager);
    var peventRouterManager = this.GetCurentApp().GetManager(PuertsEventRouter);
    var pGameCommandManager = this.GetCurentApp().GetManager(PuertsGameCommandRouter);
    var pCSharpEventRouterManager = this.GetCurentApp().GetManager(CSharpEventRouterManager);
    if (puieventManager) {
      puieventManager.RemoveUIEventListenerByTarget(this);
    }
    if (peventRouterManager) {
      peventRouterManager.RemoveEventListenerByTarget(this);
    }
    if (pGameCommandManager) {
      pGameCommandManager.RemoveGameCommandListenerByTarget(this);
    }
    N.TdrProto.UnRegisterMsgHandlerInternal(0, undefined, this);
  };
  CBusinessLogicBaseInternal.StaticInit = function () {
  };
  CBusinessLogicBaseInternal.s_curId = 0;
  return CBusinessLogicBaseInternal;
})();
var CBusinessLogicBase = (function (_super) {
  var CBusinessLogicBase = function CBusinessLogicBase() {
    return _super !== null && (_super.apply(this, arguments)) || (this);
  };
  Logic_extends(CBusinessLogicBase, _super);
  CBusinessLogicBase.prototype.InternalStart = function () {
    if (!(app = this.GetCurentApp())) {
      M.G_LOG_LEVEL <= 3 && (N.console.error("CBusinessLogicBase InternalStart No App "));
      return;
    }
    app.GetManager(PuertsLogicManager).AddLogic(this);
    _super.prototype.InternalStart.call(this);
  };
  CBusinessLogicBase.prototype.InternalStop = function () {
    if (!(app = this.GetCurentApp())) {
      M.G_LOG_LEVEL <= 3 && (N.console.error("CBusinessLogicBase InternalStop No App "));
      return;
    }
    _super.prototype.InternalStop.call(this);
    app.GetManager(PuertsLogicManager).RemoveLogic(this);
  };
  return CBusinessLogicBase;
})(CBusinessLogicBaseInternal);
var CPartLogicBase = (function (_super) {
  var CPartLogicBase = function CPartLogicBase() {
    return _super !== null && (_super.apply(this, arguments)) || (this);
  };
  Logic_extends(CPartLogicBase, _super);
  CPartLogicBase.prototype.SetRootTrans = function (rootTrans, isUseNestWidget) {
    if (isUseNestWidget === undefined) {
      isUseNestWidget = false;
    }
    this.m_rootTrans = rootTrans;
    try {
      this.OnRootTransBound(isUseNestWidget);
      return;
    } catch (e) {
      N.reportErrorBugly(e);
    }
  };
  CPartLogicBase.prototype.OnRootTransBound = function (isUseNestWidget) {
    if (isUseNestWidget === undefined) {
      isUseNestWidget = false;
    }
  };
  CPartLogicBase.prototype.InternalStart = function () {
    _super.prototype.InternalStart.call(this);
  };
  CPartLogicBase.prototype.InternalStop = function () {
    _super.prototype.InternalStop.call(this);
  };
  CPartLogicBase.prototype.OnAppear = function () {
    try {
      this.DoAppear();
      return;
    } catch (e) {
      N.reportErrorBugly(e);
    }
  };
  CPartLogicBase.prototype.OnHide = function () {
    try {
      this.DoHide();
      return;
    } catch (e) {
      N.reportErrorBugly(e);
    }
  };
  CPartLogicBase.prototype.DoAppear = function () {
  };
  CPartLogicBase.prototype.DoHide = function () {
  };
  return CPartLogicBase;
})(CBusinessLogicBaseInternal);
var CPartLogic = (function (_super) {
  var CPartLogic = function CPartLogic() {
    (_this = _super !== null && (_super.apply(this, arguments)) || (this)).istsViewFromComponent = false;
    return _this;
  };
  Logic_extends(CPartLogic, _super);
  CPartLogic.prototype.OnRootTransBound = function (isUseNestWidget) {
    if (isUseNestWidget === undefined) {
      isUseNestWidget = false;
    }
    if (!this.m_rootTrans || (this.m_rootTrans.IsNull())) {
      M.G_LOG_LEVEL <= 3 && (N.console.error("CPartLogic OnRootTransBound : return!" + `${this.m_rootTrans}`));
      return;
    }
    if (isUseNestWidget) {
      if (!((nestedWidget = this.m_rootTrans.GetComponent(external_global_Puerts_namespaceObject.$typeof(external_global_CSharp_namespaceObject.Assets.Scripts.UI.CUINestedWidget))) === null || (nestedWidget === undefined) ? undefined : nestedWidget.WidgetTrans) || (nestedWidget.WidgetTrans.IsNull())) {
        M.G_LOG_LEVEL <= 3 && (N.console.error("CPartLogic OnRootTransBound Use NestedWidget: NestedWidget is Null"));
        return;
      }
      if (!(component = nestedWidget.WidgetTrans.GetComponent(external_global_Puerts_namespaceObject.$typeof(external_global_CSharp_namespaceObject.Assets.Scripts.BusinessComponent.CPuertsProxyView)))) {
        M.G_LOG_LEVEL <= 3 && (N.console.error("CPartLogic OnRootTransBound Use NestedWidget: CPuertsProxyView in NestedWidget is Null"));
        return;
      }
      this.SetTsViewObj(component);
      return;
    }
    if (!(component = this.m_rootTrans.GetComponent(external_global_Puerts_namespaceObject.$typeof(external_global_CSharp_namespaceObject.Assets.Scripts.BusinessComponent.CPuertsProxyView))) || (component.IsNull())) {
      M.G_LOG_LEVEL <= 3 && (N.console.error("CPartLogic OnRootTransBound : CPuertsProxyView is Null"));
      return;
    }
    this.SetTsViewObj(component);
  };
  CPartLogic.prototype.InternalStop = function () {
    _super.prototype.InternalStop.call(this);
    if (this.m_view) {
      if (!this.istsViewFromComponent) {
        UnbindTsComponent(this.m_view, this.m_view.m_puertProxyView);
        this.m_view.m_puertProxyView = undefined;
      }
    }
    this.m_view = undefined;
  };
  CPartLogic.prototype.SetTsViewObj = function (component) {
    if ((tscomponent = component).Resources) {
      if (tscomponent.newTsViewOnBusinessInit) {
        this.m_view = this.GetCurentApp().GetTsView(tscomponent, false);
      }
    } else {
      this.m_view = undefined;
    }
    if (!this.m_view) {
      this.istsViewFromComponent = false;
      this.m_view = this.SetView(component);
    } else {
      this.istsViewFromComponent = true;
    }
    if (this.m_view) {
      BindTsComponent(this.m_view, component);
    }
  };
  return CPartLogic;
})(CPartLogicBase);
var PartLogicContainer = (function (_super) {
  var PartLogicContainer = function PartLogicContainer() {
    (_this = _super !== null && (_super.apply(this, arguments)) || (this)).m_trans2PartLogicDict = new Map();
    _this.m_inited = false;
    return _this;
  };
  Logic_extends(PartLogicContainer, _super);
  PartLogicContainer.prototype.InternalStart = function () {
    _super.prototype.InternalStart.call(this);
    this.Init();
  };
  PartLogicContainer.prototype.InternalStop = function () {
    this.Uninit();
    _super.prototype.InternalStop.call(this);
  };
  PartLogicContainer.prototype.Init = function () {
    this.m_inited = true;
  };
  PartLogicContainer.prototype.Uninit = function () {
    if (!this.m_inited) {
      return;
    }
    this.m_trans2PartLogicDict.forEach(function (value, key) {
      value.Stop();
    });
    this.m_trans2PartLogicDict.clear();
    this.m_inited = false;
  };
  PartLogicContainer.prototype.ClearPartLogic = function () {
    this.m_trans2PartLogicDict.forEach(function (value, key) {
      value.Stop();
    });
    this.m_trans2PartLogicDict.clear();
  };
  PartLogicContainer.prototype.StartPartLogic = function (T, partRootTrans, startParam) {
    if (startParam === undefined) {
      startParam = undefined;
    }
    if (!partRootTrans || (partRootTrans.IsNull())) {
      return new T();
    }
    var instanceId = partRootTrans.GetInstanceID();
    if (oldLogic = this.m_trans2PartLogicDict.get(instanceId)) {
      return new T();
    }
    if (!(partLogic = new T())) {
      return new T();
    }
    this.m_trans2PartLogicDict.set(instanceId, partLogic);
    partLogic.SetRootTrans(partRootTrans);
    partLogic.Start(startParam);
    return partLogic;
  };
  PartLogicContainer.prototype.StopPartLogic = function (partRootTrans) {
    if (!partRootTrans || (partRootTrans.IsNull())) {
      return;
    }
    var instanceId = partRootTrans.GetInstanceID();
    if (!(oldLogic = this.m_trans2PartLogicDict.get(instanceId))) {
      return;
    }
    oldLogic.Stop();
    this.m_trans2PartLogicDict.delete(instanceId);
  };
  PartLogicContainer.prototype.StopPartLogicByBusinessComponentBase = function (businessComponent) {
    if ((businessComponent === null || (businessComponent === undefined) ? undefined : businessComponent.m_transform) === undefined) {
      return;
    }
    this.StopPartLogic(businessComponent.m_transform);
  };
  PartLogicContainer.prototype.OnPartLogicHide = function () {
    this.m_trans2PartLogicDict.forEach(function (value, key) {
      value.OnHide();
    });
  };
  PartLogicContainer.prototype.OnPartLogicAppear = function () {
    this.m_trans2PartLogicDict.forEach(function (value, key) {
      value.OnAppear();
    });
  };
  PartLogicContainer.prototype.GetPartLogicByType = function (T) {
    this.m_trans2PartLogicDict.forEach(function (value, key) {
      if (value !== undefined) {
        return value;
      }
    });
  };
  return PartLogicContainer;
})(CBusinessLogicBase);
var CFormLogicBase = (function (_super) {
  var CFormLogicBase = function CFormLogicBase() {
    (_this = _super !== null && (_super.apply(this, arguments)) || (this)).m_trans2PartLogicDict = new Map();
    _this.m_inited = false;
    return _this;
  };
  Logic_extends(CFormLogicBase, _super);
  CFormLogicBase.prototype.m_useCameraRenderModez = function () {
    return true;
  };
  CFormLogicBase.prototype.m_needCache = function () {
    return true;
  };
  CFormLogicBase.prototype.m_pixelPerfect = function () {
    return false;
  };
  CFormLogicBase.prototype.m_recycleToPool = function () {
    return false;
  };
  CFormLogicBase.prototype.m_isSync = function () {
    return true;
  };
  CFormLogicBase.prototype.InternalStart = function () {
    this.Init();
    this.StartView();
  };
  CFormLogicBase.prototype.InternalStop = function () {
    this.StopView();
    this.Uninit();
  };
  CFormLogicBase.prototype.Init = function () {
    this.m_inited = true;
    try {
      this.DoStart();
    } catch (e) {
      N.reportErrorBugly(e);
    }
    if (app = AppManager.GetInstance().GetAppByAppId(0)) {
      if (uieventManager = app.GetManager(PuertsUIEventManager)) {
        uieventManager.AddUIEventListener(526801, this.OnFormOpen, this);
        uieventManager.AddUIEventListener(59, this.OnFormClose, this);
        uieventManager.AddUIEventListener(526804, this.OnFormReopen, this);
        uieventManager.AddUIEventListener(46, this.OnFormVisibleChanged, this);
        uieventManager.AddUIEventListener(526802, this.HandleBusinessViewInit, this);
        uieventManager.AddUIEventListener(526803, this.HandleBusinessViewUninit, this);
      }
    }
  };
  CFormLogicBase.prototype.Uninit = function () {
    if (!this.m_inited) {
      return;
    }
    this.m_trans2PartLogicDict.forEach(function (value, key) {
      try {
        value.Stop();
        return;
      } catch (e) {
        N.reportErrorBugly(e);
      }
    });
    this.m_trans2PartLogicDict.clear();
    this.m_formScript = undefined;
    this.DoClearViewCache();
    this.m_inited = false;
    if (this.GetCurentApp().IsIngame() === false) {
      !this.GetCurentApp().IsQTSApp();
    }
    if (app = AppManager.GetInstance().GetAppByAppId(0)) {
      if (uieventManager = app.GetManager(PuertsUIEventManager)) {
        uieventManager.RemoveUIEventListener(526801, this.OnFormOpen, this);
        uieventManager.RemoveUIEventListener(59, this.OnFormClose, this);
        uieventManager.RemoveUIEventListener(526804, this.OnFormReopen, this);
        uieventManager.RemoveUIEventListener(46, this.OnFormVisibleChanged, this);
        uieventManager.RemoveUIEventListener(526802, this.HandleBusinessViewInit, this);
        uieventManager.RemoveUIEventListener(526803, this.HandleBusinessViewUninit, this);
      }
    }
    _super.prototype.InternalStop.call(this);
  };
  CFormLogicBase.prototype.GetFormFullPath = function () {
    if (path = this.m_formPath()) {
      if (path.indexOf("UGUI/Form") != -1) {
        return path;
      }
    }
    if (path) {
      if (path.startsWith("UGC:")) {
        return path.replace("UGC:", "");
      }
    }
    return `Js/${((_b = ((_a = this.GetCurentApp()) === null || (_a === undefined) ? undefined : _a.GetAppId())) === null || (_b === undefined) ? undefined : _b.toString())}T`.concat(((_d = ((_c = this.GetCurentApp()) === null || (_c === undefined) ? undefined : _c.GetAppType())) === null || (_d === undefined) ? undefined : _d.toString())).concat(this.m_formPath());
  };
  CFormLogicBase.prototype.StartView = function () {
    if (this.m_formPath() === "") {
      this.Stop();
      return;
    }
    try {
      if (this.GetCurentApp().IsIngame()) {
        if (!(result = (uimanager = external_global_CSharp_namespaceObject.Assets.Scripts.UI.CUIManager.GetInstance()).OpenForm(this.GetFormFullPath(), this.m_recycleToPool(), this.m_useCameraRenderModez(), this.m_needCache())) || (result.IsNull())) {
          this.Stop();
        }
      } else {
      }
      return;
    } catch (e) {
      N.reportErrorBugly("CFormLogic.StartView Error", e);
    }
  };
  CFormLogicBase.prototype.StopView = function () {
    if (this.m_formScript) {
      if (this.m_formScript.IsNull() === false) {
        if (this.GetCurentApp().IsIngame()) {
          external_global_CSharp_namespaceObject.Assets.Scripts.UI.CUIManager.GetInstance().CloseForm(this.GetFormFullPath());
        } else {
          external_global_CSharp_namespaceObject.Assets.Scripts.UI.CUIManager.GetInstance().CloseAndDestroyForm(this.GetFormFullPath());
        }
      }
    }
    this.DoClearViewCache();
  };
  CFormLogicBase.prototype.DoCacheView = function () {
  };
  CFormLogicBase.prototype.DoClearViewCache = function () {
  };
  CFormLogicBase.prototype.OnBusinessComponentInit = function (businessView) {
  };
  CFormLogicBase.prototype.OnBusinessComponentUninit = function (businessView) {
  };
  CFormLogicBase.prototype.OnFormOpen = function (uiEvent) {
    if (!(form = uiEvent.m_srcFormScript) || (form.IsNull())) {
      return;
    }
    if (form.m_formPath !== this.GetFormFullPath()) {
      return;
    }
    this.m_formScript = form;
    this.DoCacheView();
    this.m_formScript.SetPixelPerfect(this.m_pixelPerfect());
    if (app = this.GetCurentApp()) {
      app.GetManager(PuertsLogicManager).AddLogic(this);
    } else {
    }
    if (app0 = AppManager.GetInstance().GetAppByAppId(0)) {
      (_a = app0.GetManager(PuertsUIEventManager)) === null || (_a === undefined) ? undefined : _a.RemoveUIEventListener(526801, this.OnFormOpen, this);
    }
    try {
      this.OnAllBusinessViewsInit();
      this.OnEnter();
      return;
    } catch (e) {
      N.reportErrorBugly(e);
    }
  };
  CFormLogicBase.prototype.OnFormClose = function (uiEvent) {
    if ((form = uiEvent.m_srcFormScript).IsNull()) {
      return;
    }
    if (this.m_formScript !== form) {
      return;
    }
    try {
      this.OnLeave();
    } catch (e) {
      N.reportErrorBugly(e);
    }
    this.Uninit();
  };
  CFormLogicBase.prototype.OnFormReopen = function (uiEvent) {
    var form = uiEvent.m_srcFormScript;
    if (this.m_formScript) {
      if (form !== this.m_formScript) {
        return;
      }
    }
    if (this.m_formScript) {
      if (form === this.m_formScript) {
        this.OnFormClose(uiEvent);
        return;
      }
    }
    this.OnFormOpen(uiEvent);
  };
  CFormLogicBase.prototype.OnFormVisibleChanged = function (uiEvent) {
    if (!(form = uiEvent.m_srcFormScript) || (form.IsNull())) {
      return;
    }
    if (this.m_formScript !== form) {
      return;
    }
    try {
      if (form.IsHided()) {
        this.OnPartLogicHide();
        this.OnOverride();
      } else {
        this.OnResume();
        this.OnPartLogicAppear();
      }
      return;
    } catch (e) {
      N.reportErrorBugly(e);
    }
  };
  CFormLogicBase.prototype.HandleBusinessViewInit = function (uiEvent) {
    if (!this.m_formScript) {
      return;
    }
    if (!(puertsViewProxy = uiEvent.m_customizedParams) || (puertsViewProxy.IsNull())) {
      M.G_LOG_LEVEL <= 3 && (N.console.error("HandleBusinessViewInit no CPuertsProxyView"));
      return;
    }
    try {
      this.OnBusinessComponentInit(puertsViewProxy);
      return;
    } catch (e) {
      N.reportErrorBugly(e);
    }
  };
  CFormLogicBase.prototype.HandleBusinessViewUninit = function (uiEvent) {
    if (!(puertsViewProxy = uiEvent.m_customizedParams) || (puertsViewProxy.IsNull())) {
      M.G_LOG_LEVEL <= 3 && (N.console.error("HandleBusinessViewUninit no CPuertsProxyView"));
      return;
    }
    try {
      this.OnBusinessComponentUninit(puertsViewProxy);
    } catch (e) {
      N.reportErrorBugly(e);
    }
    this.StopPartLogic(puertsViewProxy.transform);
  };
  CFormLogicBase.prototype.OnAllBusinessViewsInit = function () {
    if (!this.m_formScript || (this.m_formScript.IsNull())) {
      return;
    }
    var components = this.m_formScript.GetComponentsInChildren(external_global_Puerts_namespaceObject.$typeof(external_global_CSharp_namespaceObject.Assets.Scripts.BusinessComponent.CPuertsProxyView));
    for (var i = 0; i < components.Length; i++) {
      try {
        this.OnBusinessComponentInit(components.get_Item(i));
      } catch (e) {
        N.reportErrorBugly(e);
      }
    }
  };
  CFormLogicBase.prototype.StartPartLogic = function (T, partRootTrans, startParam, isUseNestWidget) {
    if (startParam === undefined) {
      startParam = undefined;
    }
    if (isUseNestWidget === undefined) {
      isUseNestWidget = false;
    }
    if (!partRootTrans || (partRootTrans.IsNull())) {
      return new T();
    }
    var instanceId = partRootTrans.GetInstanceID();
    if (oldLogic = this.m_trans2PartLogicDict.get(instanceId)) {
      return new T();
    }
    if (!(partLogic = new T())) {
      return new T();
    }
    this.m_trans2PartLogicDict.set(instanceId, partLogic);
    partLogic.SetRootTrans(partRootTrans, isUseNestWidget);
    partLogic.Start(startParam);
    return partLogic;
  };
  CFormLogicBase.prototype.StopPartLogic = function (partRootTrans) {
    if (!partRootTrans || (partRootTrans.IsNull())) {
      return;
    }
    var instanceId = partRootTrans.GetInstanceID();
    if (!(oldLogic = this.m_trans2PartLogicDict.get(instanceId))) {
      return;
    }
    oldLogic.Stop();
    this.m_trans2PartLogicDict.delete(instanceId);
  };
  CFormLogicBase.prototype.StopPartLogicByBusinessComponentBase = function (businessComponent) {
    if ((businessComponent === null || (businessComponent === undefined) ? undefined : businessComponent.m_transform) === undefined) {
      return;
    }
    this.StopPartLogic(businessComponent.m_transform);
  };
  CFormLogicBase.prototype.OnOverride = function () {
  };
  CFormLogicBase.prototype.OnResume = function () {
  };
  CFormLogicBase.prototype.OnPartLogicHide = function () {
    this.m_trans2PartLogicDict.forEach(function (value, key) {
      value.OnHide();
    });
  };
  CFormLogicBase.prototype.OnPartLogicAppear = function () {
    this.m_trans2PartLogicDict.forEach(function (value, key) {
      value.OnAppear();
    });
  };
  CFormLogicBase.prototype.GetPartLogicByType = function (T) {
    this.m_trans2PartLogicDict.forEach(function (value, key) {
      if (value !== undefined) {
        return value;
      }
    });
  };
  return CFormLogicBase;
})(CBusinessLogicBase);
var CFormLogic = (function (_super) {
  var CFormLogic = function CFormLogic() {
    (_this = _super !== null && (_super.apply(this, arguments)) || (this)).istsViewFromComponent = false;
    return _this;
  };
  Logic_extends(CFormLogic, _super);
  CFormLogic.prototype.DoCacheView = function () {
    if (!this.m_formScript || (this.m_formScript.IsNull())) {
      this.m_view = undefined;
      return;
    }
    if (!(component = this.m_formScript.GetComponent(external_global_Puerts_namespaceObject.$typeof(external_global_CSharp_namespaceObject.Assets.Scripts.BusinessComponent.CPuertsProxyView))) || (component.IsNull())) {
      M.G_LOG_LEVEL <= 3 && (N.console.error("OnFormOpen", "cannot find root CPuertsProxyView on form: {1}", this.m_formPath()));
      return;
    }
    this.SetTsViewObj(component);
  };
  CFormLogic.prototype.DoClearViewCache = function () {
    if (this.m_view) {
      if (!this.istsViewFromComponent) {
        try {
          this.m_view.DoBusinessClose();
        } catch (e) {
          N.reportErrorBugly(e);
        }
        UnbindTsComponent(this.m_view, this.m_view.m_puertProxyView);
        this.m_view.m_puertProxyView = undefined;
      }
    }
    this.m_view = undefined;
  };
  CFormLogic.prototype.SetTsViewObj = function (component) {
    if ((tscomponent = component).Resources) {
      if (tscomponent.newTsViewOnBusinessInit) {
        this.m_view = this.GetCurentApp().GetTsView(tscomponent, false);
      }
    } else {
      this.m_view = undefined;
    }
    if (!this.m_view) {
      this.m_view = this.SetView(component);
      this.istsViewFromComponent = false;
      if (this.m_view) {
        BindTsComponent(this.m_view, component);
        try {
          this.m_view.DoBusinessOpen();
          return;
        } catch (e) {
          N.reportErrorBugly(e);
        }
        BindTsComponent(this.m_view, component);
        this.istsViewFromComponent = true;
      }
    }
    BindTsComponent(this.m_view, component);
    this.istsViewFromComponent = true;
  };
  return CFormLogic;
})(CFormLogicBase);
var View_extends = undefined && (undefined.__extends) || ((function () {
  var extendStatics = function (d, b) {
    return (extendStatics = Object.setPrototypeOf || ([] instanceof Array && (function (d, b) {
      d.__proto__ = b;
    }) || (function (d, b) {
      for (var p in b) {
        if (!(Object.prototype.hasOwnProperty.call(b, p))) {
          continue;
        }
        d[p] = b[p];
      }
    })))(d, b);
  };
  return function (d, b) {
    var __ = function __() {
      this.constructor = d;
    };
    if (typeof b === "function") {
      if (b !== null) {
        throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
      }
    }
    extendStatics(d, b);
    if (!(b === null)) {
      __.prototype = b.prototype;
    } else {
    }
    d.prototype = Object.create(b);
  };
})());
var CBusinessViewControllerBase = (function () {
  (CBusinessViewControllerBase = function CBusinessViewControllerBase(puertProxyView) {
    this.m_puertProxyView = puertProxyView;
    this.m_transform = this.m_puertProxyView.transform;
  }).prototype.DoBusinessOpen = function () {
  };
  CBusinessViewControllerBase.prototype.DoBusinessClose = function () {
  };
  CBusinessViewControllerBase.prototype.DoBusinessAppear = function () {
  };
  CBusinessViewControllerBase.prototype.DoBusinessHide = function () {
  };
  CBusinessViewControllerBase.prototype.DoBusinessInit = function () {
  };
  CBusinessViewControllerBase.prototype.DoBusinessUninit = function () {
  };
  CBusinessViewControllerBase.prototype.GetUIEvent = function () {
    return this.m_puertProxyView.GetUIEvent();
  };
  CBusinessViewControllerBase.prototype.Trigger = function (triggerType, event) {
    if (event === undefined) {
      event = undefined;
    }
    this.m_puertProxyView.Trigger(triggerType, event || (this.GetUIEvent()));
  };
  CBusinessViewControllerBase.prototype.RegisterMethodUnique = function (triggerType, method) {
    this.m_puertProxyView.RegisterMethodUnique(triggerType, method);
  };
  CBusinessViewControllerBase.prototype.RegisterMethod = function (triggerType, method) {
    this.m_puertProxyView.RegisterMethod(triggerType, method);
  };
  CBusinessViewControllerBase.prototype.UnregisterMethod = function (triggerType, method) {
    this.m_puertProxyView.UnregisterMethod(triggerType, method);
  };
  CBusinessViewControllerBase.prototype.RegisterGlobalEvent = function (triggerType, eventId, eventParams) {
    if (eventParams === undefined) {
      eventParams = undefined;
    }
    if (eventParams) {
      this.m_puertProxyView.RegisterGlobalEvent(triggerType, eventId, eventParams);
      return;
    }
    this.m_puertProxyView.RegisterGlobalEvent(triggerType, eventId);
  };
  CBusinessViewControllerBase.prototype.UnregisterGlobalEvent = function (triggerType, eventId) {
    this.m_puertProxyView.UnregisterGlobalEvent(triggerType, eventId);
  };
  return CBusinessViewControllerBase;
})();
var CBusinessViewController = (function (_super) {
  var CBusinessViewController = function CBusinessViewController() {
    return _super !== null && (_super.apply(this, arguments)) || (this);
  };
  View_extends(CBusinessViewController, _super);
  CBusinessViewController.prototype.DoBindTsComponent = function () {
    BindTsComponent(this, this.m_puertProxyView);
  };
  CBusinessViewController.prototype.InternalSetData = function (data) {
    var oldData = this.m_data;
    if (data) {
      this.m_data = data;
    }
    this.OnDataSet(oldData, data);
  };
  CBusinessViewController.prototype.DoBusinessClose = function () {
    this.InternalSetData(undefined);
  };
  CBusinessViewController.prototype.OnDataSet = function (oldData, newData) {
  };
  CBusinessViewController.prototype.SetData = function (data) {
    this.InternalSetData(data);
    try {
      this.RefreshUI();
      return;
    } catch (error) {
      stack = (error instanceof Error ? error.stack : "");
      msg = `CBusinessViewController  Set Data Error : ${error}\n`.concat(stack);
      N.reportErrorBugly(msg);
      return;
    }
  };
  return CBusinessViewController;
})(CBusinessViewControllerBase);
var CUITsViewManager_extends = undefined && (undefined.__extends) || ((function () {
  var extendStatics = function (d, b) {
    return (extendStatics = Object.setPrototypeOf || ([] instanceof Array && (function (d, b) {
      d.__proto__ = b;
    }) || (function (d, b) {
      for (var p in b) {
        if (!(Object.prototype.hasOwnProperty.call(b, p))) {
          continue;
        }
        d[p] = b[p];
      }
    })))(d, b);
  };
  return function (d, b) {
    var __ = function __() {
      this.constructor = d;
    };
    if (typeof b === "function") {
      if (b !== null) {
        throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
      }
    }
    extendStatics(d, b);
    if (!(b === null)) {
      __.prototype = b.prototype;
    } else {
    }
    d.prototype = Object.create(b);
  };
})());
var CUITsViewManager_values = undefined && (undefined.__values) || (function (o) {
  var m = (s = (typeof Symbol === "function") && (Symbol.iterator)) && (o[s]);
  var i = 0;
  if (m) {
    return m.call(o);
  }
  if (o) {
    if (typeof o.length === "number") {
      return { next: function () {
        if (o) {
          if (i >= o.length) {
            o = undefined;
          }
        }
        return { value: o && (o[i]), done: !o };
      } };
    }
  }
  throw new TypeError((s ? "Object is not iterable." : "Symbol.iterator is not defined."));
});
var CUITsViewManager = (function (_super) {
  var CUITsViewManager = function CUITsViewManager() {
    (_this = _super !== null && (_super.apply(this, arguments)) || (this)).viewDict = new Map();
    return _this;
  };
  CUITsViewManager_extends(CUITsViewManager, _super);
  CUITsViewManager.prototype.DoInit = function () {
    if (this.m_parentApp) {
      if (this.m_parentApp.GetAppId() === 0) {
        external_global_CSharp_namespaceObject.Assets.Scripts.BusinessComponent.CUITsComponent.CallTsViewFun = this.CallTsViewFun.bind(this);
        external_global_CSharp_namespaceObject.Assets.Scripts.BusinessComponent.CUITsComponent.DeleteTsViewFun = this.DeleteTsViewFun.bind(this);
        external_global_CSharp_namespaceObject.Assets.Scripts.BusinessComponent.CUITsComponent.CreateTsViewFun = this.CreateTsViewFun.bind(this);
      }
    }
  };
  CUITsViewManager.prototype.DoUnInit = function () {
    if (this.m_parentApp) {
      if (this.m_parentApp.GetAppId() === 0) {
        external_global_CSharp_namespaceObject.Assets.Scripts.BusinessComponent.CUITsComponent.CallTsViewFun = null;
        external_global_CSharp_namespaceObject.Assets.Scripts.BusinessComponent.CUITsComponent.DeleteTsViewFun = null;
        external_global_CSharp_namespaceObject.Assets.Scripts.BusinessComponent.CUITsComponent.CreateTsViewFun = null;
        if (this.viewDict) {
          try {
            for (var _c = (_b = CUITsViewManager_values(this.viewDict.values())).next(); !_c.done; _c = _b.next()) {
              var tsView = _c.value;
              try {
                if (tsView === null) {
                  continue;
                }
                if (tsView === undefined ? undefined : tsView.m_puertProxyView) {
                  UnbindTsComponent(tsView, tsView.m_puertProxyView);
                  tsView.m_puertProxyView = undefined;
                }
              } catch (error) {
                N.reportErrorBugly(error);
              }
            }
          } catch (e_1_1) {
            e_1 = { error: e_1_1 };
          } finally {
            try {
              if (_c) {
                if (!_c.done) {
                  if (_a = _b.return) {
                    _a.call(_b);
                  }
                }
              }
            } finally {
              if (e_1) {
                throw e_1.error;
              }
            }
          }
          this.viewDict.clear();
        }
      }
    }
  };
  CUITsViewManager.prototype.GetTsView = function (com, tryToCreate) {
    if (tryToCreate === undefined) {
      tryToCreate = true;
    }
    if (com) {
      var viewIntanceID = com.GetInstanceID();
      if (this.viewDict.has(viewIntanceID)) {
        return this.viewDict.get(viewIntanceID);
      }
      if (tryToCreate) {
        return this.CreateTsView(viewIntanceID, com);
      }
    }
  };
  CUITsViewManager.prototype.SetTsView = function (com, tsView) {
    if (com) {
      if (tsView) {
        var viewIntanceID = com.GetInstanceID();
        if (this.viewDict.has(viewIntanceID)) {
          N.console.error("CUITsComponent SetTsView时 View不为空");
        }
        this.viewDict.set(viewIntanceID, tsView);
        return;
      }
    }
    N.console.error(`CUITsComponent SetTsView com:${com} tsView:`.concat(tsView));
  };
  CUITsViewManager.prototype.SetTsViewData = function (com, data, tryToCreate) {
    if (tryToCreate === undefined) {
      tryToCreate = true;
    }
    if (data === null) {
      return;
    }
    if (tsView = this.GetTsView(com, tryToCreate)) {
      if (tsView.SetData) {
        tsView.SetData(data);
      }
    }
  };
  CUITsViewManager.prototype.CallTsViewFun = function (viewIntanceID, functionName) {
    if (tsView = this.viewDict.get(viewIntanceID)) {
      if (tsView[functionName]) {
        tsView[functionName]();
      }
    }
  };
  CUITsViewManager.prototype.DeleteTsViewFun = function (viewIntanceID) {
    if (this.viewDict.has(viewIntanceID)) {
      if ((tsView = this.viewDict.get(viewIntanceID)) === null || (tsView === undefined) ? undefined : tsView.m_puertProxyView) {
        UnbindTsComponent(tsView, tsView.m_puertProxyView);
        tsView.m_puertProxyView = undefined;
      }
      this.viewDict.delete(viewIntanceID);
    }
  };
  CUITsViewManager.prototype.CreateTsViewFun = function (com) {
    this.GetTsView(com);
  };
  CUITsViewManager.prototype.CreateTsView = function (viewIntanceID, com) {
    if (com.tsViewPath) {
      if (isExist = external_global_CSharp_default().Assets.Scripts.GameSystem.PuertsIngameJsLoader.IsJSResourceExist(`${com.tsViewPath}`)) {
        var className = (com.tsViewClass ? com.tsViewClass : "default");
        if (ViewType = (viewFile = N.importSync(`InGamePath:JS/${com.tsViewPath}`))[className]) {
          var view = new ViewType(com);
          BindTsComponent(view, com);
          this.viewDict.set(viewIntanceID, view);
          return view;
        }
        N.console.warn(`CUITsViewManager CreateTsView tsViewPath:${com.tsViewPath} tsViewClass:`.concat(com.tsViewClass, " is not found"));
      } else {
        N.console.warn(`CUITsViewManager CreateTsView ${com.tsViewPath} is not exist`);
        N.console.warn(`CUITsViewManager CreateTsView ${com.tsViewPath} is empty`);
      }
    } else {
      N.console.warn(`CUITsViewManager CreateTsView ${com.tsViewPath} is empty`);
    }
  };
  return CUITsViewManager;
})(BaseManager);
var PuertsResourceManager_extends = undefined && (undefined.__extends) || ((function () {
  var extendStatics = function (d, b) {
    return (extendStatics = Object.setPrototypeOf || ([] instanceof Array && (function (d, b) {
      d.__proto__ = b;
    }) || (function (d, b) {
      for (var p in b) {
        if (!(Object.prototype.hasOwnProperty.call(b, p))) {
          continue;
        }
        d[p] = b[p];
      }
    })))(d, b);
  };
  return function (d, b) {
    var __ = function __() {
      this.constructor = d;
    };
    if (typeof b === "function") {
      if (b !== null) {
        throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
      }
    }
    extendStatics(d, b);
    if (!(b === null)) {
      __.prototype = b.prototype;
    } else {
    }
    d.prototype = Object.create(b);
  };
})());
var PuertsResourceManager = (function (_super) {
  var PuertsResourceManager = function PuertsResourceManager() {
    return _super !== null && (_super.apply(this, arguments)) || (this);
  };
  PuertsResourceManager_extends(PuertsResourceManager, _super);
  PuertsResourceManager.prototype.DoInit = function () {
  };
  PuertsResourceManager.prototype.DoUnInit = function () {
  };
  return PuertsResourceManager;
})(BaseManager);
var BaseApp = (function () {
  (BaseApp = function BaseApp() {
    this.m_managerMap = new Map();
    this.m_appId = 0;
    this.appType = external_global_CSharp_namespaceObject.AppType.Pandora;
  }).prototype.IsIngame = function () {
    return false;
  };
  BaseApp.prototype.GetAppId = function () {
    return this.m_appId;
  };
  BaseApp.prototype.IsQTSApp = function () {
    return false;
  };
  BaseApp.prototype.GetAppType = function () {
    return this.appType;
  };
  BaseApp.prototype.Init = function () {
    this.RegistManager(PuertsResourceManager);
  };
  BaseApp.prototype.GetManager = function (T) {
    return this.m_managerMap.get(T);
  };
  BaseApp.prototype.RegistManager = function (T) {
    if (manager = this.m_managerMap.get(T)) {
      return manager;
    }
    if (typeof (manager = new T()).SetApp === "function") {
      manager.SetApp(this);
    }
    manager.Init();
    this.m_managerMap.set(T, manager);
    return manager;
  };
  BaseApp.prototype.UnInit = function () {
    this.m_managerMap.forEach(function (value, _key) {
      try {
        value.UnInit();
        return;
      } catch (e) {
        N.reportErrorBugly(e);
      }
    });
    this.m_managerMap.clear();
  };
  BaseApp.prototype.GameCommandDispatch = function (id, command) {
    if (commandManager = this.GetManager(PuertsGameCommandRouter)) {
      commandManager.DispatchGameCommand(id, command);
    }
  };
  BaseApp.prototype.AddEventHandler = function (eventId, func, target) {
    if (cSharpEventRouterManager = this.GetManager(CSharpEventRouterManager)) {
      cSharpEventRouterManager.AddEventHandler(eventId, func, target);
    }
  };
  BaseApp.prototype.RemoveEventHandler = function (eventId, func, target) {
    if (cSharpEventRouterManager = this.GetManager(CSharpEventRouterManager)) {
      cSharpEventRouterManager.RemoveEventHandler(eventId, func, target);
    }
  };
  BaseApp.prototype.BroadCastEvent = function (eventId) {
    if (cSharpEventRouterManager = this.GetManager(CSharpEventRouterManager)) {
      cSharpEventRouterManager.BroadCastEvent(eventId);
    }
  };
  BaseApp.prototype.AddEventHandler1 = function (eventId, func, target, type) {
    if (cSharpEventRouterManager = this.GetManager(CSharpEventRouterManager)) {
      cSharpEventRouterManager.AddEventHandler1(eventId, func, target, type);
    }
  };
  BaseApp.prototype.RemoveEventHandler1 = function (eventId, func, target, type) {
    if (cSharpEventRouterManager = this.GetManager(CSharpEventRouterManager)) {
      cSharpEventRouterManager.RemoveEventHandler1(eventId, func, target, type);
    }
  };
  BaseApp.prototype.BroadCastEvent1 = function (eventId, type, param) {
    if (cSharpEventRouterManager = this.GetManager(CSharpEventRouterManager)) {
      cSharpEventRouterManager.BroadCastEvent1(eventId, type, param);
    }
  };
  BaseApp.prototype.AddEventHandler2 = function (eventId, func, target, type1, type2) {
    if (cSharpEventRouterManager = this.GetManager(CSharpEventRouterManager)) {
      cSharpEventRouterManager.AddEventHandler2(eventId, func, target, type1, type2);
    }
  };
  BaseApp.prototype.RemoveEventHandler2 = function (eventId, func, target, type1, type2) {
    if (cSharpEventRouterManager = this.GetManager(CSharpEventRouterManager)) {
      cSharpEventRouterManager.RemoveEventHandler2(eventId, func, target, type1, type2);
    }
  };
  BaseApp.prototype.BroadCastEvent2 = function (eventId, type1, param1, type2, param2) {
    if (cSharpEventRouterManager = this.GetManager(CSharpEventRouterManager)) {
      cSharpEventRouterManager.BroadCastEvent2(eventId, type1, param1, type2, param2);
    }
  };
  BaseApp.prototype.AddEventHandler3 = function (eventId, func, target, type1, type2, type3) {
    if (cSharpEventRouterManager = this.GetManager(CSharpEventRouterManager)) {
      cSharpEventRouterManager.AddEventHandler3(eventId, func, target, type1, type2, type3);
    }
  };
  BaseApp.prototype.RemoveEventHandler3 = function (eventId, func, target, type1, type2, type3) {
    if (cSharpEventRouterManager = this.GetManager(CSharpEventRouterManager)) {
      cSharpEventRouterManager.RemoveEventHandler3(eventId, func, target, type1, type2, type3);
    }
  };
  BaseApp.prototype.BroadCastEvent3 = function (eventId, type1, param1, type2, param2, type3, param3) {
    if (cSharpEventRouterManager = this.GetManager(CSharpEventRouterManager)) {
      cSharpEventRouterManager.BroadCastEvent3(eventId, type1, param1, type2, param2, type3, param3);
    }
  };
  BaseApp.prototype.AddEventHandler4 = function (eventId, func, target, type1, type2, type3, type4) {
    if (cSharpEventRouterManager = this.GetManager(CSharpEventRouterManager)) {
      cSharpEventRouterManager.AddEventHandler4(eventId, func, target, type1, type2, type3, type4);
    }
  };
  BaseApp.prototype.RemoveEventHandler4 = function (eventId, func, target, type1, type2, type3, type4) {
    if (cSharpEventRouterManager = this.GetManager(CSharpEventRouterManager)) {
      cSharpEventRouterManager.RemoveEventHandler4(eventId, func, target, type1, type2, type3, type4);
    }
  };
  BaseApp.prototype.BroadCastEvent4 = function (eventId, type1, param1, type2, param2, type3, param3, type4, param4) {
    if (cSharpEventRouterManager = this.GetManager(CSharpEventRouterManager)) {
      cSharpEventRouterManager.BroadCastEvent4(eventId, type1, param1, type2, param2, type3, param3, type4, param4);
    }
  };
  BaseApp.prototype.GetTsView = function (com, tryToCreate) {
    if (tryToCreate === undefined) {
      tryToCreate = true;
    }
    if (app = AppManager.GetInstance().GetAppByAppId(0)) {
      if (tsViewrManager = app.GetManager(CUITsViewManager)) {
        return tsViewrManager.GetTsView(com, tryToCreate);
      }
    }
  };
  BaseApp.prototype.SetTsView = function (com, tsView) {
    if (app = AppManager.GetInstance().GetAppByAppId(0)) {
      if (tsViewrManager = app.GetManager(CUITsViewManager)) {
        tsViewrManager.SetTsView(com, tsView);
      }
    }
  };
  BaseApp.prototype.SetTsViewData = function (com, data) {
    if (app = AppManager.GetInstance().GetAppByAppId(0)) {
      if (tsViewrManager = this.GetManager(CUITsViewManager)) {
        tsViewrManager.SetTsViewData(com, data);
      }
    }
  };
  return BaseApp;
})();
var PuertsTimerManager_extends = undefined && (undefined.__extends) || ((function () {
  var extendStatics = function (d, b) {
    return (extendStatics = Object.setPrototypeOf || ([] instanceof Array && (function (d, b) {
      d.__proto__ = b;
    }) || (function (d, b) {
      for (var p in b) {
        if (!(Object.prototype.hasOwnProperty.call(b, p))) {
          continue;
        }
        d[p] = b[p];
      }
    })))(d, b);
  };
  return function (d, b) {
    var __ = function __() {
      this.constructor = d;
    };
    if (typeof b === "function") {
      if (b !== null) {
        throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
      }
    }
    extendStatics(d, b);
    if (!(b === null)) {
      __.prototype = b.prototype;
    } else {
    }
    d.prototype = Object.create(b);
  };
})());
var PuertsTimerManager = (function (_super) {
  var PuertsTimerManager = function PuertsTimerManager() {
    return _super !== null && (_super.apply(this, arguments)) || (this);
  };
  PuertsTimerManager_extends(PuertsTimerManager, _super);
  PuertsTimerManager.prototype.DoInit = function () {
  };
  PuertsTimerManager.prototype.DoUnInit = function () {
    this.RemoveAllTimer();
  };
  PuertsTimerManager.prototype.AddTimer = function (time, loop, action) {
    if (timerManager = external_global_CSharp_namespaceObject.CPuertsProxyInterface.GetSystem(external_global_Puerts_namespaceObject.$typeof(external_global_CSharp_namespaceObject.Assets.Scripts.GameSystem.CPuertsProxyTimerManager))) {
      return timerManager.AddTimer(time, loop, action);
    }
    return -1;
  };
  PuertsTimerManager.prototype.RemoveTimer = function (sequence) {
    if (timerManager = external_global_CSharp_namespaceObject.CPuertsProxyInterface.GetSystem(external_global_Puerts_namespaceObject.$typeof(external_global_CSharp_namespaceObject.Assets.Scripts.GameSystem.CPuertsProxyTimerManager))) {
      timerManager.RemoveTimer(sequence);
    }
  };
  PuertsTimerManager.prototype.ResetTimer = function (sequence) {
    if (timerManager = external_global_CSharp_namespaceObject.CPuertsProxyInterface.GetSystem(external_global_Puerts_namespaceObject.$typeof(external_global_CSharp_namespaceObject.Assets.Scripts.GameSystem.CPuertsProxyTimerManager))) {
      timerManager.ResetTimer(sequence);
    }
  };
  PuertsTimerManager.prototype.RemoveAllTimer = function () {
    if (timerManager = external_global_CSharp_namespaceObject.CPuertsProxyInterface.GetSystem(external_global_Puerts_namespaceObject.$typeof(external_global_CSharp_namespaceObject.Assets.Scripts.GameSystem.CPuertsProxyTimerManager))) {
      timerManager.RemoveAllTimer();
    }
  };
  return PuertsTimerManager;
})(BaseManager);
var __webpack_exports__AppManager = __webpack_exports__.cb;
var __webpack_exports__BaseApp = __webpack_exports__.wM;
var __webpack_exports__BaseManager = __webpack_exports__.qL;
var __webpack_exports__BindTsComponent = __webpack_exports__.yW;
var __webpack_exports__CBusinessLogicBase = __webpack_exports__.Sp;
var __webpack_exports__CBusinessViewController = __webpack_exports__.Lg;
var __webpack_exports__CBusinessViewControllerBase = __webpack_exports__.kz;
var __webpack_exports__CFormLogic = __webpack_exports__.t2;
var __webpack_exports__CFormLogicBase = __webpack_exports__.KQ;
var __webpack_exports__CPartLogic = __webpack_exports__.yZ;
var __webpack_exports__CPartLogicBase = __webpack_exports__.SL;
var __webpack_exports__CSharpEventRouterManager = __webpack_exports__.px;
var __webpack_exports__CUITsViewManager = __webpack_exports__.I_;
var __webpack_exports__EventHandler = __webpack_exports__.bi;
var __webpack_exports__PartLogicContainer = __webpack_exports__.z8;
var __webpack_exports__PuertsEventRouter = __webpack_exports__.a1;
var __webpack_exports__PuertsGameCommandRouter = __webpack_exports__.RE;
var __webpack_exports__PuertsLogicManager = __webpack_exports__.eV;
var __webpack_exports__PuertsResourceManager = __webpack_exports__.vN;
var __webpack_exports__PuertsSystemManager = __webpack_exports__.pI;
var __webpack_exports__PuertsTimerManager = __webpack_exports__.OK;
var __webpack_exports__PuertsUIEventManager = __webpack_exports__.Xx;
var __webpack_exports__UnbindTsComponent = __webpack_exports__.Dm;
export { __webpack_exports__AppManager as AppManager };
export { __webpack_exports__BaseApp as BaseApp };
export { __webpack_exports__BaseManager as BaseManager };
export { __webpack_exports__BindTsComponent as BindTsComponent };
export { __webpack_exports__CBusinessLogicBase as CBusinessLogicBase };
export { __webpack_exports__CBusinessViewController as CBusinessViewController };
export { __webpack_exports__CBusinessViewControllerBase as CBusinessViewControllerBase };
export { __webpack_exports__CFormLogic as CFormLogic };
export { __webpack_exports__CFormLogicBase as CFormLogicBase };
export { __webpack_exports__CPartLogic as CPartLogic };
export { __webpack_exports__CPartLogicBase as CPartLogicBase };
export { __webpack_exports__CSharpEventRouterManager as CSharpEventRouterManager };
export { __webpack_exports__CUITsViewManager as CUITsViewManager };
export { __webpack_exports__EventHandler as EventHandler };
export { __webpack_exports__PartLogicContainer as PartLogicContainer };
export { __webpack_exports__PuertsEventRouter as PuertsEventRouter };
export { __webpack_exports__PuertsGameCommandRouter as PuertsGameCommandRouter };
export { __webpack_exports__PuertsLogicManager as PuertsLogicManager };
export { __webpack_exports__PuertsResourceManager as PuertsResourceManager };
export { __webpack_exports__PuertsSystemManager as PuertsSystemManager };
export { __webpack_exports__PuertsTimerManager as PuertsTimerManager };
export { __webpack_exports__PuertsUIEventManager as PuertsUIEventManager };
export { __webpack_exports__UnbindTsComponent as UnbindTsComponent };

