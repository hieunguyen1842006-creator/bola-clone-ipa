/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import CHonorRoadGradeInfoFormView from "../View/CHonorRoadGradeInfoFormView.mjs";
import { CHonorRoadGradeInfoFormViewData } from "../View/CHonorRoadGradeInfoFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";

class CHonorRoadGradeInfoFormLogic extends CFormLogic {
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/166_HonorRoad/Form/Form_HonorRoadGradeInfo.prefab";
  }
  SetView(cmp) {
    return new CHonorRoadGradeInfoFormView(cmp);
  }
  RefreshUI() {
    const viewData = new CHonorRoadGradeInfoFormViewData();
    const ri = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    viewData.maxShowGrade5v5 = ri.m_rankSeasonHighestShowGrade;
    const currentRankDetail = N.CLadderSystem.GetInstance().GetCurrentRankDetail();
    if (currentRankDetail != null) {
      viewData.maxStar5v5 = currentRankDetail.iMaxScoreInSeasonOnMaxRank;
    }
    viewData.maxShowGrade10v10 = 0;
    viewData.maxStar10v10 = 0;
    viewData.star10v10from16 = 0;
    this.m_view.SetData(viewData);
  }
  OnHonorRoadInfoUpdated() {
    this.RefreshUI();
  }
  OnEnter() {
    appInstance.AddEventHandler(N.EventID.HonorRoadInfoUpdated, this.OnHonorRoadInfoUpdated, this);
    this.RefreshUI();
  }
  OnLeave() {
  }
}
export { CHonorRoadGradeInfoFormLogic as default };

