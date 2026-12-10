/* ===== Module: <prebuilt-mod> ===== */
import { EventHandler } from "gameframework";
import CachableBinder from "../GameScripts/Util/cachableBinder.mjs";

class Debug {
  static Setup() {
    console.log("Debug Setup");
    if (M.UNITY_EDITOR) {
      if (CSharp.com.tencent.pandora.JsEnvManager.JsBackendType === CSharp.Puerts.BackendType.QuickJS) {
        EventHandler.prototype.Call = EventHandler.prototype.CallInEditor;
        CachableBinder.BindFun = CachableBinder.BindFunEditor;
        Debug.StartQuickJSHotReload();
      }
    }
    if (M.UNITY_EDITOR) {
      if (M.G_LOG_LEVEL === -2) {
        Debug.SetupSourcemapStackTranslate();
      }
    }
  }
  static StartQuickJSHotReload() {
    var onFileChanged = async function onFileChanged(debugFilePath) {
      console.log("[hotreload][quickjs] debug file changed:", debugFilePath);
      const relPathRaw = global.CSharp.System.IO.Path.GetRelativePath(watchDir, debugFilePath);
      const relPath = relPathRaw.replaceAll("\\", "/");
      const ext = `.${relPath.split(".").pop()}`;
      if (ext !== ".mjs") {
        if (ext !== ".js") {
          return undefined;
        }
      }
      const extHotLoad = `___hotload${ext}`;
      const hotloadRelPath = relPath.replace(ext, extHotLoad);
      const hotloadDistPath = `InGamePath:JS/${hotloadRelPath}`;
      const jsEnv = CSharp.com.tencent.pandora.JsEnvManager.GetJsEnv();
      const oldModule = N.importSync(`InGamePath:JS/${relPath}`);
      const clearR = jsEnv.ClearModuleCache(hotloadDistPath);
      console.log("[hotreload][quickjs] will patch module:", `old= InGamePath:JS/${relPath}`, `new= InGamePath:JS/${hotloadRelPath}`, `clear= ${clearR}`);
      const newModule = N.importSync(hotloadDistPath);
      if (!newModule) {
        console.error("hotload fail for not found:", hotloadDistPath);
      }
      for (const expNameToPatch of Object.getOwnPropertyNames(newModule)) {
        const patchExp = newModule[expNameToPatch];
        if (oldModule[expNameToPatch]) {
          const bePatchExp = oldModule[expNameToPatch];
          if (isClass(bePatchExp)) {
            if (isClass(patchExp)) {
              for (const field of Object.getOwnPropertyNames(patchExp)) {
                if (!((typeof patchExp[field] === "function"))) {
                  continue;
                }
                console.log(`[hotreload][quickjs] will patch export:${expNameToPatch}, static function filed:${field}`);
                bePatchExp[field] = patchExp[field];
              }
              for (const field of Object.getOwnPropertyNames(patchExp.prototype)) {
                if (!(field !== "constructor")) {
                  continue;
                }
                if (!((typeof patchExp.prototype[field] === "function"))) {
                  continue;
                }
                console.log(`[hotreload][quickjs] will patch export:${expNameToPatch}, instance function filed:${field}`);
                bePatchExp.prototype[field] = patchExp.prototype[field];
              }
            }
          } else {
            if (!((typeof bePatchExp === "function"))) {
              continue;
            }
            if (!((typeof patchExp === "function"))) {
              continue;
            }
            try {
              console.log(`[hotreload][quickjs] ${bePatchExp.toString()} ${patchExp.toString()}`);
              console.log(`[hotreload][quickjs] will patch export function:${expNameToPatch}`);
              oldModule[expNameToPatch] = patchExp;
            } catch (error) {
              console.error(`[hotreload][quickjs] fail for: ${error}`);
              CSharp.Assets.Scripts.UI.CMessageBoxHelper.instance.OpenTips(`export function ${expNameToPatch} 不能热更`);
            }
            console.log(`[hotreload][quickjs] will patch export:${expNameToPatch}`);
            oldModule[expNameToPatch] = newModule[expNameToPatch];
          }
        }
        console.log(`[hotreload][quickjs] will patch export:${expNameToPatch}`);
        oldModule[expNameToPatch] = newModule[expNameToPatch];
      }
      dynLoader.DeleteHotLoadFile(debugFilePath);
    };
    if (CSharp.com.tencent.pandora.JsEnvManager.JsBackendType !== CSharp.Puerts.BackendType.QuickJS) {
      return;
    }
    if (!CSharp.PuertsExt.CPuertsOnTheFlyLoader) {
      return;
    }
    const bootGo = U.GameObject.Find("BootObj");
    const dynLoader = bootGo.GetComponent(puerts.$typeof(CSharp.PuertsExt.CPuertsOnTheFlyLoader)) ?? (bootGo.AddComponent(puerts.$typeof(CSharp.PuertsExt.CPuertsOnTheFlyLoader)));
    const watchDir = "RawAssets/AOV/Common/JS";
    console.log("[hotreload][quickjs] watch dir:", watchDir);
    const isClass = function (fn) {
      const propertyNames = Object.getOwnPropertyNames(fn);
      return propertyNames.includes("prototype") && (!propertyNames.includes("arguments"));
    };
    console.log("[hotreload][quickjs] start watch:-----", watchDir);
    dynLoader.StartWatch(watchDir, function (debugFilePath) {
      onFileChanged(debugFilePath);
    });
  }
  static SetupSourcemapStackTranslate() {
    const tsProjPath = global.CSharp.System.IO.Path.GetFullPath(`${global.CSharp.UnityEngine.Application.dataPath}/../../TsScripts`).replaceAll("\\", "/");
    console.log("tsProjPath:", tsProjPath);
    try {
      const translateStacktrace = N.importSync("InGamePath:JS/GameScripts/Util/CheatCommand/sourcemapper.js").default;
      const pathMapping = [];
      const sourcemapDir = global.CSharp.JSInGameLoader.EDITOR_DEBUG_SRC_PATH.replaceAll("\\", "/");
      if (CSharp.com.tencent.pandora.JsEnvManager.JsBackendType === CSharp.Puerts.BackendType.QuickJS) {
        pathMapping.push([/^InGamePath:JS(.*?)___hotload.mjs$/, `${sourcemapDir}$1.mjs.map`]);
      }
      pathMapping.push([/^InGamePath:JS\/(.*)$/, `${sourcemapDir}/$1.map`]);
      pathMapping.push([/^gameframework$/, `${sourcemapDir}/gameframework.js.map`]);
      pathMapping.push([/^webpack:\/\/@tencent\/pixide-puerts-framework\/src/, `${tsProjPath}/packages/GameFrameWork/src`]);
      N.translateStacktrace = function (stacktrace) {
        return translateStacktrace(stacktrace, pathMapping);
      };
      return;
    } catch (e) {
      console.log("SetupSourcemapStackTranslate Fail:", e);
    }
  }
}
export { Debug as default };

