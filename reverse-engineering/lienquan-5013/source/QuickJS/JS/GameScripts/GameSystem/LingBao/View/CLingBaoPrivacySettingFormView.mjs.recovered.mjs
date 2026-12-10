/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

var enUIComponentWidgets_ListElement;
class CLingBaoPrivacySettingFormViewElementData {
  constructor() {
    this.title = "";
    this.desc = "";
    this.isOn = false;
    this.switchType = 0;
  }
}
class CLingBaoPrivacySettingFormViewData {
  constructor() {
    this.arrayData = new Array();
  }
}
(function (enUIComponentWidgets_ListElement) {
  enUIComponentWidgets_ListElement.EN_SwitchTitleText_0 = 0;
  enUIComponentWidgets_ListElement[0] = "EN_SwitchTitleText_0";
  enUIComponentWidgets_ListElement.EN_SwitchDescText_1 = 1;
  enUIComponentWidgets_ListElement[1] = "EN_SwitchDescText_1";
  enUIComponentWidgets_ListElement.EN_Slider_2 = 2;
  enUIComponentWidgets_ListElement[2] = "EN_Slider_2";
  enUIComponentWidgets_ListElement.EN_Toggle_3 = 3;
  enUIComponentWidgets_ListElement[3] = "EN_Toggle_3";
})(enUIComponentWidgets_ListElement || (enUIComponentWidgets_ListElement = {}));
class CLingBaoPrivacySettingFormView extends CBusinessViewController {
  constructor() {
    this.settingList = N.UI_BINDING;
  }
  DoBusinessInit() {
    bqlog.SGameLog.debug("[LingBao]: LingBaoPrivacySettingFormView DoBusinessInit");
    appInstance.AddUIEventListener(785262809, this.OnElementValite, this);
    appInstance.AddUIEventListener(955364054, this.OnElementChange, this);
  }
  DoBusinessUninit() {
    bqlog.SGameLog.debug("[LingBao]: LingBaoPrivacySettingFormView DoBusinessUninit");
    appInstance.RemoveUIEventListener(785262809, this.OnElementValite, this);
    appInstance.RemoveUIEventListener(955364054, this.OnElementChange, this);
  }
  RefreshUI() {
    this.settingList.SetElementAmount(this.m_data.arrayData.length);
  }
  OnElementValite(uiEvent) {
    const index = uiEvent.m_srcWidgetIndexInBelongedList;
    const listElement = uiEvent.m_srcWidgetScript.GetComponent(puerts.$typeof(N.CUIListElementScript));
    const elementData = this.m_data.arrayData[index];
    const titleG0 = listElement.GetWidget(enUIComponentWidgets_ListElement.EN_SwitchTitleText_0);
    const titleText = titleG0.GetComponent(puerts.$typeof(N.Text2));
    titleText.text = elementData.title;
    const descG0 = listElement.GetWidget(enUIComponentWidgets_ListElement.EN_SwitchDescText_1);
    const descText = descG0.GetComponent(puerts.$typeof(N.Text2));
    descText.text = elementData.desc;
    const toogleG0 = listElement.GetWidget(enUIComponentWidgets_ListElement.EN_Toggle_3);
    const sliderObj = listElement.GetWidget(enUIComponentWidgets_ListElement.EN_Slider_2);
    this.UIToggleEventScriptCustomSetValue(toogleG0, sliderObj, elementData.isOn, false);
  }
  UIToggleEventScriptCustomSetValue(Go, sliderObj, value, isDispatch) {
    if (Go === null) {
      const toogle = Go.GetComponent(puerts.$typeof(N.CUIToggleEventScript));
      if (toogle === null) {
        toogle.CustomSetValue(value, isDispatch);
      }
      if (sliderObj === null) {
        return;
      }
      const slider = sliderObj.GetComponent(puerts.$typeof(N.CUISliderEventScript));
      if (slider === null) {
        slider.value = (value ? 1 : 0);
      }
    }
  }
  OnElementChange(uiEvent) {
    const index = uiEvent.m_srcWidgetIndexInBelongedList;
    const elementData = this.m_data.arrayData[index];
    const listElement = uiEvent.m_srcWidgetBelongedListScript.GetElemenet(index);
    const sliderObj = listElement.GetWidget(enUIComponentWidgets_ListElement.EN_Slider_2);
    const slider = sliderObj.GetComponent(puerts.$typeof(N.CUISliderEventScript));
    const {isOn} = uiEvent.m_srcMonoScript;
    if (isOn) {
      N.CMessageBoxHelper.instance.OpenTips("Form_PrivacySetting_LingBao_SwitchOn", true);
    } else {
      N.CMessageBoxHelper.instance.OpenTips("Form_PrivacySetting_LingBao_SwitchOff", true);
    }
    const value = (isOn ? 1 : 0);
    slider.value = value;
    N.CLingBaoUtility.SendLingBaoSwitchPro(elementData.switchType, value);
    this.ReportPrivacySetData(elementData.switchType, value);
    bqlog.SGameLog.debug("[LingBao]: LingBaoPrivacySettingFormView OnElementChange End");
  }
  ReportPrivacySetData(switchType, value) {
    N.TLogReportMgr.instance.ReportCustomEvent(4852, switchType, value);
  }
}
export { CLingBaoPrivacySettingFormViewElementData };
export { CLingBaoPrivacySettingFormViewData };
export { CLingBaoPrivacySettingFormView as default };

