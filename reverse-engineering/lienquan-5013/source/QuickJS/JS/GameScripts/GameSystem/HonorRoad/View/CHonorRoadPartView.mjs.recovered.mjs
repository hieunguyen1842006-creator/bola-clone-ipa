/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { CHonorRoadPreviewPartViewData } from "./CHonorRoadPreviewPartView.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";
import { appInstance } from "../../../../MainApp.mjs";

var HonorRoadRewardListElementWidgets;
(function (HonorRoadRewardListElementWidgets) {
  HonorRoadRewardListElementWidgets.EN_Award = 0;
  HonorRoadRewardListElementWidgets[0] = "EN_Award";
  HonorRoadRewardListElementWidgets.EN_itemCell = 1;
  HonorRoadRewardListElementWidgets[1] = "EN_itemCell";
  HonorRoadRewardListElementWidgets.EN_Txt_Number = 2;
  HonorRoadRewardListElementWidgets[2] = "EN_Txt_Number";
  HonorRoadRewardListElementWidgets.EN_Slider = 3;
  HonorRoadRewardListElementWidgets[3] = "EN_Slider";
  HonorRoadRewardListElementWidgets.EN_Img_Star = 4;
  HonorRoadRewardListElementWidgets[4] = "EN_Img_Star";
  HonorRoadRewardListElementWidgets.EN_Awarded = 5;
  HonorRoadRewardListElementWidgets[5] = "EN_Awarded";
  HonorRoadRewardListElementWidgets.EN_Eft_CanGet = 6;
  HonorRoadRewardListElementWidgets[6] = "EN_Eft_CanGet";
  HonorRoadRewardListElementWidgets.EN_Fill_Effect = 7;
  HonorRoadRewardListElementWidgets[7] = "EN_Fill_Effect";
  HonorRoadRewardListElementWidgets.EN_Img_Bg_Yellow = 8;
  HonorRoadRewardListElementWidgets[8] = "EN_Img_Bg_Yellow";
  HonorRoadRewardListElementWidgets.EN_Selected_Yellow = 9;
  HonorRoadRewardListElementWidgets[9] = "EN_Selected_Yellow";
  HonorRoadRewardListElementWidgets.EN_Selected = 10;
  HonorRoadRewardListElementWidgets[10] = "EN_Selected";
  HonorRoadRewardListElementWidgets.EN_Img_ItemBg = 11;
  HonorRoadRewardListElementWidgets[11] = "EN_Img_ItemBg";
  HonorRoadRewardListElementWidgets.EN_Img_Mask = 12;
  HonorRoadRewardListElementWidgets[12] = "EN_Img_Mask";
  HonorRoadRewardListElementWidgets.EN_Img_Mask_Yellow = 13;
  HonorRoadRewardListElementWidgets[13] = "EN_Img_Mask_Yellow";
  HonorRoadRewardListElementWidgets.EN_Eft_CanGet_Big = 14;
  HonorRoadRewardListElementWidgets[14] = "EN_Eft_CanGet_Big";
})(HonorRoadRewardListElementWidgets || (HonorRoadRewardListElementWidgets = {}));
class CHonorRoadPartViewData {
  constructor() {
    this.isSysOpened = false;
    this.rewards = undefined;
    this.previewReward = undefined;
    this.firstPreviewRewardIndex = 0;
    this.curShowGradeType = N.CHonorRoadSystem.enHonorRoadShowGradeType.EN_5V5;
    this.curGradeInfo = undefined;
    this.extraReward = undefined;
    this.max5v5ShowGrade = 0;
    this.max5v5Star = 0;
    this.max10v10ShowGrade = 0;
    this.max10v10Star = 0;
  }
}
class CHonorRoadPartView extends CBusinessViewController {
  constructor() {
    this.pnlPreview = N.UI_BINDING;
    this.pnlBottom = N.UI_BINDING;
    this.progressBar = N.UI_BINDING;
    this.elementCur = N.UI_BINDING;
    this.awardList = N.UI_BINDING;
    this.kingSymbolCell = N.UI_BINDING;
    this.txtNumber = N.UI_BINDING;
    this.rankCon = N.UI_BINDING;
    this.imgStar = N.UI_BINDING;
    this.txtGameType = N.UI_BINDING;
    this.curGradeInfo = N.UI_BINDING;
    this.txtCurStarNumber = N.UI_BINDING;
    this.imgLock = N.UI_BINDING;
    this.imgNotOpen = N.UI_BINDING;
    this.hLayout = N.UI_BINDING;
    this.effectLight = N.UI_BINDING;
    this.rankConParticle = N.UI_BINDING;
  }
  DoBusinessOpen() {
  }
  DoBusinessClose() {
  }
  RefreshUI() {
    bqlog.SGameLog.info("CHonorRoadPartView RefreshUI");
    this.RefreshGradeInfo();
    this.RefreshPreview();
    this.RefreshRewardList();
    this.RefreshExtraReward();
    this.TryPlayFirstEnterFadeInAnim();
  }
  GetFirstEnterFadeInPlayedKey() {
    const seasonId = N.CLadderSystem.GetInstance().curSeasonId;
    return "HonorRoad_FirstEnterFadeIn_Played_".concat(seasonId);
  }
  TryPlayFirstEnterFadeInAnim() {
    const key = this.GetFirstEnterFadeInPlayedKey();
    const value = U.PlayerPrefs.GetInt(key, 0);
    bqlog.SGameLog.info("CHonorRoadPartView TryPlayFirstEnterFadeInAnim key {0} value {1}", key, value);
    if (value !== 0) {
      bqlog.SGameLog.info("CHonorRoadPartView TryPlayFirstEnterFadeInAnim already played, skip, key {0}", key);
      return;
    }
    if (!this.IsWangZheGrade()) {
      bqlog.SGameLog.info("CHonorRoadPartView TryPlayFirstEnterFadeInAnim not king grade, skip, key {0}", key);
      return;
    }
    const animation = this.rankCon.GetComponent(puerts.$typeof(U.Animation));
    if (!animation) {
      bqlog.SGameLog.info("CHonorRoadPartView TryPlayFirstEnterFadeInAnim no Animation on rankCon, key {0}", key);
      return;
    }
    animation.Play("Form_HonorRoad_RankCon");
    U.PlayerPrefs.SetInt(key, 1);
    bqlog.SGameLog.info("CHonorRoadPartView TryPlayFirstEnterFadeInAnim played, key {0}", key);
  }
  RefreshGradeInfo() {
    bqlog.SGameLog.info("CHonorRoadPartView RefreshGradeInfo");
    const isKingGrade = this.IsWangZheGrade();
    const kingShowGrade = N.CLadderSystem.GetGradeDataByLogicGrade(N.CLadderSystem.MAX_BIGRANK_LEVEL).bGrade;
    N.CUICommonSystem.SetObjActive(this.kingSymbolCell, false);
    N.CUICommonSystem.SetObjActive(this.rankConParticle.gameObject, isKingGrade);
    bqlog.SGameLog.info("CHonorRoadPartView RefreshGradeInfo isKingGrade {0}", isKingGrade);
    bqlog.SGameLog.info("CHonorRoadPartView RefreshGradeInfo this.m_data.max5v5Star {0}", this.m_data.max5v5Star);
    if (isKingGrade) {
      if (this.m_data.curShowGradeType === N.CHonorRoadSystem.enHonorRoadShowGradeType.EN_5V5) {
        const iconPath = N.CLadderView.GetRankIconPath(this.m_data.max5v5ShowGrade, 0, false, this.m_data.max5v5Star);
        bqlog.SGameLog.info("CHonorRoadPartView RefreshGradeInfo iconPath {0}", iconPath);
        N.CUICommonSystem.SetObjImage(N.Utility.FindChild(this.rankCon, "ImgRank"), iconPath, this.m_puertProxyView.m_belongedFormScript);
      }
    }
    N.CUICommonSystem.SetObjActive(this.imgStar, true);
    N.CUICommonSystem.SetObjActive(this.imgLock, !isKingGrade);
    N.CUICommonSystem.SetObjActive(this.imgNotOpen, !isKingGrade);
    N.CUICommonSystem.SetObjActive(this.hLayout, isKingGrade);
    N.CUICommonSystem.SetObjActive(this.curGradeInfo, false);
    const canOpenGradeInfo = isKingGrade;
    N.CUICommonSystem.SetUIEventScriptWithGo(this.elementCur, (canOpenGradeInfo ? 798950429 : 0), N.enUIEventType.Click, null);
    if (isKingGrade) {
      if (this.m_data.curShowGradeType === N.CHonorRoadSystem.enHonorRoadShowGradeType.EN_5V5) {
        this.txtGameType.text = N.CTextManager.GetInstance().GetText("HonorRoad_GradeInfo_Title_5V5");
        this.txtNumber.text = this.m_data.max5v5Star.toString();
        const curRank5v5ShowGrade = (this.m_data.curGradeInfo ? this.m_data.curGradeInfo.bRank5v5ShowGrade : 0);
        const curRank5v5Score = (this.m_data.curGradeInfo ? this.m_data.curGradeInfo.dwRank5v5Score : 0);
        const curGradeData = N.CLadderSystem.GetGradeDataByShowGrade(curRank5v5ShowGrade);
        const curBigGrade = (curGradeData ? curGradeData.bBelongBigGrade : 0);
        const isCurKingGrade = !!curGradeData && (N.CLadderSystem.IsKingGradeByBigGrade(curBigGrade));
        const showCurGrade = isCurKingGrade && (this.m_data.max5v5Star !== curRank5v5Score);
        if (showCurGrade) {
          N.CUICommonSystem.SetObjActive(this.curGradeInfo, true);
          this.txtCurStarNumber.text = curRank5v5Score.toString();
        }
      }
      this.TryPlayFirstReachKingAnim();
    }
  }
  GetFirstReachKingAnimPlayedKey() {
    const seasonId = N.CLadderSystem.GetInstance().curSeasonId;
    return "HonorRoad_FirstReachKingAnim_Played_".concat(seasonId);
  }
  TryPlayFirstReachKingAnim() {
    const key = this.GetFirstReachKingAnimPlayedKey();
    const value = U.PlayerPrefs.GetInt(key, 0);
    bqlog.SGameLog.info("CHonorRoadPartView TryPlayFirstReachKingAnim key {0} value {1}", key, value);
    if (value !== 0) {
      bqlog.SGameLog.info("CHonorRoadPartView TryPlayFirstReachKingAnim already played, skip, key {0}", key);
      return;
    }
    const animation = this.rankCon.GetComponent(puerts.$typeof(U.Animation));
    if (!animation) {
      bqlog.SGameLog.info("CHonorRoadPartView TryPlayFirstReachKingAnim no Animation on rankCon, key {0}", key);
      return;
    }
    animation.Play("Form_HonorRoad_RankCon");
    U.PlayerPrefs.SetInt(key, 1);
    bqlog.SGameLog.info("CHonorRoadPartView TryPlayFirstReachKingAnim played, key {0}", key);
  }
  RefreshPreview() {
    const data = new CHonorRoadPreviewPartViewData();
    const rewardInfo = this.m_data.previewReward;
    if (rewardInfo) {
      data.level = rewardInfo.level;
      data.timeText = rewardInfo.timeText;
      data.title = rewardInfo.title;
      data.desc = rewardInfo.desc;
      data.icon = rewardInfo.icon;
      data.previewIcon = rewardInfo.preview;
      data.url = rewardInfo.url;
      data.isVideo = rewardInfo.isVideo;
      data.rank5v5showGrade = rewardInfo.rank5v5showGrade;
      data.rank5v5star = rewardInfo.rank5v5star;
      data.imageRewardType = rewardInfo.imageRewardType;
      data.imageRewardId = rewardInfo.imageRewardId;
      data.state = rewardInfo.state;
      data.rewards = rewardInfo.rewards;
    }
    bqlog.SGameLog.info("startzhou RefreshPreview {0}", typeof this.pnlPreview.GetComponent(puerts.$typeof(N.CUITsComponent)));
    appInstance.SetTsViewData(this.pnlPreview.GetComponent(puerts.$typeof(N.CUITsComponent)), data);
  }
  RefreshRewardList() {
    if (this.awardList === null) {
      bqlog.SGameLog.info("CHonorRoadPartView RefreshRewardList {0}", this.awardList !== null);
      this.awardList.SetElementAmount(this.m_data.rewards?.Count ?? (0));
    }
  }
  MoveFirstUndoneRewardInScrollArea() {
    if (this.m_data.rewards) {
      let index = this.m_data.rewards.Count - 1;
      let i = 0;
      let count = this.m_data.rewards.Count;
      while (i < count) {
        if (this.m_data.rewards.get_Item(i).state === 1) {
          index = i;
          break;
        }
        i++;
      }
      this.awardList.MoveElementInScrollArea(index, true);
      this.awardList.SelectElement(index, false);
    }
  }
  RefreshExtraReward() {
  }
  RefreshRewardListElement(element, data, prev) {
    bqlog.SGameLog.info("CHonorRoadPartView RefreshRewardListElement");
    if (element) {
      if (data) {
        const itemCell = element.GetWidget(HonorRoadRewardListElementWidgets.EN_itemCell);
        if (data.icon) {
          if (data.icon.length > 0) {
            const imgIcon = N.Utility.FindChild(itemCell, "imgIcon");
            if (imgIcon) {
              N.CUICommonSystem.SetObjImage(imgIcon, data.icon, this.m_puertProxyView.m_belongedFormScript);
              N.CUICommonSystem.SetObjActive(imgIcon, true);
              bqlog.SGameLog.info("CHonorRoadPartView RefreshRewardListElement no icon");
            }
          }
        } else {
          bqlog.SGameLog.info("CHonorRoadPartView RefreshRewardListElement no icon");
        }
        N.CUICommonSystem.SetObjActive(N.Utility.FindChild(itemCell, "lblIconCount"), false);
        N.CUICommonSystem.SetObjActive(N.Utility.FindChild(itemCell, "imgExperienceMark"), false);
        const useYellowBg = data.level === 4 || (data.level === 5);
        N.CUICommonSystem.SetObjActive(element.GetWidget(HonorRoadRewardListElementWidgets.EN_Img_Bg_Yellow), useYellowBg);
        N.CUICommonSystem.SetObjActive(element.GetWidget(HonorRoadRewardListElementWidgets.EN_Img_ItemBg), !useYellowBg);
        N.CUICommonSystem.SetObjActive(element.GetWidget(HonorRoadRewardListElementWidgets.EN_Selected), false);
        N.CUICommonSystem.SetObjActive(element.GetWidget(HonorRoadRewardListElementWidgets.EN_Selected_Yellow), false);
        element.m_selectFrontObj = (useYellowBg ? element.GetWidget(HonorRoadRewardListElementWidgets.EN_Selected_Yellow) : element.GetWidget(HonorRoadRewardListElementWidgets.EN_Selected));
        element.SetFrontObjActive(element.GetIndexInBelongedList() === element.GetBelongedList().GetSelectedIndex());
        N.CUICommonSystem.SetObjActive(element.GetWidget(HonorRoadRewardListElementWidgets.EN_Img_Mask), !useYellowBg);
        N.CUICommonSystem.SetObjActive(element.GetWidget(HonorRoadRewardListElementWidgets.EN_Img_Mask_Yellow), useYellowBg);
        N.CUICommonSystem.SetObjActive(element.GetWidget(HonorRoadRewardListElementWidgets.EN_Img_Star), true);
        N.CUICommonSystem.SetTextContent(element.GetWidget(HonorRoadRewardListElementWidgets.EN_Txt_Number), data.rank5v5star.toString());
        N.CUICommonSystem.SetObjActive(element.GetWidget(HonorRoadRewardListElementWidgets.EN_Awarded), data.state === 3);
        N.CUICommonSystem.SetObjActive(element.GetWidget(HonorRoadRewardListElementWidgets.EN_Eft_CanGet), !useYellowBg && (data.state === 2));
        N.CUICommonSystem.SetObjActive(element.GetWidget(HonorRoadRewardListElementWidgets.EN_Eft_CanGet_Big), useYellowBg && (data.state === 2));
        N.CUICommonSystem.SetObjActive(element.GetWidget(HonorRoadRewardListElementWidgets.EN_Fill_Effect), false);
        const sliderGo = element.GetWidget(HonorRoadRewardListElementWidgets.EN_Slider);
        if (sliderGo === null || (sliderGo === undefined)) {
          return;
        }
        const slider = sliderGo.GetComponent(puerts.$typeof(N.CUISliderEventScript));
        if (slider === null || (slider === undefined)) {
          return;
        }
        let sliderValue = 0;
        if (!this.IsWangZheGrade()) {
          sliderValue = 0;
        } else {
          if (data.state === 2 || (data.state === 3)) {
            sliderValue = 1;
          } else {
            if (prev) {
              sliderValue = Math.max(this.m_data.max5v5Star - prev.rank5v5star, 0) / (data.rank5v5star - prev.rank5v5star);
            } else {
              sliderValue = this.m_data.max5v5Star / data.rank5v5star;
            }
            N.CUICommonSystem.SetObjActive(element.GetWidget(HonorRoadRewardListElementWidgets.EN_Fill_Effect), sliderValue > 0 && (sliderValue < 1));
          }
        }
        N.CUISliderExtension.CustomSetValue(slider, sliderValue);
      }
    }
  }
  IsWangZheGrade() {
    const showGrade = this.m_data.max5v5ShowGrade;
    const gradeData = N.CLadderSystem.GetGradeDataByShowGrade(showGrade);
    if (!gradeData) {
      bqlog.SGameLog.info("CHonorRoadPartView IsWangZheGrade gradeData is null, showGrade {0}", showGrade);
      return false;
    }
    const bigGrade = gradeData.bBelongBigGrade;
    bqlog.SGameLog.info("CHonorRoadPartView IsWangZheGrade showGrade {0} bigGrade {1}", showGrade, bigGrade);
    return N.CLadderSystem.IsKingGradeByBigGrade(bigGrade);
  }
  TryShowBubbleTips() {
    if (!this.m_data?.isSysOpened) {
      return;
    }
    const lastGradeType = N.CHonorRoadSystem.GetLastHighestGrade();
    if (lastGradeType !== N.CHonorRoadSystem.enHonorRoadShowGradeType.EN_MAX) {
      if (this.m_data.curShowGradeType !== lastGradeType) {
        N.CUICommonSystem.SetObjActive(this.effectLight, false);
        N.CUICommonSystem.SetObjActive(this.effectLight, true);
      }
    }
  }
  OnVideoResolutionChanged(instanceId, width, height) {
  }
  OnWearItemResourceRsp(itemType, itemId) {
  }
  OnDLCDownloadCompleted(pkgGroupName, isSuccess, errCode) {
  }
  OnRemainTimeOver(uiEvent) {
  }
}
export { CHonorRoadPartViewData };
export { CHonorRoadPartView as default };

