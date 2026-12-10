/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessLogicBase } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CHonorRoadBusinessLogic extends CBusinessLogicBase {
  constructor() {
    this.honorRoadFormLogicPath = "InGamePath:JS/GameScripts/GameSystem/HonorRoad/Logic/CHonorRoadFormLogic.mjs";
    this.gradeInfoFormLogicPath = "InGamePath:JS/GameScripts/GameSystem/HonorRoad/Logic/CHonorRoadGradeInfoFormLogic.mjs";
    this.systemOpenFormLogicPath = "InGamePath:JS/GameScripts/GameSystem/HonorRoad/Logic/CHonorRoadSystemOpenFormLogic.mjs";
    this.profileGradeInfoMsgBoxFormLogicPath = "InGamePath:JS/GameScripts/GameSystem/HonorRoad/Logic/CProfileGradeInfoMsgBoxFormLogic.mjs";
    this.legalSymbolMgrFormLogicPath = "InGamePath:JS/GameScripts/GameSystem/HonorRoad/Logic/CLegalSymbolMgrFormLogic.mjs";
    this.SymbolManagerFormLogicPath = "InGamePath:JS/GameScripts/GameSystem/HonorRoad/Logic/CSymbolManagerFormLogic.mjs";
  }
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    bqlog.SGameLog.info("[CHonorRoadBusinessLogic] DoStart");
    appInstance.AddUIEventListener(-1637618628, this.OpenHonorRoadForm, this);
    appInstance.AddUIEventListener(798950429, this.OpenGradeInfoForm, this);
    appInstance.AddUIEventListener(1406565727, this.OpenSystemOpenForm, this);
    appInstance.AddUIEventListener(-731222233, this.OpenProfileGradeInfoMsgBoxForm, this);
    appInstance.AddUIEventListener(9101, this.OpenSymbolManagerForm, this);
  }
  DoStop() {
  }
  OpenHonorRoadForm(uiEvent) {
    bqlog.SGameLog.info("[CHonorRoadBusinessLogic] OpenHonorRoadForm");
    if (!N.CHonorRoadSystem.IsFuncOpen()) {
      bqlog.SGameLog.info("HonorRoad function close");
      return;
    }
    if (!N.CHonorRoadSystem.IsDLCDownloaded(true)) {
      return;
    }
    appInstance.StartLogic(this.honorRoadFormLogicPath, uiEvent.m_customizedParams);
  }
  OpenGradeInfoForm(uiEvent) {
    if (!N.CHonorRoadSystem.IsFuncOpen()) {
      bqlog.SGameLog.info("HonorRoad function close");
      return;
    }
    if (!N.CHonorRoadSystem.IsDLCDownloaded(true)) {
      return;
    }
    appInstance.StartLogic(this.gradeInfoFormLogicPath, uiEvent.m_customizedParams);
  }
  OpenSystemOpenForm(uiEvent) {
    bqlog.SGameLog.info("[CHonorRoadBusinessLogic] OpenSystemOpenForm");
    if (!N.CHonorRoadSystem.IsFuncOpen()) {
      bqlog.SGameLog.info("HonorRoad function close");
      return;
    }
    if (!N.CHonorRoadSystem.IsDLCDownloaded(true)) {
      return;
    }
    appInstance.StartLogic(this.systemOpenFormLogicPath, uiEvent.m_customizedParams);
  }
  OpenProfileGradeInfoMsgBoxForm(uiEvent) {
    bqlog.SGameLog.info("[CHonorRoadBusinessLogic] OpenProfileGradeInfoMsgBoxForm");
    if (!N.CHonorRoadSystem.IsFuncOpen()) {
      bqlog.SGameLog.info("HonorRoad function close");
      return;
    }
    if (!N.CHonorRoadSystem.IsDLCDownloaded(true)) {
      return;
    }
    appInstance.StartLogic(this.profileGradeInfoMsgBoxFormLogicPath, uiEvent.m_customizedParams);
  }
  OpenSymbolManagerForm(uiEvent) {
    bqlog.SGameLog.info("[CHonorRoadBusinessLogic] OpenSymbolManagerForm");
    if (!N.CHonorRoadSystem.IsFuncOpen()) {
      bqlog.SGameLog.info("HonorRoad function close");
      return;
    }
    if (!N.CHonorRoadSystem.IsDLCDownloaded(true)) {
      return;
    }
    appInstance.StartLogic(this.SymbolManagerFormLogicPath, uiEvent.m_customizedParams);
  }
}
export { CHonorRoadBusinessLogic as default };

