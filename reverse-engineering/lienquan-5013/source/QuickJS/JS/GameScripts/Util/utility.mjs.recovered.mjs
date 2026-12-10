/* ===== Module: <prebuilt-mod> ===== */

export function GetHeroSkin(skinCfgID) {
  const resHeroSkin = N.TdrData.heroSkinDatabin.get(skinCfgID);
  if (resHeroSkin) {
    console.log(`---皮肤szSkinName:${resHeroSkin.szSkinName} ---- 皮肤ID:${resHeroSkin.dwSkinID}`);
  } else {
    console.log(`---皮肤ID:${skinCfgID} ---- 未找到！`);
  }
  return resHeroSkin;
}
export function CatchErrors(target, propertyKey, descriptor) {
  const originalMethod = descriptor.value;
  descriptor.value = function (...args) {
    try {
      const result = originalMethod.apply(this, args);
      return result;
    } catch (error) {
      if (error instanceof Error) {
        console.error("Error occurred in method {0}, error:{1},msg:{2},stack:{3}", propertyKey, error.name, error.message, error.stack);
      }
      return undefined;
    }
  };
  return descriptor;
}
export function IsNullOrUndefind(go) {
  return go === null || (go === undefined);
}
export function getComponent(classType, root) {
  if (root) {
    if (root !== null) {
      return root.GetComponent(puerts.$typeof(classType));
    }
  }
  return null;
}
export function addComponent(classType, root) {
  return root.AddComponent(puerts.$typeof(classType));
}
export function ForceHaveCUIComponent(classType, form, go) {
  let comp = null;
  if (!IsNullOrUndefind(go)) {
    comp = getComponent(classType, go);
    if (comp === null) {
      comp = addComponent(classType, go);
      form.AppendUIComponent(comp);
    }
  }
  return comp;
}
export function DictToQuery(data) {
  return Object.entries(data).map(function (_builtin_0) {
    return "".concat(encodeURIComponent(key), "=", encodeURIComponent(value));
  }).join("&");
}
export function LazyLoadMjs(mtsPath, callback) {
  import_(mtsPath).then(function (m) {
    callback(m);
  });
}
export function Format(template, ...substitutions) {
  return template.replace(/{(\d+)}/g, function (_, index) {
    return substitutions[index];
  });
}
export const OpenTips = function (tips) {
  const protocalObj = { type: "openTips", content: tips };
  return JSON.stringify(protocalObj);
};
export const OpenTipsWithDuration = function (tips, duration) {
  const protocalObj = { type: "openTips", content: tips, duration: duration };
  return JSON.stringify(protocalObj);
};
export const ShowNetLoading = function (num) {
  const protocalObj = { type: "showLoading", content: num.toString() };
  return JSON.stringify(protocalObj);
};
export const IsInBattle = function () {
  return false;
};
export const IsEmptyString = function (str) {
  return str === undefined || (str === null || (str === ""));
};
export const ShowTips = function (content) {
  if (content) {
    if (content !== "") {
      const cmdObj = OpenTips(content);
      CSharp.com.tencent.pandora.CSharpInterface.CallGame(cmdObj);
    }
  }
};
export const ShowTipsWithDuration = function (content, duration) {
  if (content) {
    if (content !== "") {
      const cmdObj = OpenTipsWithDuration(content, duration);
      CSharp.com.tencent.pandora.CSharpInterface.CallGame(cmdObj);
    }
  }
};
export const ShowCommonLoading = function (show) {
  const cmdObj = ShowNetLoading((show === true ? 1 : 0));
  CSharp.com.tencent.pandora.CSharpInterface.CallGame(cmdObj);
};
export const GetPanelParent = function (panalName) {
  return CSharp.com.tencent.pandora.CSharpInterface.GetPanelParent(panalName);
};
export const IsGameObjectValid = function (gameObject) {
  return (gameObject && (!gameObject.IsNull())) === true;
};
export const SafeStringToNumber = function (value) {
  const res = Number(value) ?? (0);
  if (isNaN(res)) {
    return 0;
  }
  return res;
};
export const IList = puerts.$generic(CSharp.System.Collections.Generic.List$1, CSharp.System.Int32);
export const UIList = puerts.$generic(CSharp.System.Collections.Generic.List$1, CSharp.System.UInt32);
export const SKeyValuePair = puerts.$generic(CSharp.System.Collections.Generic.KeyValuePair$2, CSharp.System.String, CSharp.System.String);
export const KList = puerts.$generic(CSharp.System.Collections.Generic.List$1, SKeyValuePair);

