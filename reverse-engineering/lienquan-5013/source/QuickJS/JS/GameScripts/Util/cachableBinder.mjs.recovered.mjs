/* ===== Module: <prebuilt-mod> ===== */

class CachableBinder {
  static bind(theFunction, self) {
    if (!this.bindCache.has(theFunction)) {
      this.bindCache.set(theFunction, new WeakMap());
    }
    const functionBindCache = this.bindCache.get(theFunction);
    if (functionBindCache?.has(self)) {
      return functionBindCache.get(self);
    }
    const ret = theFunction.bind(self);
    (functionBindCache?.set(self, ret));
    return ret;
  }
  static BindFun(theFunction, self) {
    if (!this.bindCache.has(theFunction)) {
      this.bindCache.set(theFunction, new WeakMap());
    }
    const functionBindCache = this.bindCache.get(theFunction);
    if (functionBindCache?.has(self)) {
      return functionBindCache.get(self);
    }
    const ret = theFunction.bind(self);
    (functionBindCache?.set(self, ret));
    return ret;
  }
  static BindFunEditor(theFunction, self) {
    const functuionName = theFunction.name;
    if (!functuionName) {
      console.error("BindFunInEditor 不支持匿名函数绑定");
      return null;
    }
    if (!this.bindCacheObj.has(self)) {
      this.bindCacheObj.set(self, new Map());
    }
    const functionBindCache = this.bindCacheObj.get(self);
    if (functionBindCache?.has(functuionName)) {
      return functionBindCache.get(functuionName);
    }
    const ret = theFunction.bind(self);
    const retFun = function (...args) {
      if (self[functuionName]) {
        return;
      }
    };
    (functionBindCache?.set(theFunction.name, retFun));
    return retFun;
  }
}
CachableBinder.bindCache = new WeakMap();
CachableBinder.bindCacheObj = new WeakMap();
let _default_ = CachableBinder;
export { _default_ as default };

