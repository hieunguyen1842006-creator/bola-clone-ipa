/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class DimensionSwitchGenderChangeData {
  constructor() {
    this.skinColorID = 0;
    this.gender = 1;
  }
}
class DimensionSwitchGenderBaseFormViewData {
  constructor() {
    this.curStep = 0;
    this.isSwitchGenderFree = false;
  }
}
class DimensionSwitchGenderBaseFormView extends CBusinessViewController {
  constructor() {
    this._skinList = N.UI_BINDING;
    this._confirmBtn = N.UI_BINDING;
    this._siwtchGenderHint = N.UI_BINDING;
    this._disableBtn = N.UI_BINDING;
  }
  InitSuperComponent(childView) {
    if (childView.skinList) {
      this._skinList = childView.skinList;
    } else {
    }
    if (childView.confirmBtn) {
      this._confirmBtn = childView.confirmBtn;
    } else {
    }
    if (childView.siwtchGenderHint) {
      this._siwtchGenderHint = childView.siwtchGenderHint;
    } else {
    }
    if (childView.disableBtn) {
      this._disableBtn = childView.disableBtn;
    } else {
    }
  }
  DoBusinessOpen() {
    this._skinList.RegisterMethodUnique(N.enListEventType.ElementEnable, this.OnSkinListItemEnable.bind(this));
  }
  DoBusinessClose() {
    this._skinList.UnregisterMethod(N.enListEventType.ElementEnable, this.OnSkinListItemEnable.bind(this));
  }
  RefreshUI() {
  }
  OnSkinListItemEnable(uiEvent) {
    const data = this.m_data;
    if (!data) {
      return;
    }
    const elementIndex = uiEvent.m_srcWidgetIndexInBelongedList;
    if (elementIndex < 0 || (elementIndex >= data.skinColorList.length)) {
      return;
    }
    const listElementScript = uiEvent.m_srcWidget.GetComponent(puerts.$typeof(N.CUIListElementScript));
    const image = listElementScript.m_iconSprite;
    image.color = N.CUICommonSystem.HexToColor(data.skinColorList[elementIndex].szSkinColor);
  }
  SetConfirmBtnInteractable(interactable) {
    this._confirmBtn.gameObject.CustomSetActive(interactable);
    this._disableBtn.gameObject.CustomSetActive(!interactable);
  }
  RefreshSwitchGenderBtn() {
    const data = this.m_data;
    if (!data) {
      return;
    }
    this._siwtchGenderHint.gameObject.CustomSetActive(!data.isSwitchGenderFree);
  }
}
export { DimensionSwitchGenderChangeData };
export { DimensionSwitchGenderBaseFormViewData };
export { DimensionSwitchGenderBaseFormView as default };

