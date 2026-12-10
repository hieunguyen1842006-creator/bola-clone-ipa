/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { enSymbolManagerItemType } from "./CSymbolManagerFormView.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

var enListElementSeasonInfoWidgets;
class CLegalSymbolSeasonItemData {
  constructor() {
    this.isCurrentSeason = false;
    this.seasonID = 0;
    this.seasonName = "";
    this.title = "";
    this.markLevel = 0;
    this.receiveTime = 0;
    this.gradeOfScore = 0;
  }
}
(function (enListElementSeasonInfoWidgets) {
  enListElementSeasonInfoWidgets.EN_Img_NowSeason = 0;
  enListElementSeasonInfoWidgets[0] = "EN_Img_NowSeason";
  enListElementSeasonInfoWidgets.EN_kingSymbolCell = 1;
  enListElementSeasonInfoWidgets[1] = "EN_kingSymbolCell";
  enListElementSeasonInfoWidgets.EN_lblTitle = 2;
  enListElementSeasonInfoWidgets[2] = "EN_lblTitle";
  enListElementSeasonInfoWidgets.EN_Txt_Season = 3;
  enListElementSeasonInfoWidgets[3] = "EN_Txt_Season";
  enListElementSeasonInfoWidgets.EN_Year = 4;
  enListElementSeasonInfoWidgets[4] = "EN_Year";
  enListElementSeasonInfoWidgets.EN_Txt_StartSeason = 5;
  enListElementSeasonInfoWidgets[5] = "EN_Txt_StartSeason";
  enListElementSeasonInfoWidgets.EN_Txt_EndSeason = 6;
  enListElementSeasonInfoWidgets[6] = "EN_Txt_EndSeason";
  enListElementSeasonInfoWidgets.EN_Line_1 = 7;
  enListElementSeasonInfoWidgets[7] = "EN_Line_1";
  enListElementSeasonInfoWidgets.EN_Line_2 = 8;
  enListElementSeasonInfoWidgets[8] = "EN_Line_2";
  enListElementSeasonInfoWidgets.EN_imgBG_1 = 9;
  enListElementSeasonInfoWidgets[9] = "EN_imgBG_1";
  enListElementSeasonInfoWidgets.EN_imgBG_2 = 10;
  enListElementSeasonInfoWidgets[10] = "EN_imgBG_2";
  enListElementSeasonInfoWidgets.EN_Txt_YearName = 11;
  enListElementSeasonInfoWidgets[11] = "EN_Txt_YearName";
  enListElementSeasonInfoWidgets.EN_Img_NowSeason_2 = 12;
  enListElementSeasonInfoWidgets[12] = "EN_Img_NowSeason_2";
  enListElementSeasonInfoWidgets.EN_Img_NotNowSeason_1 = 13;
  enListElementSeasonInfoWidgets[13] = "EN_Img_NotNowSeason_1";
  enListElementSeasonInfoWidgets.EN_Img_NotNowSeason_2 = 14;
  enListElementSeasonInfoWidgets[14] = "EN_Img_NotNowSeason_2";
  enListElementSeasonInfoWidgets.EN_HonorSymbolCell = 15;
  enListElementSeasonInfoWidgets[15] = "EN_HonorSymbolCell";
  enListElementSeasonInfoWidgets.EN_LegandSymbolCell = 16;
  enListElementSeasonInfoWidgets[16] = "EN_LegandSymbolCell";
  enListElementSeasonInfoWidgets.EN_Txt_Seasontime = 17;
  enListElementSeasonInfoWidgets[17] = "EN_Txt_Seasontime";
  enListElementSeasonInfoWidgets.EN_Txt_starNum = 18;
  enListElementSeasonInfoWidgets[18] = "EN_Txt_starNum";
  enListElementSeasonInfoWidgets.EN_Txt_Season01 = 19;
  enListElementSeasonInfoWidgets[19] = "EN_Txt_Season01";
  enListElementSeasonInfoWidgets.EN_Txt_Seasontime02 = 20;
  enListElementSeasonInfoWidgets[20] = "EN_Txt_Seasontime02";
})(enListElementSeasonInfoWidgets || (enListElementSeasonInfoWidgets = {}));
class CLegalSymbolMgrFormViewData {
  constructor() {
    this.type = enSymbolManagerItemType.KING_SYMBOL;
    this.seasonListData = [];
    this.totalCount = 0;
  }
}
class CLegalSymbolMgrFormView extends CBusinessViewController {
  constructor() {
    this.txtTitle = N.UI_BINDING;
    this.totalElement = N.UI_BINDING;
    this.totalSymbolCell = N.UI_BINDING;
    this.totalName = N.UI_BINDING;
    this.totalNumber = N.UI_BINDING;
    this.listContent = N.UI_BINDING;
    this.totalName2 = N.UI_BINDING;
    this.totalNumber2 = N.UI_BINDING;
    this.totalBg = N.UI_BINDING;
    this.totalBg2 = N.UI_BINDING;
    this.totalNumberBg = N.UI_BINDING;
    this.totalNumberBg2 = N.UI_BINDING;
    this.lblTitle2 = N.UI_BINDING;
    this.imgIcon1 = N.UI_BINDING;
    this.imgIcon2 = N.UI_BINDING;
    this.imgIcon3 = N.UI_BINDING;
  }
  RefreshUI() {
    this.RefreshTopPanel();
    this.RefreshTotalElement();
    this.RefreshSymbolList();
  }
  RefreshListElement(element, index) {
    if (!element || (index < 0)) {
      return;
    }
    const data = this.m_data.seasonListData[index];
    this.RefreshSeasonListElement(element, data);
    this.RefreshListElementColor(element);
  }
  RefreshListElementColor(element) {
    const useGoldenBg = this.UseGoldenBackground(this.m_data.type);
    const root = N.Utility.FindChild(element.gameObject, "SeasonInfo");
    const uiPanel = root.GetComponent(puerts.$typeof(N.CUIPanel));
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_Line_1), !useGoldenBg);
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_Line_2), useGoldenBg);
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_imgBG_1), !useGoldenBg);
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_imgBG_2), useGoldenBg);
  }
  RefreshSeasonListElement(element, data) {
    const useGoldenBg = this.UseGoldenBackground(this.m_data.type);
    const root = N.Utility.FindChild(element.gameObject, "SeasonInfo");
    const uiPanel = root.GetComponent(puerts.$typeof(N.CUIPanel));
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_Txt_YearName), false);
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_Img_NowSeason), false);
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_Img_NowSeason_2), false);
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_Img_NotNowSeason_1), false);
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_Img_NotNowSeason_2), false);
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_kingSymbolCell), this.m_data.type === enSymbolManagerItemType.KING_SYMBOL);
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_HonorSymbolCell), this.m_data.type === enSymbolManagerItemType.HONOR_SYMBOL);
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_LegandSymbolCell), this.m_data.type === enSymbolManagerItemType.LEGEND_SYMBOL);
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_lblTitle), this.m_data.type !== enSymbolManagerItemType.KING_SYMBOL);
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_Year), false);
    const isKingSymbol = this.m_data.type === enSymbolManagerItemType.KING_SYMBOL;
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_Txt_Season), isKingSymbol);
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_Txt_Seasontime), isKingSymbol);
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_Txt_Season01), !isKingSymbol);
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_Txt_Seasontime02), !isKingSymbol);
    bqlog.SGameLog.info("CLegalSymbolMgrFormView.RefreshSeasonListElement data.title {0}", data.title);
    N.CUICommonSystem.SetTextContent(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_lblTitle), data.title);
    let seasonShowId = data.seasonID;
    const seasonConf = N.CLadderSystem.GetSeasonConf(data.seasonID);
    let seasonTimeText = "";
    if (seasonConf) {
      seasonShowId = seasonConf.dwShowSeasonId;
      const startDate = N.Utility.ConvertFromUnixTimestamp(Number(seasonConf.ullStartTime));
      const endDate = N.Utility.ConvertFromUnixTimestamp(Number(seasonConf.ullEndTime));
      const startStr = N.Utility.DateTimeFormatString(startDate, N.Utility.enDTFormate.DATE);
      const endStr = N.Utility.DateTimeFormatString(endDate, N.Utility.enDTFormate.DATE);
      seasonTimeText = `${startStr}--${endStr}`;
    }
    const seasonTextWidget = uiPanel.GetWidget((isKingSymbol ? enListElementSeasonInfoWidgets.EN_Txt_Season : enListElementSeasonInfoWidgets.EN_Txt_Season01));
    const seasonTimeWidget = uiPanel.GetWidget((isKingSymbol ? enListElementSeasonInfoWidgets.EN_Txt_Seasontime : enListElementSeasonInfoWidgets.EN_Txt_Seasontime02));
    N.CUICommonSystem.SetTextContent(seasonTextWidget, `S${seasonShowId}`);
    N.CUICommonSystem.SetTextContent(seasonTimeWidget, seasonTimeText);
    N.CUICommonSystem.SetObjActive(uiPanel.GetWidget(enListElementSeasonInfoWidgets.EN_Txt_starNum), false);
  }
  GetRuleKey() {
    switch (this.m_data.type) {
      case enSymbolManagerItemType.KING_SYMBOL:
        return 157;
      case enSymbolManagerItemType.HONOR_SYMBOL:
        return 533;
      default:
        return 0;
    }
  }
  RefreshTopPanel() {
  }
  RefreshTotalElement() {
    const useGoldenBg = this.UseGoldenBackground(this.m_data.type);
    N.CUICommonSystem.SetObjActive(this.totalBg, !useGoldenBg);
    N.CUICommonSystem.SetObjActive(this.totalBg2, useGoldenBg);
    N.CUICommonSystem.SetObjActive(this.totalName, !useGoldenBg);
    N.CUICommonSystem.SetObjActive(this.totalName2, useGoldenBg);
    N.CUICommonSystem.SetObjActive(this.totalNumber, !useGoldenBg);
    N.CUICommonSystem.SetObjActive(this.totalNumber2, useGoldenBg);
    N.CUICommonSystem.SetObjActive(this.totalNumberBg, false);
    N.CUICommonSystem.SetObjActive(this.totalNumberBg2, false);
    const total = this.m_data.totalCount;
    bqlog.SGameLog.info("CLegalSymbolMgrFormView.RefreshTotalElement total {0}", total);
    N.CUICommonSystem.SetTextContent((useGoldenBg ? this.totalNumber2 : this.totalNumber), total.toString());
    N.CUICommonSystem.SetTextContentByKey((useGoldenBg ? this.totalName2 : this.totalName), `SymbolManager_ItemName_${this.m_data.type}`);
    N.CUICommonSystem.SetObjActive(this.imgIcon1.gameObject, this.m_data.type === enSymbolManagerItemType.KING_SYMBOL);
    N.CUICommonSystem.SetObjActive(this.imgIcon2.gameObject, this.m_data.type === enSymbolManagerItemType.HONOR_SYMBOL);
    N.CUICommonSystem.SetObjActive(this.imgIcon3.gameObject, this.m_data.type === enSymbolManagerItemType.LEGEND_SYMBOL);
  }
  RefreshSymbolList() {
    this.listContent.SetElementAmount(this.m_data.seasonListData.length);
  }
  UseGoldenBackground(type) {
    return type !== enSymbolManagerItemType.KING_SYMBOL;
  }
}
export { CLegalSymbolSeasonItemData };
export { CLegalSymbolMgrFormViewData };
export { CLegalSymbolMgrFormView as default };

