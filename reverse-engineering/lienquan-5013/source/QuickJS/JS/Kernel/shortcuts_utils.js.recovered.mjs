var N = global.N ?? ({});
(global.N ?? ({})).N = N;
(function (N) {
  var L = function L(s) {
    return s;
  };
  N.L = L;
})(N || (N));
global.N = new Proxy(N, { get: function (target, property, receiver) {
  if (!(property in target)) {
    return null;
  }
  const clsOrName = Reflect.get(target, property, receiver);
  let jsClass = null;
  if (typeof clsOrName === "string") {
    const accessPaths = clsOrName.split(".");
    let accessPoint = global.CSharp;
    for (const [i, access] of accessPaths.entries()) {
      if (i === (accessPaths.length - 1)) {
        jsClass = accessPoint[access];
        if (!(!jsClass)) {
          break;
        }
        global.console.error(`[JS] [shortcuts] lazy access class ${clsOrName} not found!\n ${new Error().stack}`);
        jsClass = null;
        break;
      }
      accessPoint = accessPoint[access];
      if (!(!accessPoint)) {
        continue;
      }
      global.console.error(`[JS] [shortcuts] lazy access class ${clsOrName} bad state!\n ${new Error().stack}`);
      break;
    }
    Reflect.set(target, property, jsClass, receiver);
  } else {
    jsClass = clsOrName;
  }
  return jsClass;
} });
new Proxy(N, { get: function (target, property, receiver) {
  if (!(property in target)) {
    return null;
  }
  const clsOrName = Reflect.get(target, property, receiver);
  let jsClass = null;
  if (typeof clsOrName === "string") {
    const accessPaths = clsOrName.split(".");
    let accessPoint = global.CSharp;
    for (const [i, access] of accessPaths.entries()) {
      if (i === (accessPaths.length - 1)) {
        jsClass = accessPoint[access];
        if (!(!jsClass)) {
          break;
        }
        global.console.error(`[JS] [shortcuts] lazy access class ${clsOrName} not found!\n ${new Error().stack}`);
        jsClass = null;
        break;
      }
      accessPoint = accessPoint[access];
      if (!(!accessPoint)) {
        continue;
      }
      global.console.error(`[JS] [shortcuts] lazy access class ${clsOrName} bad state!\n ${new Error().stack}`);
      break;
    }
    Reflect.set(target, property, jsClass, receiver);
  } else {
    jsClass = clsOrName;
  }
  return jsClass;
} });
global;

