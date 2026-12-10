/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import CHonorRoadFormView from "../View/CHonorRoadFormView.mjs";
import { CHonorRoadFormViewData } from "../View/CHonorRoadFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import CHonorRoadPartLogic from "./CHonorRoadPartLogic.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CHonorRoadFormLogic extends CFormLogic {
  constructor() {
    this.isSwitchingModule = false;
    this.onModuleTabSelected = function (uiEvent) {
      this.OnModuleTabSelected(uiEvent);
    };
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/166_HonorRoad/Form/Form_HonorRoad.prefab";
  }
  SetView(cmp) {
    return new CHonorRoadFormView(cmp);
  }
  OnEnter() {
    appInstance.AddUIEventListener(-214612368, this.SetBackgroundActive, this);
    appInstance.AddUIEventListener(909166896, this.OnRankConClicked, this);
    this.m_view.InitModuleTabs(this.onModuleTabSelected);
    N.CHonorRoadSystem.ClearCurSeasonRewardInfos();
    const seasonCfg = N.CLadderSystem.GetCurRankSeasonConf();
    if (seasonCfg == null) {
      bqlog.SGameLog.error("CHonorRoadRewardInfo GetCurSeasonExtraRewardInfo seasonCfg is null");
      return;
    }
    const seasonId = seasonCfg.dwSeasonId;
    const viewData = new CHonorRoadFormViewData();
    viewData.seasonName = seasonId.toString();
    viewData.seasonDuration = "";
    this.m_view.SetData(viewData);
    bqlog.SGameLog.info("CHonorRoadFormLogic StartPartLogic CHonorRoadPartLogic");
    this.StartPartLogic(CHonorRoadPartLogic, this.m_view.GetMainLogicRoot());
    N.CUIEventManager.instance.DispatchUIEvent(15014939);
  }
  OnLeave() {
    this.m_view.UninitModuleTabs(this.onModuleTabSelected);
    appInstance.RemoveUIEventListener(-214612368, this.SetBackgroundActive, this);
    appInstance.RemoveUIEventListener(909166896, this.OnRankConClicked, this);
    this.isSwitchingModule = false;
  }
  OnModuleTabSelected(uiEvent) {
    if (this.isSwitchingModule || (!(uiEvent.m_srcMonoScript instanceof N.CUIListScript))) {
      return;
    }
    const selectedIndex = uiEvent.m_srcMonoScript.GetSelectedIndex();
    if (selectedIndex === 0) {
      return;
    }
    const downloaded = CSharp.Assets.Scripts.GameSystem.DLCDowloanderMgrExten.IsTypedDLCDownload(CSharp.ResCore.DLC.DLCDownloaderMgrImp.instance, "SeasonYearsAward");
    if (!downloaded) {
      this.m_view.RestoreHonorRoadTab();
      CSharp.Assets.Scripts.GameSystem.UISys.CDLCDownloadSystems.TryDownloadDLCByType("SeasonYearsAward");
      return;
    }
    this.isSwitchingModule = true;
    this.m_view.RestoreHonorRoadTab();
    bqlog.SGameLog.info("[CHonorRoadFormLogic] request open season treasure");
    this.Stop();
    N.CUIEventManager.instance.DispatchUIEvent(-1415701964);
  }
  SetBackgroundActive(uiEvent) {
    if (uiEvent.m_customizedParams instanceof N.CBool) {
      const active = uiEvent.m_customizedParams.m_value;
      this.m_view.SetBackgroundActive(active);
    }
  }
  OnRankConClicked(_uiEvent) {
    bqlog.SGameLog.info("CHonorRoadFormLogic OnRankConClicked");
    const masterRoleInfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    const showGrade = masterRoleInfo?.m_rankSeasonHighestShowGrade ?? (0);
    const gradeData = N.CLadderSystem.GetGradeDataByShowGrade(showGrade);
    const isKingGrade = !!gradeData && (N.CLadderSystem.IsKingGradeByBigGrade(gradeData.bBelongBigGrade));
    bqlog.SGameLog.info("CHonorRoadFormLogic OnRankConClicked showGrade {0} isKingGrade {1}", showGrade, isKingGrade);
    if (!isKingGrade) {
      N.CMessageBoxHelper.GetInstance().OpenTips("HonorRoad_NotKingLevel_Tips", true);
    }
  }
}
export { CHonorRoadFormLogic as default };

