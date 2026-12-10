/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import CSymbolManagerFormView from "../View/CSymbolManagerFormView.mjs";
import { CSymbolManagerFormViewData } from "../View/CSymbolManagerFormView.mjs";
import { CSymbolManagerListItemData } from "../View/CSymbolManagerFormView.mjs";
import { enSymbolManagerItemType } from "../View/CSymbolManagerFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { Utils } from "../../../Util/Util.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CSymbolManagerFormLogic extends CFormLogic {
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/166_HonorRoad/Form/Form_SymbolMgr.prefab";
  }
  SetView(cmp) {
    return new CSymbolManagerFormView(cmp);
  }
  OnEnter() {
    bqlog.SGameLog.info("CSymbolManagerFormLogic OnEnter");
    N.OLDSYS_CUIEventManager.GetInstance().DispatchUIEvent(35780);
    appInstance.AddUIEventListener(2057829574, this.OpenLegalSymbolMgrForm, this);
    const viewData = new CSymbolManagerFormViewData();
    const kingMarkSeasons = N.CHonorRoadSystem.m_historyKingMarkSeasons;
    const honorMarkSeasons = N.CHonorRoadSystem.m_historyHonorMarkSeasons;
    const legendMarkSeasons = N.CHonorRoadSystem.m_historyLegendMarkSeasons;
    const kingMarkCount = N.CHonorRoadSystem.m_kingMarkTimes ?? (0);
    const honorMarkCount = N.CHonorRoadSystem.m_honorMarkTimes ?? (0);
    const legendMarkCount = N.CHonorRoadSystem.m_legendMarkTimes ?? (0);
    bqlog.SGameLog.info("CSymbolManagerFormLogic OnEnter kingMarkCount {0} honorMarkCount {1} legendMarkCount {2}", kingMarkCount, honorMarkCount, legendMarkCount);
    const curSeasonId = N.CLadderSystem.GetInstance().curSeasonId;
    const hasCurSeasonKing = this.HasCurSeasonMark(kingMarkSeasons, curSeasonId);
    const hasCurSeasonHonor = this.HasCurSeasonMark(honorMarkSeasons, curSeasonId);
    const hasCurSeasonLegend = this.HasCurSeasonMark(legendMarkSeasons, curSeasonId);
    bqlog.SGameLog.info("CSymbolManagerFormLogic OnEnter curSeasonId {0} hasCurSeasonKing {1} hasCurSeasonHonor {2} hasCurSeasonLegend {3}", curSeasonId, hasCurSeasonKing, hasCurSeasonHonor, hasCurSeasonLegend);
    const kingSymbolData = new CSymbolManagerListItemData();
    kingSymbolData.type = enSymbolManagerItemType.KING_SYMBOL;
    kingSymbolData.name = "HonorRoad_LegendMarkText";
    kingSymbolData.count = kingMarkCount;
    kingSymbolData.seasonCount = (kingMarkSeasons ? kingMarkSeasons.Count : 0);
    kingSymbolData.symbolLevel = 1;
    kingSymbolData.hasCurSeasonSymbol = hasCurSeasonKing;
    viewData.listData.push(kingSymbolData);
    const honorSymbolData = new CSymbolManagerListItemData();
    honorSymbolData.type = enSymbolManagerItemType.HONOR_SYMBOL;
    honorSymbolData.name = "HonorRoad_GloryLegendMarkText";
    honorSymbolData.count = honorMarkCount;
    honorSymbolData.seasonCount = (honorMarkSeasons ? honorMarkSeasons.Count : 0);
    honorSymbolData.symbolLevel = 2;
    honorSymbolData.hasCurSeasonSymbol = hasCurSeasonHonor;
    viewData.listData.push(honorSymbolData);
    const legendSymbolData = new CSymbolManagerListItemData();
    legendSymbolData.type = enSymbolManagerItemType.LEGEND_SYMBOL;
    legendSymbolData.name = "HonorRoad_EternalLegendMarkText";
    legendSymbolData.count = legendMarkCount;
    legendSymbolData.seasonCount = (legendMarkSeasons ? legendMarkSeasons.Count : 0);
    legendSymbolData.symbolLevel = 3;
    legendSymbolData.hasCurSeasonSymbol = hasCurSeasonLegend;
    viewData.listData.push(legendSymbolData);
    this.m_view.SetData(viewData);
  }
  OnLeave() {
  }
  HasCurSeasonMark(markSeasons, curSeasonId) {
    if (!markSeasons) {
      return false;
    }
    const count = markSeasons.Count;
    for (let i = 0; i < count; i++) {
      const seasonInfo = markSeasons.get_Item(i);
      if (seasonInfo) {
        if (seasonInfo.nSeasonID === curSeasonId) {
          return true;
        }
      }
    }
    return false;
  }
  OpenLegalSymbolMgrForm(uiEvent) {
    bqlog.SGameLog.info("CSymbolManagerFormLogic OpenLegalSymbolMgrForm");
    if (uiEvent.m_customizedParams instanceof N.UIEventParamDefineNumbers) {
      const itemType = uiEvent.m_customizedParams.tag;
      const symbolCount = uiEvent.m_customizedParams.tag2;
      if (symbolCount <= 0) {
        bqlog.SGameLog.info("CSymbolManagerFormLogic OpenLegalSymbolMgrForm openParam symbolCount <= 0");
        N.CMessageBoxHelper.instance.OpenTips("HonorRoad_Symbol_SymbolCountIsZero", true);
        return;
      }
      CSymbolManagerFormView.MarkCurSeasonRedDotViewed(itemType);
      this.RefreshClickedItemRedDot(itemType);
      const openParam = Utils.GetUIEventParam(N.CInteger);
      openParam.m_value = itemType;
      bqlog.SGameLog.info("CSymbolManagerFormLogic OpenLegalSymbolMgrForm openParam {0}", openParam.m_value);
      appInstance.StartLogic("InGamePath:JS/GameScripts/GameSystem/HonorRoad/Logic/CLegalSymbolMgrFormLogic.mjs", openParam);
    }
  }
  RefreshClickedItemRedDot(itemType) {
    const viewData = this.m_view?.m_data;
    if (!viewData) {
      return;
    }
    for (let i = 0; i < viewData.listData.length; i++) {
      if (viewData.listData[i].type === itemType) {
        viewData.listData[i].hasCurSeasonSymbol = false;
        break;
      }
    }
    this.m_view.RefreshUI();
  }
}
export { CSymbolManagerFormLogic as default };

