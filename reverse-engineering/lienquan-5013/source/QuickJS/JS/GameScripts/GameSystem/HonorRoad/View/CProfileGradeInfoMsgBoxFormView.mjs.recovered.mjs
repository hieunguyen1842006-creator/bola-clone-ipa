/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

var enProfileGradeType;
var enListElementWidgets;
(function (enProfileGradeType) {
  enProfileGradeType.FiveV5CurrentSeason = 1;
  enProfileGradeType[1] = "FiveV5CurrentSeason";
  enProfileGradeType.FiveV5HistorySeason = 2;
  enProfileGradeType[2] = "FiveV5HistorySeason";
  enProfileGradeType.LegendMark = 3;
  enProfileGradeType[3] = "LegendMark";
  enProfileGradeType.GloryLegendMark = 4;
  enProfileGradeType[4] = "GloryLegendMark";
  enProfileGradeType.EternalLegendMark = 5;
  enProfileGradeType[5] = "EternalLegendMark";
  enProfileGradeType.ChampionMatch = 6;
  enProfileGradeType[6] = "ChampionMatch";
})(enProfileGradeType || (enProfileGradeType = {}));
(function (enListElementWidgets) {
  enListElementWidgets.EN_Rank_0 = 0;
  enListElementWidgets[0] = "EN_Rank_0";
  enListElementWidgets.EN_HisRank_1 = 1;
  enListElementWidgets[1] = "EN_HisRank_1";
  enListElementWidgets.EN_LegendMark_2 = 2;
  enListElementWidgets[2] = "EN_LegendMark_2";
  enListElementWidgets.EN_GloryLegendMark_3 = 3;
  enListElementWidgets[3] = "EN_GloryLegendMark_3";
  enListElementWidgets.EN_EternalLegendMark_4 = 4;
  enListElementWidgets[4] = "EN_EternalLegendMark_4";
  enListElementWidgets.EN_ChampionMatchMark_5 = 5;
  enListElementWidgets[5] = "EN_ChampionMatchMark_5";
  enListElementWidgets.EN_Toggle_6 = 6;
  enListElementWidgets[6] = "EN_Toggle_6";
  enListElementWidgets.EN_Img_Select_7 = 7;
  enListElementWidgets[7] = "EN_Img_Select_7";
  enListElementWidgets.EN_Line_8 = 8;
  enListElementWidgets[8] = "EN_Line_8";
})(enListElementWidgets || (enListElementWidgets = {}));
class CProfileGradeInfoMsgBoxFormViewData {
  constructor() {
    this.mask = 0;
  }
}
const MAX_SELECT_COUNT = 4;
class CProfileGradeInfoMsgBoxFormView extends CBusinessViewController {
  constructor() {
    this.list = N.UI_BINDING;
    this.txtTips = N.UI_BINDING;
    this.btnConfirm = N.UI_BINDING;
    this.gradeTypeList = [enProfileGradeType.FiveV5CurrentSeason, enProfileGradeType.FiveV5HistorySeason, enProfileGradeType.LegendMark, enProfileGradeType.GloryLegendMark, enProfileGradeType.EternalLegendMark, enProfileGradeType.ChampionMatch];
  }
  RefreshUI() {
    bqlog.SGameLog.info("[CProfileGradeInfoMsgBoxFormView] RefreshUI");
    const listCount = this.gradeTypeList.length;
    bqlog.SGameLog.info("[CProfileGradeInfoMsgBoxFormView] listCount {0}", listCount);
    this.list.SetElementAmount(listCount);
    for (let i = 0; i < listCount; i++) {
      const element = this.list.GetElemenet(i);
      const gradeType = this.gradeTypeList[i];
      this.SetupListElement(element, gradeType, i, listCount);
    }
    this.RefreshToggleState();
  }
  OnToggleValueChanged(toggleIndex, isOn) {
    bqlog.SGameLog.info("[CProfileGradeInfoMsgBoxFormView] OnToggleValueChanged {0} {1}", toggleIndex, isOn);
    N.CSoundManager.GetInstance().PostUIEvent("UI_hall_click");
    const gradeType = this.gradeTypeList[toggleIndex];
    if (gradeType === undefined) {
      return;
    }
    const maskRef = puerts.$ref(this.m_data.mask);
    if (isOn) {
      N.Utility.UpdateMask(maskRef, gradeType);
    } else {
      N.Utility.RemoveMask(maskRef, gradeType);
    }
    this.m_data.mask = puerts.$unref(maskRef);
    bqlog.SGameLog.info("[CProfileGradeInfoMsgBoxFormView] OnToggleValueChanged mask {0}", this.m_data.mask);
    const element = this.list.GetElemenet(toggleIndex);
    N.CUICommonSystem.SetObjActive(element.GetWidget(enListElementWidgets.EN_Img_Select_7), isOn);
    this.RefreshTipsAndConfirmBtn();
  }
  ReportShowMarkSetting() {
    const {mask} = this.m_data;
    N.TLogReportMgr.instance.ReportCustomEvent(5172, mask);
    bqlog.SGameLog.info("[CProfileGradeInfoMsgBoxFormView] report set show symbol, mask {0}", mask);
  }
  RefreshToggleState() {
    const listCount = this.gradeTypeList.length;
    for (let i = 0; i < listCount; i++) {
      const element = this.list.GetElemenet(i);
      const gradeType = this.gradeTypeList[i];
      const isOn = N.Utility.CheckMask(this.m_data.mask, gradeType);
      const toggleScript = element.GetWidget(enListElementWidgets.EN_Toggle_6).GetComponent(puerts.$typeof(N.CUIToggleEventScript));
      if (toggleScript) {
        toggleScript.isOn = isOn;
      }
      N.CUICommonSystem.SetObjActive(element.GetWidget(enListElementWidgets.EN_Img_Select_7), isOn);
    }
    this.RefreshTipsAndConfirmBtn();
  }
  GetSelectCount() {
    let count = 0;
    for (const gradeType of this.gradeTypeList) {
      if (!(N.Utility.CheckMask(this.m_data.mask, gradeType))) {
        continue;
      }
      count += 1;
    }
    bqlog.SGameLog.info("[CProfileGradeInfoMsgBoxFormView] GetSelectCount {0}", count);
    return count;
  }
  RefreshTipsAndConfirmBtn() {
    const selectCount = this.GetSelectCount();
    const isValid = selectCount >= 3 && (selectCount <= MAX_SELECT_COUNT);
    this.txtTips.CustomSetActive(!isValid);
    if (!isValid) {
      N.CUICommonSystem.SetTextContentByKey(this.txtTips, (selectCount < 3 ? "ProfileGradeInfoMsgBox_Less" : "ProfileGradeInfoMsgBox_More"));
    }
    const btn = this.btnConfirm.GetComponent(puerts.$typeof(U.UI.Button));
    if (btn) {
      btn.interactable = true;
      const image = this.btnConfirm.GetComponent(puerts.$typeof(U.UI.Image));
      if (image) {
        image.color = (isValid ? new U.Color(1, 1, 1, 1) : new U.Color(0, 0, 0, 1));
      }
    }
    const eventScript = N.CUICommonSystem.GetUIEventScript(this.btnConfirm);
    if (eventScript) {
      eventScript.enabled = isValid;
    }
  }
  SetupListElement(element, gradeType, index, totalCount) {
    bqlog.SGameLog.info("[CProfileGradeInfoMsgBoxFormView] SetupListElement {0} {1} {2}", index, gradeType, totalCount);
    switch (gradeType) {
      case enProfileGradeType.FiveV5CurrentSeason:
        this.SetRank5v5(element.GetWidget(enListElementWidgets.EN_Rank_0));
        break;
      case enProfileGradeType.FiveV5HistorySeason:
        this.SetHisRank5v5(element.GetWidget(enListElementWidgets.EN_HisRank_1));
        break;
      case enProfileGradeType.LegendMark:
        this.SetLegendMark(element.GetWidget(enListElementWidgets.EN_LegendMark_2));
        break;
      case enProfileGradeType.GloryLegendMark:
        this.SetGloryLegendMark(element.GetWidget(enListElementWidgets.EN_GloryLegendMark_3));
        break;
      case enProfileGradeType.EternalLegendMark:
        this.SetEternalLegendMark(element.GetWidget(enListElementWidgets.EN_EternalLegendMark_4));
        break;
      case enProfileGradeType.ChampionMatch:
        this.SetChampionMatch(element.GetWidget(enListElementWidgets.EN_ChampionMatchMark_5));
    }
    N.CUICommonSystem.SetObjActive(element.GetWidget(enListElementWidgets.EN_Line_8), index !== (totalCount - 1));
  }
  SetRank5v5(root) {
    bqlog.SGameLog.info("[CProfileGradeInfoMsgBoxFormView] SetRank5v5");
    const masterRoleInfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    const max5v5ShowGrade = masterRoleInfo?.m_rankSeasonHighestShowGrade ?? (0);
    const currentRankDetail = N.CLadderSystem.GetInstance().GetCurrentRankDetail();
    const max5v5Star = (currentRankDetail === null ? currentRankDetail.iMaxScoreInSeasonOnMaxRank : 0);
    const hasRank = max5v5ShowGrade > 0;
    const imgRank = N.Utility.FindChild(root, "ImgRank");
    const noRank = N.Utility.FindChild(root, "NoRank");
    N.CUICommonSystem.SetObjActive(imgRank, hasRank);
    N.CUICommonSystem.SetObjActive(noRank, !hasRank);
    if (hasRank) {
      const iconPath = N.CLadderView.GetRankIconPath(max5v5ShowGrade, 0, false, max5v5Star);
      N.CUICommonSystem.SetObjImage(imgRank, iconPath, this.m_puertProxyView.m_belongedFormScript);
    }
    const textObj = N.Utility.FindChild(root, "Text");
    N.CUICommonSystem.SetTextContentByKey(textObj, "HonorRoad_CurrentRankText");
    root.CustomSetActive(true);
  }
  SetHisRank5v5(root) {
    bqlog.SGameLog.info("[CProfileGradeInfoMsgBoxFormView] SetHisRank5v5");
    const masterRoleInfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    const hisShowGrade = masterRoleInfo?.m_rankHistoryHighestShowGrade ?? (0);
    const hisScore = masterRoleInfo?.m_rankHistoryHighestScore ?? (0);
    const hasRank = hisShowGrade > 0;
    const imgRank = N.Utility.FindChild(root, "ImgRank");
    const noRank = N.Utility.FindChild(root, "NoRank");
    N.CUICommonSystem.SetObjActive(imgRank, hasRank);
    N.CUICommonSystem.SetObjActive(noRank, !hasRank);
    if (hasRank) {
      const iconPath = N.CLadderView.GetRankIconPath(hisShowGrade, 0, false, hisScore);
      N.CUICommonSystem.SetObjImage(imgRank, iconPath, this.m_puertProxyView.m_belongedFormScript);
    }
    const textObj = N.Utility.FindChild(root, "Text");
    N.CUICommonSystem.SetTextContentByKey(textObj, "HonorRoad_HistoryRankText");
    root.CustomSetActive(true);
  }
  SetLegendMark(root) {
    bqlog.SGameLog.info("[CProfileGradeInfoMsgBoxFormView] SetLegendMark");
    N.CUICommonSystem.SetTextContentByKey(N.Utility.FindChild(root, "Text"), "HonorRoad_LegendMarkText");
    const count = N.CHonorRoadSystem.m_kingMarkTimes ?? (0);
    const hasMark = count > 0;
    this.RefreshSymbolIcon(root, hasMark);
    this.RefreshSymbolNum(root, count);
    root.CustomSetActive(true);
  }
  SetGloryLegendMark(root) {
    bqlog.SGameLog.info("[CProfileGradeInfoMsgBoxFormView] SetGloryLegendMark");
    N.CUICommonSystem.SetTextContentByKey(N.Utility.FindChild(root, "Text"), "HonorRoad_GloryLegendMarkText");
    const count = N.CHonorRoadSystem.m_honorMarkTimes ?? (0);
    const hasMark = count > 0;
    this.RefreshSymbolIcon(root, hasMark);
    this.RefreshSymbolNum(root, count);
    root.CustomSetActive(true);
  }
  SetEternalLegendMark(root) {
    bqlog.SGameLog.info("[CProfileGradeInfoMsgBoxFormView] SetEternalLegendMark");
    N.CUICommonSystem.SetTextContentByKey(N.Utility.FindChild(root, "Text"), "HonorRoad_EternalLegendMarkText");
    const count = N.CHonorRoadSystem.m_legendMarkTimes ?? (0);
    const hasMark = count > 0;
    this.RefreshSymbolIcon(root, hasMark);
    this.RefreshSymbolNum(root, count);
    root.CustomSetActive(true);
  }
  ToRomanNumeral(number) {
    if (number === 0) {
      return "";
    }
    if (number >= 50) {
      return "L" + this.ToRomanNumeral(number - 50);
    }
    if (number >= 40) {
      return "XL" + this.ToRomanNumeral(number - 40);
    }
    if (number >= 10) {
      return "X" + this.ToRomanNumeral(number - 10);
    }
    if (number >= 9) {
      return "IX" + this.ToRomanNumeral(number - 9);
    }
    if (number >= 5) {
      return "V" + this.ToRomanNumeral(number - 5);
    }
    if (number >= 4) {
      return "IV" + this.ToRomanNumeral(number - 4);
    }
    if (number >= 1) {
      return "I" + this.ToRomanNumeral(number - 1);
    }
    return "";
  }
  RefreshSymbolNum(root, count) {
    const cell = N.Utility.FindChild(root, "nokingSymbolCell");
    if (!cell) {
      bqlog.SGameLog.error("[CProfileGradeInfoMsgBoxFormView] RefreshSymbolNum nokingSymbolCell not found");
      return;
    }
    const numObj = N.Utility.FindChild(root, "Num");
    if (!numObj) {
      bqlog.SGameLog.error("[CProfileGradeInfoMsgBoxFormView] RefreshSymbolNum Num not found");
      return;
    }
    const show = count > 0;
    N.CUICommonSystem.SetObjActive(numObj, show);
    if (show) {
      N.CUICommonSystem.SetTextContent(numObj, this.ToRomanNumeral(count));
    }
  }
  RefreshSymbolIcon(root, hasMark) {
    const cell = N.Utility.FindChild(root, "nokingSymbolCell");
    if (!cell) {
      bqlog.SGameLog.error("[CProfileGradeInfoMsgBoxFormView] RefreshSymbolIcon nokingSymbolCell not found");
      return;
    }
    N.CUICommonSystem.SetObjActive(N.Utility.FindChild(cell, "imgIcon"), hasMark);
    N.CUICommonSystem.SetObjActive(N.Utility.FindChild(cell, "imgIcon_Gray"), !hasMark);
  }
  SetChampionMatch(root) {
    bqlog.SGameLog.info("[CProfileGradeInfoMsgBoxFormView] SetChampionMatch");
    const masterRoleInfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    const championCount = masterRoleInfo?.mMiniRaceCurrentSeasonInfo.championCount ?? (0);
    bqlog.SGameLog.info("[CProfileGradeInfoMsgBoxFormView] SetChampionMatch championCount {0}", championCount);
    N.CUICommonSystem.SetTextContentByKey(N.Utility.FindChild(root, "Text"), "HonorRoad_ChampionMatchText");
    const hasMark = championCount > 0;
    N.CUICommonSystem.SetObjActive(N.Utility.FindChild(root, "MasterMark/Icon01"), hasMark);
    N.CUICommonSystem.SetObjActive(N.Utility.FindChild(root, "MasterMark/Icon02"), !hasMark);
    root.CustomSetActive(true);
  }
}
export { CProfileGradeInfoMsgBoxFormViewData };
export { CProfileGradeInfoMsgBoxFormView as default };

