/* ===== Module: <prebuilt-mod> ===== */
import { CPartLogic } from "gameframework";
import CHonorRoadPartView from "../View/CHonorRoadPartView.mjs";
import { CHonorRoadPartViewData } from "../View/CHonorRoadPartView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { Utils } from "../../../Util/Util.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CHonorRoadPartLogic extends CPartLogic {
  SetView(cmp) {
    return new CHonorRoadPartView(cmp);
  }
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    appInstance.AddEventHandler(N.EventID.HonorRoadInfoUpdated, this.OnHonorRoadInfoUpdated, this);
    appInstance.AddEventHandler(N.EventID.HonorRoadExtraRewardInfoUpdated, this.OnHonorRoadExtraRewardInfoUpdated, this);
    appInstance.AddUIEventListener(-440067435, this.OnRewardListElementValidated, this);
    appInstance.AddUIEventListener(-781163189, this.OnExtraRewardItemClicked, this);
    appInstance.AddUIEventListener(-1546602050, this.OnRewardListSelected, this);
    appInstance.AddUIEventListener(107511346, this.OnUsingToggleChanged, this);
    appInstance.AddUIEventListener(707874778, this.OnGoToCardBackBtnClicked, this);
    appInstance.AddUIEventListener(42107, this.OnVideoResolutionChanged, this);
    appInstance.AddUIEventListener(1083041379, this.OnRemainTimeOver, this);
    Utils.TsAddEventListener("HonorRoadPreviewNameCardSkin", this.OnPreviewNameCardSkin, this);
    this.RefreshUI();
    this.m_view.MoveFirstUndoneRewardInScrollArea();
    this.m_view.TryShowBubbleTips();
    const viewData = this.m_view.m_data;
    N.CHonorRoadSystem.SetLastHighestGrade(viewData.curShowGradeType);
  }
  DoStop() {
    Utils.TsRemoveEventListener("HonorRoadPreviewNameCardSkin", this.OnPreviewNameCardSkin, this);
  }
  RefreshUI() {
    bqlog.SGameLog.info("[CHonorRoadPartLogic] RefreshUI");
    const sys = N.CHonorRoadSystem;
    const rewards = sys.GetCurSeasonRewardInfos();
    let viewData = this.m_view.m_data;
    if (viewData === null || (viewData === undefined)) {
      viewData = new CHonorRoadPartViewData();
    }
    viewData.isSysOpened = sys.IsOpened;
    viewData.rewards = rewards;
    if (viewData.previewReward === undefined) {
      let i = 0;
      let count = rewards.Count;
      while (i < count) {
        if (rewards.get_Item(i).state === 1) {
          continue;
        }
        if (i === (count - 1)) {
          viewData.previewReward = rewards.get_Item(i);
          viewData.firstPreviewRewardIndex = i;
          break;
        }
        i++;
      }
    }
    if (viewData.isSysOpened) {
      viewData.curGradeInfo = sys.curGradeInfo;
    } else {
      const ri = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
      viewData.curGradeInfo = new CSharp.CSProtocol.CSDT_SEASON_HONOR_ROAD_GRADE_INFO();
      viewData.curGradeInfo.bRank5v5ShowGrade = ri.m_rankShowGrade;
      viewData.curGradeInfo.dwRank5v5Score = ri.m_rankScore;
    }
    const masterRoleInfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    viewData.max5v5ShowGrade = masterRoleInfo?.m_rankSeasonHighestShowGrade ?? (0);
    const currentRankDetail = N.CLadderSystem.GetInstance().GetCurrentRankDetail();
    if (currentRankDetail != null) {
      viewData.max5v5Star = currentRankDetail.iMaxScoreInSeasonOnMaxRank;
    }
    viewData.max10v10ShowGrade = 0;
    viewData.max10v10Star = 0;
    viewData.curShowGradeType = N.CHonorRoadSystem.enHonorRoadShowGradeType.EN_5V5;
    this.m_view.SetData(viewData);
  }
  OnHonorRoadInfoUpdated() {
    this.RefreshUI();
  }
  OnHonorRoadExtraRewardInfoUpdated() {
  }
  OnRewardListElementValidated(uiEvent) {
    if (uiEvent.m_srcWidgetScript instanceof N.CUIListElementScript) {
      const element = uiEvent.m_srcWidgetScript;
      const index = element.GetIndexInBelongedList();
      bqlog.SGameLog.info("[CHonorRoadPartLogic] OnRewardListElementValidated {0}", index);
      bqlog.SGameLog.info("[CHonorRoadPartLogic] OnRewardListElementValidated1 {0}", this.m_view.m_data.rewards.get_Item(index));
      this.m_view.RefreshRewardListElement(element, this.m_view.m_data.rewards.get_Item(index), (index > 0 ? this.m_view.m_data.rewards.get_Item(index - 1) : null));
    }
  }
  OnExtraRewardItemClicked(uiEvent) {
    if (uiEvent.m_customizedParams instanceof N.CHonorRoadRewardInfo) {
      const data = uiEvent.m_customizedParams;
    }
  }
  OnRewardListSelected(uiEvent) {
    if (uiEvent.m_srcMonoScript instanceof N.CUIListScript) {
      const listScript = uiEvent.m_srcMonoScript;
      const index = listScript.GetSelectedIndex();
      bqlog.SGameLog.info("[CHonorRoadPartLogic] OnRewardListSelected {0}", index);
      const viewData = this.m_view.m_data;
      const rewardInfo = viewData.rewards?.get_Item(index);
      if (viewData.previewReward !== rewardInfo) {
        viewData.previewReward = rewardInfo;
        this.m_view.RefreshPreview();
      }
    }
  }
  OnPreviewNameCardSkin(data) {
  }
  OnUsingToggleChanged(uiEvent) {
    if (uiEvent.m_srcMonoScript instanceof N.CUIToggleEventScript) {
      const toggleScript = uiEvent.m_srcMonoScript;
      const toUse = toggleScript.isOn;
      N.CUICommonSystem.SetObjImage(toggleScript.gameObject, (toUse ? `${N.CUIStaticVarsHelper.s_SystemRes_Dir}166_HonorRoad/Sprite/HonorRoad_Bg_Tog_01.prefab` : `${N.CUIStaticVarsHelper.s_SystemRes_Dir}166_HonorRoad/Sprite/HonorRoad_Bg_Tog_01_Off.prefab`), toggleScript.m_belongedFormScript);
      const useable = (uiEvent.m_customizedParams instanceof N.CUseable ? uiEvent.m_customizedParams : undefined);
    }
  }
  OnVideoResolutionChanged(uiEvent) {
    if (uiEvent.m_customizedParams instanceof N.VideoEvent) {
      const videoEvent = uiEvent.m_customizedParams;
      this.m_view.OnVideoResolutionChanged(videoEvent.m_instanceID, videoEvent.m_arg1, videoEvent.m_arg2);
    }
  }
  OnDLCDownloadCompleted(pkgGroupName, isSuccess, errCode) {
    this.m_view.OnDLCDownloadCompleted(pkgGroupName, isSuccess, errCode);
  }
  OnRemainTimeOver(uiEvent) {
    this.m_view.OnRemainTimeOver(uiEvent);
  }
  OnGoToCardBackBtnClicked(_uiEvent) {
    const previewReward = this.m_view.m_data?.previewReward;
    if (!previewReward) {
      return;
    }
    const isCardBack = previewReward.imageRewardType === N.ResDataMacros.RES_HONOR_ROAD_REWARDS_IMAGE_TYPE_CARD_BACK;
    if (!isCardBack) {
      return;
    }
    bqlog.SGameLog.info("[CHonorRoadPartLogic] OnGoToCardBackBtnClicked imageRewardId: {0}", previewReward.imageRewardId);
    const key = `HonorRoad_GoToCardBack_Clicked_${previewReward.imageRewardId}`;
    U.PlayerPrefs.SetInt(key, 1);
    this.m_view.RefreshPreview();
  }
}
export { CHonorRoadPartLogic as default };

