/* ===== Module: <prebuilt-mod> ===== */
import DimensionSwitchGenderBaseFormView from "../SwitchGender/DimensionSwitchGenderBaseFormView.mjs";
import { DimensionSwitchGenderBaseFormViewData } from "../SwitchGender/DimensionSwitchGenderBaseFormView.mjs";

class DimensionSwitchGenderFormViewData extends DimensionSwitchGenderBaseFormViewData {
  constructor() {
    this.modelLoadedEventId = 0;
  }
}
class DimensionSwitchGenderFormView extends DimensionSwitchGenderBaseFormView {
  constructor() {
    this.nextStepBtn = N.UI_BINDING;
    this.stepPreviewOutfit = N.UI_BINDING;
    this.stepSkin = N.UI_BINDING;
    this.rules = N.UI_BINDING;
    this.confirmBtn = N.UI_BINDING;
    this.modelNested = N.UI_BINDING;
    this.siwtchGenderHint = N.UI_BINDING;
    this.skinList = N.UI_BINDING;
    this.genderGroupAnimationScript = N.UI_BINDING;
    this.step2Gender0 = N.UI_BINDING;
    this.step2Gender1 = N.UI_BINDING;
    this.disableBtn = N.UI_BINDING;
    this.curShowSlefGender = false;
  }
  DoBusinessInit() {
    super.DoBusinessInit();
    this.InitSuperComponent(this);
  }
  DoBusinessOpen() {
    super.DoBusinessOpen();
    this.modelNested.gameObject.CustomSetActive(true);
    this.modelNested.LoadWidget();
  }
  DoBusinessClose() {
    super.DoBusinessClose();
  }
  RefreshUI() {
    const data = this.m_data;
    if (!data) {
      return;
    }
    this.RefreshStep();
    this.RefreshRules();
    this.RefreshGender();
    this.RefreshSkinList(this.m_data.ChangeData.skinColorID);
  }
  DisplayTwoPlayer() {
  }
  SetModelRotateControl() {
  }
  OnModelLoadFinish() {
  }
  RefreshStep() {
    const data = this.m_data;
    if (!data) {
      return;
    }
    this.GotoSwitchGenderAnimationEnd();
    const isFirstStep = data.curStep === 0;
    this.stepSkin.gameObject.CustomSetActive(!isFirstStep);
    this.stepPreviewOutfit.gameObject.CustomSetActive(isFirstStep);
    this.nextStepBtn.gameObject.CustomSetActive(isFirstStep);
    this.confirmBtn.gameObject.CustomSetActive(!isFirstStep);
    this.RefreshSwitchGenderBtn();
  }
  RefreshRules() {
    const data = this.m_data;
    if (!data) {
      return;
    }
    const {ruleTexts} = data;
    const hasRule = ruleTexts && (ruleTexts.length > 0);
    this.rules.gameObject.CustomSetActive(hasRule);
    if (hasRule) {
      const ruleCount = ruleTexts.length;
      const t = this.rules.transform;
      const {childCount} = t;
      for (let i = 0; i < childCount; i++) {
        const child = t.GetChild(i);
        const canShow = i < ruleCount;
        child.gameObject.CustomSetActive(canShow);
        if (canShow) {
          N.CUICommonSystem.SetButtonName(child.gameObject, ruleTexts[i]);
        }
      }
    }
  }
  RefreshGender() {
    const isFemaleOn = this.m_data.ChangeData.gender === 2;
    this.InitGenderIcon(this.step2Gender0.transform, this.step2Gender0.transform.Find("Mask"), this.step2Gender0.transform.Find("selected"), !isFemaleOn);
    this.InitGenderIcon(this.step2Gender1.transform, this.step2Gender1.transform.Find("Mask"), this.step2Gender1.transform.Find("selected"), isFemaleOn);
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
  InitGenderIcon(gender, mask, selected, isActive) {
    gender.transform.localScale = (isActive ? new U.Vector3(0.9, 0.9, 0.9) : new U.Vector3(0.7, 0.7, 0.7));
    mask?.gameObject.CustomSetActive(!isActive);
    selected?.gameObject.CustomSetActive(isActive);
  }
  SwitchGender() {
  }
  RefreshActorSkin() {
  }
  PlayChangeGenderAnim(isFemale) {
    if (isFemale) {
      this.step2Gender0.transform.SetSiblingIndex(0);
      this.genderGroupAnimationScript.PlayAnimation("UX_Form_DimensionCreateRole_Base_ChangeToFemale", true);
      return;
    }
    this.step2Gender1.transform.SetSiblingIndex(0);
    this.genderGroupAnimationScript.PlayAnimation("UX_Form_DimensionCreateRole_Base_ChangeToMale", true);
  }
  GotoSwitchGenderAnimationEnd() {
    const data = this.m_data;
    if (!data) {
      return;
    }
    if (data.curStep > 0) {
      const nestedWidget = this.modelNested.GetComponent(puerts.$typeof(N.CUINestedWidget));
      if (!nestedWidget || (nestedWidget.CurLoadStatus !== N.CUINestedWidget.LoadStatus.LoadSuccess)) {
        return;
      }
      const widgetTrans = this.modelNested.WidgetTrans;
      const aniScript = widgetTrans.GetComponent(puerts.$typeof(N.CUIAnimationScript));
      if (!aniScript) {
        return;
      }
      const animName = aniScript.GetCurrentAnimation();
      aniScript.GotoAnimationEnd(animName);
      aniScript.StopAnimation();
      return;
    }
    if (data.curStep === 0) {
      return;
    }
  }
  GetmodelNested() {
    const nestedWidget = this.modelNested.GetComponent(puerts.$typeof(N.CUINestedWidget));
    return nestedWidget;
  }
}
export { DimensionSwitchGenderFormViewData };
export { DimensionSwitchGenderFormView as default };

