/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import CLingBaoPrivacySettingFormView from "../View/CLingBaoPrivacySettingFormView.mjs";
import { CLingBaoPrivacySettingFormViewData } from "../View/CLingBaoPrivacySettingFormView.mjs";
import { CLingBaoPrivacySettingFormViewElementData } from "../View/CLingBaoPrivacySettingFormView.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CLingBaoPrivacySettingFormLogic extends CFormLogic {
  constructor() {
    this.viewData = new CLingBaoPrivacySettingFormViewData();
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/164_LingBao/Accompany/Form/Form_PrivacySetting_LingBao.prefab";
  }
  SetView(cmp) {
    return new CLingBaoPrivacySettingFormView(cmp);
  }
  OnEnter() {
    N.CSoundManager.GetInstance().PostEvent("Play_V103_Sanrio_Expand");
    appInstance.AddUIEventListener(1297136716, this.OnHide, this);
    const switches = N.CLingBaoUtility.GetLingBaoSwitchList();
    this.viewData.arrayData = new Array();
    const titlePrefix = "Form_PrivacySetting_LingBao_SwitchTitle";
    const descPrefix = "Form_PrivacySetting_LingBao_SwitchDesc";
    if (switches === null) {
      for (let i = 0; i < switches.iSwitchNum; i++) {
        const switchInfo = switches.astSwitchInfo.get_Item(i);
        const elementData = new CLingBaoPrivacySettingFormViewElementData();
        const rightype = switchInfo.bSwitchType;
        if (switchInfo.bSwitchType === 3) {
          const cloudValue = N.ccs.get_settings_value_bool("lingbao.battle.switch", true);
          if (!cloudValue) {
            continue;
          }
        }
        const translateIndex = rightype;
        elementData.title = N.CTextManager.instance.GetText(titlePrefix + translateIndex);
        elementData.desc = N.CTextManager.instance.GetText(descPrefix + translateIndex);
        elementData.isOn = switchInfo.bIsOpen === 1;
        bqlog.SGameLog.info(`[LingBao]: LingBaoPrivacySettingFormLogic isOn: ${elementData.isOn}`);
        elementData.switchType = rightype;
        this.viewData.arrayData.push(elementData);
      }
      this.m_view.SetData(this.viewData);
      return;
    }
    bqlog.SGameLog.error("[LingBao]: LingBaoPrivacySettingFormLogic switches is null");
  }
  OnLeave() {
    appInstance.RemoveUIEventListener(1297136716, this.OnHide, this);
  }
  OnHide() {
    this.Stop();
  }
}
export { CLingBaoPrivacySettingFormLogic as default };

