/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import CProfileGradeInfoMsgBoxFormView from "../View/CProfileGradeInfoMsgBoxFormView.mjs";
import { CProfileGradeInfoMsgBoxFormViewData } from "../View/CProfileGradeInfoMsgBoxFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CProfileGradeInfoMsgBoxFormLogic extends CFormLogic {
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/166_HonorRoad/Form/Form_ProfileGradeInfoMsgBox.prefab";
  }
  SetView(cmp) {
    return new CProfileGradeInfoMsgBoxFormView(cmp);
  }
  OnEnter() {
    bqlog.SGameLog.info("CProfileGradeInfoMsgBoxFormLogic OnEnter");
    appInstance.AddUIEventListener(909166895, this.OnToggleValueChanged, this);
    appInstance.AddUIEventListener(-428766712, this.OnConfirm, this);
    const viewData = new CProfileGradeInfoMsgBoxFormViewData();
    viewData.mask = Number(N.CHonorRoadSystem.GetHomePageShowFlagMask());
    bqlog.SGameLog.info("CProfileGradeInfoMsgBoxFormLogic OnEnter mask begin {0}", viewData.mask);
    if (viewData.mask === 0) {
      const maskRef = puerts.$ref(viewData.mask);
      N.Utility.UpdateMask(maskRef, 1);
      N.Utility.UpdateMask(maskRef, 2);
      N.Utility.UpdateMask(maskRef, 3);
      N.Utility.UpdateMask(maskRef, 4);
      viewData.mask = puerts.$unref(maskRef);
    }
    bqlog.SGameLog.info("CProfileGradeInfoMsgBoxFormLogic OnEnter mask end {0}", viewData.mask);
    this.m_view.SetData(viewData);
  }
  OnLeave() {
  }
  OnToggleValueChanged(uiEvent) {
    bqlog.SGameLog.info("CProfileGradeInfoMsgBoxFormLogic OnToggleValueChanged");
    const toggleScript = uiEvent.m_srcMonoScript;
    if (!toggleScript) {
      bqlog.SGameLog.error("CProfileGradeInfoMsgBoxFormLogic OnToggleValueChanged toggleScript is null");
      return;
    }
    const listElement = toggleScript.GetComponentInParent(puerts.$typeof(N.CUIListElementScript));
    if (!listElement) {
      bqlog.SGameLog.error("CProfileGradeInfoMsgBoxFormLogic OnToggleValueChanged listElement is null");
      return;
    }
    const toggleIndex = listElement.m_indexInlist;
    bqlog.SGameLog.info("CProfileGradeInfoMsgBoxFormLogic OnToggleValueChanged toggleIndex {0} isOn {1}", toggleIndex, toggleScript.isOn);
    this.m_view.OnToggleValueChanged(toggleIndex, toggleScript.isOn);
  }
  OnConfirm(_uiEvent) {
    const viewData = this.m_view.m_data;
    if (!viewData) {
      return;
    }
    this.m_view.ReportShowMarkSetting();
    bqlog.SGameLog.info("CProfileGradeInfoMsgBoxFormLogic OnConfirm send mask {0}", viewData.mask);
    N.CHonorRoadSystem.ReqSetHomePageShowFlagMask(BigInt(viewData.mask));
  }
  OnSetProfileFlagMaskRsp() {
    this.Stop();
  }
  OnPlayerInfoFormClosed(_uiEvent) {
    this.Stop();
  }
}
export { CProfileGradeInfoMsgBoxFormLogic as default };

