/* ===== Module: <prebuilt-mod> ===== */
import { CPartLogic } from "gameframework";
import CSuperSaturdayHomePagePartView from "../View/CSuperSaturdayHomePagePartView.mjs";
import { CSuperSaturdayHomePagePartViewData } from "../View/CSuperSaturdayHomePagePartView.mjs";
import { enEntryType } from "../View/CSuperSaturdayHomePagePartView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { CSuperSaturdayHomePageElementViewData } from "../View/CSuperSaturdayHomePageElementView.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CSuperSaturdayHomePagePartLogic extends CPartLogic {
  constructor() {
    this.viewData = new CSuperSaturdayHomePagePartViewData();
  }
  SetView(cmp) {
    return new CSuperSaturdayHomePagePartView(cmp);
  }
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    super.DoStart();
    this.system = N.CSuperSaturdaySystem.instance;
    this.InitView();
    appInstance.AddEventHandler(N.EventIDNew.SuperSaturday_Date_Data_Refresh, this.OnDateDataRefresh, this);
    appInstance.AddUIEventListener(-1390760542, this.OnScrollChange, this);
    appInstance.AddEventHandler(N.EventIDNew.SCID_SUPERSATURDAY_INFO_NTF, this.OnSuperSaturdayInfoNtf, this);
  }
  DoStop() {
    appInstance.RemoveEventHandler(N.EventIDNew.SuperSaturday_Date_Data_Refresh, this.OnDateDataRefresh, this);
    appInstance.RemoveUIEventListener(-1390760542, this.OnScrollChange, this);
    appInstance.RemoveEventHandler(N.EventIDNew.SCID_SUPERSATURDAY_INFO_NTF, this.OnSuperSaturdayInfoNtf, this);
    super.DoStop();
  }
  InitView() {
    this.FillAndSetViewData();
  }
  OnSuperSaturdayInfoNtf() {
    this.FillAndSetViewData();
    bqlog.SGameLog.info("CSuperSaturdayHomePagePartLogic.OnSuperSaturdayInfoNtf 收到超级星期六信息");
  }
  Restart() {
    this.InitView();
    bqlog.SGameLog.info("CSuperSaturdayHomePagePartLogic.Restart");
  }
  FillAndSetViewData() {
    this.viewData.m_activityLastTimeDesc = this.system?.GetSuper6StartEndTimeDesc();
    const activityData = this.system.GetSuper6ActivityData();
    bqlog.SGameLog.info(`[SuperSaturday][CSuperSaturdayHomePagePartLogic] activityData.Count = ${activityData?.Count}`);
    const activityEntranceImageUrls = [];
    for (let i = 0; i < activityData.Count; i++) {
      activityEntranceImageUrls.push(activityData.get_Item(i).m_firstImageUrl);
    }
    this.viewData.m_elements = [];
    if (activityData.Count > 0) {
      const jumpActivityElementData = new CSuperSaturdayHomePageElementViewData();
      jumpActivityElementData.m_entryType = enEntryType.jumpActivity;
      jumpActivityElementData.m_activityEntranceImageUrls = activityEntranceImageUrls;
      this.viewData.m_elements.push(jumpActivityElementData);
      N.TLogReportMgr.GetInstance().ReportCustomEvent(5238);
    }
    const freeResElementData = new CSuperSaturdayHomePageElementViewData();
    freeResElementData.m_entryType = enEntryType.FreeRes;
    this.viewData.m_elements.push(freeResElementData);
    const previewBonusElementData = new CSuperSaturdayHomePageElementViewData();
    previewBonusElementData.m_entryType = enEntryType.PreviewBonus;
    this.viewData.m_elements.push(previewBonusElementData);
    const CustomCompetitionElemenData = new CSuperSaturdayHomePageElementViewData();
    CustomCompetitionElemenData.m_entryType = enEntryType.CustomCompetition;
    this.viewData.m_elements.push(CustomCompetitionElemenData);
    this.m_view.SetData(this.viewData);
  }
  OnDateDataRefresh() {
    this.FillAndSetViewData();
  }
  OnScrollChange(_evt) {
    if (!this.viewData) {
      return;
    }
    if (this.viewData.m_elements.length <= 3) {
      return;
    }
  }
}
export { CSuperSaturdayHomePagePartLogic as default };

