/* ===== Module: <prebuilt-mod> ===== */
import DimensionSwitchGenderBaseFormView from "./DimensionSwitchGenderBaseFormView.mjs";
import { DimensionSwitchGenderBaseFormViewData } from "./DimensionSwitchGenderBaseFormView.mjs";

class DimensionSwitchGenderLowFormViewData extends DimensionSwitchGenderBaseFormViewData {
}
class DimensionSwitchGenderLowFormView extends DimensionSwitchGenderBaseFormView {
  constructor() {
    this.panelGender = N.UI_BINDING;
    this.panelBase = N.UI_BINDING;
    this.confirmBtn = N.UI_BINDING;
    this.skinList = N.UI_BINDING;
    this.step1Gender0 = N.UI_BINDING;
    this.step1Gender1 = N.UI_BINDING;
    this.skinColorPreview = N.UI_BINDING;
    this.formAnimationScript = N.UI_BINDING;
    this.siwtchGenderHint = N.UI_BINDING;
    this.disableBtn = N.UI_BINDING;
  }
  DoBusinessInit() {
    super.DoBusinessInit();
    this.SetGenderChangeListener(this.OnGenderChange.bind(this));
    this.InitSuperComponent(this);
  }
  SetGenderChangeListener(callback) {
    this.step1Gender0.onValueChanged.RemoveAllListeners();
    this.step1Gender1.onValueChanged.AddListener(function (value) {
      callback((value ? 2 : 1));
    });
  }
  RefreshUI() {
    const data = this.m_data;
    if (!data) {
      return;
    }
    this.RefreshStep();
    this.RefreshSkinList(this.m_data.ChangeData.skinColorID);
  }
  RefreshStep() {
    const data = this.m_data;
    if (!data) {
      return;
    }
    this.ResetAllPanels();
    if (data.curStep === 0) {
      this.HandleGenderState();
      return;
    }
    this.HandleBaseState();
  }
  ResetAllPanels() {
    this.panelGender.gameObject.CustomSetActive(false);
    this.panelBase.gameObject.CustomSetActive(false);
  }
  HandleGenderState() {
    this.panelGender.gameObject.CustomSetActive(true);
    this.RefreshGender();
  }
  RefreshGender() {
    const data = this.m_data;
    if (!data) {
      return;
    }
    const isFemaleOn = data.ChangeData.gender !== 1;
    this.RefreshGenderList(this.step1Gender0, this.step1Gender1, isFemaleOn);
  }
  RefreshGenderList(gender0, gender1, isFemale) {
    const isFemaleOn = isFemale;
    const isMaleOn = !isFemale;
    if (gender0.isOn !== isMaleOn) {
      gender0.isOn = isMaleOn;
    }
    if (gender1.isOn !== isFemaleOn) {
      gender1.isOn = isFemaleOn;
    }
  }
  HandleBaseState() {
    this.panelBase.gameObject.CustomSetActive(true);
    this.RefreshBase();
  }
  RefreshBase() {
    const data = this.m_data;
    if (!data) {
      return;
    }
    this.Refresh2DPreview();
    this.RefreshSwitchGenderBtn();
  }
  Refresh2DPreview() {
    N.CUICommonSystem.SetObjImage(this.skinColorPreview, this.GetSkinPicPath(this.m_data.ChangeData.gender, this.m_data.ChangeData.skinColorID), this.m_puertProxyView.m_belongedFormScript);
  }
  GetSkinPicPath(gender, skinColorID) {
    const prefix = "UGUI/Form/HOK/151_Dimension/Sprite/CreateRole/SkinColor/";
    const picName = `${gender}_${skinColorID}`;
    return prefix + picName;
  }
  RefreshSkinList(curSkinColorID) {
    this.skinList.SetElementAmount(this.m_data.skinColorList.length);
    let skinColorIndex = 0;
    for (let i = 0; i < this.m_data.skinColorList.length; i++) {
      if (this.m_data.skinColorList[i].bID === curSkinColorID) {
        skinColorIndex = i;
      }
    }
    this.skinList.SelectElement(skinColorIndex, false);
  }
  OnGenderChange(selectedGender) {
    if (this.m_data.ChangeData.gender === selectedGender) {
      return;
    }
    this.m_data.ChangeData.gender = selectedGender;
  }
}
export { DimensionSwitchGenderLowFormViewData };
export { DimensionSwitchGenderLowFormView as default };

