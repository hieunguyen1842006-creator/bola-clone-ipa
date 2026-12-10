/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { Utils } from "../../../Util/Util.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

var enSymbolManagerItemType;
var enSymbolManagerListItemWidgets;
(function (enSymbolManagerItemType) {
  enSymbolManagerItemType.KING_SYMBOL = 0;
  enSymbolManagerItemType[0] = "KING_SYMBOL";
  enSymbolManagerItemType.HONOR_SYMBOL = 1;
  enSymbolManagerItemType[1] = "HONOR_SYMBOL";
  enSymbolManagerItemType.LEGEND_SYMBOL = 2;
  enSymbolManagerItemType[2] = "LEGEND_SYMBOL";
  enSymbolManagerItemType.MAX = 3;
  enSymbolManagerItemType[3] = "MAX";
})(enSymbolManagerItemType || (enSymbolManagerItemType = {}));
(function (enSymbolManagerListItemWidgets) {
  enSymbolManagerListItemWidgets.EN_kingSymbolCell_0 = 0;
  enSymbolManagerListItemWidgets[0] = "EN_kingSymbolCell_0";
  enSymbolManagerListItemWidgets.EN_lblName_1 = 1;
  enSymbolManagerListItemWidgets[1] = "EN_lblName_1";
  enSymbolManagerListItemWidgets.EN_lblNumber_2 = 2;
  enSymbolManagerListItemWidgets[2] = "EN_lblNumber_2";
  enSymbolManagerListItemWidgets.EN_imgBg_3 = 3;
  enSymbolManagerListItemWidgets[3] = "EN_imgBg_3";
  enSymbolManagerListItemWidgets.EN_imgBg_2_4 = 4;
  enSymbolManagerListItemWidgets[4] = "EN_imgBg_2_4";
  enSymbolManagerListItemWidgets.EN_lblName_2_5 = 5;
  enSymbolManagerListItemWidgets[5] = "EN_lblName_2_5";
  enSymbolManagerListItemWidgets.EN_lblNumber_2_6 = 6;
  enSymbolManagerListItemWidgets[6] = "EN_lblNumber_2_6";
  enSymbolManagerListItemWidgets.EN_lblNumberBg_1_7 = 7;
  enSymbolManagerListItemWidgets[7] = "EN_lblNumberBg_1_7";
  enSymbolManagerListItemWidgets.EN_lblNumberBg_2_8 = 8;
  enSymbolManagerListItemWidgets[8] = "EN_lblNumberBg_2_8";
  enSymbolManagerListItemWidgets.EN_SymbolEffect_2_9 = 9;
  enSymbolManagerListItemWidgets[9] = "EN_SymbolEffect_2_9";
  enSymbolManagerListItemWidgets.EN_imgIcon01_10 = 10;
  enSymbolManagerListItemWidgets[10] = "EN_imgIcon01_10";
  enSymbolManagerListItemWidgets.EN_imgIcon02_11 = 11;
  enSymbolManagerListItemWidgets[11] = "EN_imgIcon02_11";
  enSymbolManagerListItemWidgets.EN_imgIcon03_12 = 12;
  enSymbolManagerListItemWidgets[12] = "EN_imgIcon03_12";
  enSymbolManagerListItemWidgets.EN_imgGrayIcon01_13 = 13;
  enSymbolManagerListItemWidgets[13] = "EN_imgGrayIcon01_13";
  enSymbolManagerListItemWidgets.EN_imgGrayIcon02_14 = 14;
  enSymbolManagerListItemWidgets[14] = "EN_imgGrayIcon02_14";
  enSymbolManagerListItemWidgets.EN_imgGrayIcon03_15 = 15;
  enSymbolManagerListItemWidgets[15] = "EN_imgGrayIcon03_15";
})(enSymbolManagerListItemWidgets || (enSymbolManagerListItemWidgets = {}));
class CSymbolManagerListItemData {
  constructor() {
    this.type = enSymbolManagerItemType.MAX;
    this.name = "";
    this.count = 0;
    this.seasonCount = 0;
    this.symbolLevel = 0;
    this.hasCurSeasonSymbol = false;
  }
}
class CSymbolManagerFormViewData {
  constructor() {
    this.listData = [];
  }
}
class CSymbolManagerFormView extends CBusinessViewController {
  constructor() {
    this.listContent = N.UI_BINDING;
  }
  RefreshUI() {
    const listScript = this.listContent.GetComponent(puerts.$typeof(N.CUIListScript));
    if (!listScript) {
      bqlog.SGameLog.error("CSymbolManagerFormView.RefreshUI listScript is null");
      return;
    }
    bqlog.SGameLog.info("CSymbolManagerFormView.RefreshUI this.m_data.listData.length {0}", this.m_data.listData.length);
    listScript.SetElementAmount(this.m_data.listData.length);
    for (let i = 0; i < this.m_data.listData.length; i++) {
      bqlog.SGameLog.info("CSymbolManagerFormView.RefreshUI i {0}", i);
      this.UpdateItem(listScript.GetElemenet(i), i);
    }
  }
  UpdateItem(element, index) {
    bqlog.SGameLog.info("CSymbolManagerFormView.UpdateItem index {0}", index);
    const data = this.m_data.listData[index];
    this.RefreshItemColor(element, data.type);
    const useGoldenBg = this.UseGoldenBackground(data.type);
    N.CUICommonSystem.SetTextContentByKey(element.GetWidget((useGoldenBg ? enSymbolManagerListItemWidgets.EN_lblName_2_5 : enSymbolManagerListItemWidgets.EN_lblName_1)), data.name);
    N.CUICommonSystem.SetTextContent(element.GetWidget((useGoldenBg ? enSymbolManagerListItemWidgets.EN_lblNumber_2_6 : enSymbolManagerListItemWidgets.EN_lblNumber_2)), data.count.toString());
    this.RefreshSymbolIcon(element, data.symbolLevel, data.count);
    this.RefreshSymbolEffect(element, data.symbolLevel, data.count);
    this.RefreshCurSeasonRedDot(element, data);
    const clickParam = Utils.GetUIEventParam(N.UIEventParamDefineNumbers);
    clickParam.tag = index;
    clickParam.tag2 = data.seasonCount;
    N.CUICommonSystem.SetUIEventScriptWithGo(element.gameObject, 2057829574, N.enUIEventType.Click, clickParam);
  }
  RefreshCurSeasonRedDot(element, data) {
    const cellWidget = element.GetWidget(enSymbolManagerListItemWidgets.EN_kingSymbolCell_0);
    if (!cellWidget) {
      bqlog.SGameLog.error("CSymbolManagerFormView.RefreshCurSeasonRedDot cellWidget is null");
      return;
    }
    const viewed = CSymbolManagerFormView.IsCurSeasonRedDotViewed(data.type);
    const showRedDot = data.hasCurSeasonSymbol && (!viewed);
    bqlog.SGameLog.info("CSymbolManagerFormView.RefreshCurSeasonRedDot type {0} hasCurSeasonSymbol {1} viewed {2} showRedDot {3}", data.type, data.hasCurSeasonSymbol, viewed, showRedDot);
    if (showRedDot) {
      N.RedDotManagerSystem.GetInstance().TryShowRedPoint(73, cellWidget);
      return;
    }
    N.RedDotManagerSystem.GetInstance().TryHideRedPoint(73, cellWidget);
  }
  static GetCurSeasonRedDotViewedKey(type) {
    const roleInfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    if (roleInfo == null) {
      return null;
    }
    const seasonId = N.CLadderSystem.GetInstance().curSeasonId;
    return "SymbolMgr_RedDot_Viewed_".concat(roleInfo.playerUllUIDStr, "_", seasonId, "_", type);
  }
  static IsCurSeasonRedDotViewed(type) {
    const key = CSymbolManagerFormView.GetCurSeasonRedDotViewedKey(type);
    if (key == null) {
      return false;
    }
    return U.PlayerPrefs.GetInt(key, 0) !== 0;
  }
  static MarkCurSeasonRedDotViewed(type) {
    const key = CSymbolManagerFormView.GetCurSeasonRedDotViewedKey(type);
    if (key == null) {
      bqlog.SGameLog.error("CSymbolManagerFormView.MarkCurSeasonRedDotViewed roleInfo is null, type {0}", type);
      return;
    }
    bqlog.SGameLog.info("CSymbolManagerFormView.MarkCurSeasonRedDotViewed key {0}", key);
    U.PlayerPrefs.SetInt(key, 1);
  }
  RefreshSymbolEffect(element, symbolLevel, count) {
    const hasSymbol = count > 0;
    const badge50Trans = element.transform.Find("Effect_SymbolMgr_Badge50");
    const badge100Trans = element.transform.Find("Effect_SymbolMgr_Badge100");
    if (badge50Trans) {
      N.CUICommonSystem.SetObjActive(badge50Trans.gameObject, hasSymbol && (symbolLevel === 2));
    } else {
      bqlog.SGameLog.error("CSymbolManagerFormView.RefreshSymbolEffect Effect_SymbolMgr_Badge50 not found");
    }
    if (badge100Trans) {
      N.CUICommonSystem.SetObjActive(badge100Trans.gameObject, hasSymbol && (symbolLevel === 3));
      return;
    }
    bqlog.SGameLog.error("CSymbolManagerFormView.RefreshSymbolEffect Effect_SymbolMgr_Badge100 not found");
  }
  RefreshItemColor(element, type) {
    const useGoldenBg = this.UseGoldenBackground(type);
    N.CUICommonSystem.SetObjActive(element.GetWidget(enSymbolManagerListItemWidgets.EN_imgBg_3), !useGoldenBg);
    N.CUICommonSystem.SetObjActive(element.GetWidget(enSymbolManagerListItemWidgets.EN_imgBg_2_4), useGoldenBg);
    N.CUICommonSystem.SetObjActive(element.GetWidget(enSymbolManagerListItemWidgets.EN_lblName_1), !useGoldenBg);
    N.CUICommonSystem.SetObjActive(element.GetWidget(enSymbolManagerListItemWidgets.EN_lblName_2_5), useGoldenBg);
    N.CUICommonSystem.SetObjActive(element.GetWidget(enSymbolManagerListItemWidgets.EN_lblNumber_2), !useGoldenBg);
    N.CUICommonSystem.SetObjActive(element.GetWidget(enSymbolManagerListItemWidgets.EN_lblNumber_2_6), useGoldenBg);
    N.CUICommonSystem.SetObjActive(element.GetWidget(enSymbolManagerListItemWidgets.EN_lblNumberBg_1_7), false);
    N.CUICommonSystem.SetObjActive(element.GetWidget(enSymbolManagerListItemWidgets.EN_lblNumberBg_2_8), false);
    N.CUICommonSystem.SetObjActive(element.GetWidget(enSymbolManagerListItemWidgets.EN_SymbolEffect_2_9), useGoldenBg);
  }
  UseGoldenBackground(type) {
    return type !== enSymbolManagerItemType.KING_SYMBOL;
  }
  RefreshSymbolIcon(element, symbolLevel, count) {
    N.CUICommonSystem.SetObjActive(element.GetWidget(enSymbolManagerListItemWidgets.EN_imgIcon01_10), symbolLevel == 1 && (count > 0));
    N.CUICommonSystem.SetObjActive(element.GetWidget(enSymbolManagerListItemWidgets.EN_imgIcon02_11), symbolLevel == 2 && (count > 0));
    N.CUICommonSystem.SetObjActive(element.GetWidget(enSymbolManagerListItemWidgets.EN_imgIcon03_12), symbolLevel == 3 && (count > 0));
    N.CUICommonSystem.SetObjActive(element.GetWidget(enSymbolManagerListItemWidgets.EN_imgGrayIcon01_13), symbolLevel == 1 && (count <= 0));
    N.CUICommonSystem.SetObjActive(element.GetWidget(enSymbolManagerListItemWidgets.EN_imgGrayIcon02_14), symbolLevel == 2 && (count <= 0));
    N.CUICommonSystem.SetObjActive(element.GetWidget(enSymbolManagerListItemWidgets.EN_imgGrayIcon03_15), symbolLevel == 3 && (count <= 0));
  }
}
export { enSymbolManagerItemType };
export { CSymbolManagerListItemData };
export { CSymbolManagerFormViewData };
export { CSymbolManagerFormView as default };

