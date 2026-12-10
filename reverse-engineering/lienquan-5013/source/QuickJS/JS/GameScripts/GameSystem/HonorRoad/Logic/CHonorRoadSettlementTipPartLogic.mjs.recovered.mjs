/* ===== Module: <prebuilt-mod> ===== */
import { CPartLogic } from "gameframework";
import CHonorRoadSettlementTipPartView from "../View/CHonorRoadSettlementTipPartView.mjs";
import { CHonorRoadSettlementTipPartViewData } from "../View/CHonorRoadSettlementTipPartView.mjs";
import { appInstance } from "../../../../MainApp.mjs";

class CHonorRoadSettlementTipPartLogic extends CPartLogic {
  SetView(cmp) {
    return new CHonorRoadSettlementTipPartView(cmp);
  }
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    const viewData = new CHonorRoadSettlementTipPartViewData();
    if (this.m_startParam instanceof N.UIEventParamDefineNumbers) {
      const openParam = this.m_startParam;
      viewData.isFirstOpen = openParam.tag === -1;
      viewData.is5v5 = openParam.tag === 1;
      viewData.is10v10 = openParam.tag === 2;
      viewData.nowShowGrade = openParam.tag2;
      viewData.oldShowGrade = openParam.tag3;
      viewData.nowStar = openParam.tagUInt;
      viewData.oldStar = openParam.commonUInt32Param1;
    }
    const rewardInfos = N.CHonorRoadSystem.GetCurSeasonRewardInfos();
    let i = 0;
    let count = rewardInfos.Count;
    while (i < count) {
      const rewardInfo = rewardInfos.get_Item(i);
      if (viewData.isFirstOpen) {
        if (!(rewardInfo.rewards.Count > 0)) {
          break;
        }
        viewData.rewardItem = rewardInfo.rewards.get_Item(0);
        break;
      }
      if (viewData.is5v5) {
        const endLogicGrade = N.CLadderSystem.GetLogicGradeByShowGrade(rewardInfo.rank5v5showGrade);
        const curLogicGrade = N.CLadderSystem.GetLogicGradeByShowGrade(viewData.nowShowGrade);
        if (curLogicGrade > endLogicGrade && (i !== (count - 1))) {
          continue;
        }
        if (curLogicGrade === endLogicGrade) {
          if (viewData.nowStar > rewardInfo.rank5v5star) {
            if (i !== (count - 1)) {
              continue;
            }
          }
        }
        viewData.progressStr = N.CTextManager.GetInstance().GetText("HonorRoad_SettlementTip_SubTip", viewData.nowStar.toString(), rewardInfo.rank5v5star.toString());
        if (!(rewardInfo.rewards.Count > 0)) {
          break;
        }
        viewData.rewardItem = rewardInfo.rewards.get_Item(0);
        break;
      }
      i++;
    }
    this.m_view.SetData(viewData);
  }
  DoStop() {
  }
}
export { CHonorRoadSettlementTipPartLogic as default };

