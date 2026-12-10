/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import CLegalSymbolMgrFormView from "../View/CLegalSymbolMgrFormView.mjs";
import { CLegalSymbolMgrFormViewData } from "../View/CLegalSymbolMgrFormView.mjs";
import { CLegalSymbolSeasonItemData } from "../View/CLegalSymbolMgrFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { enSymbolManagerItemType } from "../View/CSymbolManagerFormView.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CLegalSymbolMgrFormLogic extends CFormLogic {
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/166_HonorRoad/Form/Form_LegalSymbolMgr.prefab";
  }
  SetView(cmp) {
    return new CLegalSymbolMgrFormView(cmp);
  }
  OnEnter() {
    bqlog.SGameLog.info("[CLegalSymbolMgrFormLogic] OnEnter");
    this.RegisterEvents();
    let openType = enSymbolManagerItemType.KING_SYMBOL;
    if (this.m_startParam instanceof N.CInteger) {
      openType = this.m_startParam.m_value;
    }
    bqlog.SGameLog.info("[CLegalSymbolMgrFormLogic] openType: {0}", openType);
    const viewData = this.ConstructViewData(openType);
    viewData.type = openType;
    this.m_view.SetData(viewData);
  }
  OnLeave() {
  }
  RegisterEvents() {
    appInstance.AddUIEventListener(-1089545145, this.OnLegalSymbolMgrListItemValidated, this);
  }
  ConstructViewData(type) {
    const viewData = new CLegalSymbolMgrFormViewData();
    viewData.type = type;
    let markSeasons = null;
    switch (type) {
      case enSymbolManagerItemType.KING_SYMBOL:
        markSeasons = N.CHonorRoadSystem.m_historyKingMarkSeasons;
        break;
      case enSymbolManagerItemType.HONOR_SYMBOL:
        markSeasons = N.CHonorRoadSystem.m_historyHonorMarkSeasons;
        break;
      case enSymbolManagerItemType.LEGEND_SYMBOL:
        markSeasons = N.CHonorRoadSystem.m_historyLegendMarkSeasons;
    }
    const seasonCount = (markSeasons ? markSeasons.Count : 0);
    bqlog.SGameLog.info("[CLegalSymbolMgrFormLogic] ConstructViewData type {0} seasonCount {1}", type, seasonCount);
    switch (type) {
      case enSymbolManagerItemType.KING_SYMBOL:
        viewData.totalCount = N.CHonorRoadSystem.m_kingMarkTimes ?? (0);
        break;
      case enSymbolManagerItemType.HONOR_SYMBOL:
        viewData.totalCount = N.CHonorRoadSystem.m_honorMarkTimes ?? (0);
        break;
      case enSymbolManagerItemType.LEGEND_SYMBOL:
        viewData.totalCount = N.CHonorRoadSystem.m_legendMarkTimes ?? (0);
        break;
      default:
        viewData.totalCount = 0;
    }
    bqlog.SGameLog.info("[CLegalSymbolMgrFormLogic] ConstructViewData totalCount {0}", viewData.totalCount);
    let markLevel = 1;
    if (type === enSymbolManagerItemType.LEGEND_SYMBOL) {
      markLevel = 3;
    } else {
      if (type === enSymbolManagerItemType.HONOR_SYMBOL) {
        markLevel = 2;
      }
    }
    const ladderSystem = N.CLadderSystem.GetInstance();
    const historySeasonData = ladderSystem.HistorySeasonData;
    const historySeasonCount = (historySeasonData ? historySeasonData.Count : 0);
    const curSeasonId = ladderSystem.curSeasonId;
    for (let i = 0; i < seasonCount; i++) {
      const seasonInfo = markSeasons.get_Item(i);
      const itemData = new CLegalSymbolSeasonItemData();
      itemData.seasonID = seasonInfo.nSeasonID;
      itemData.seasonName = "";
      itemData.isCurrentSeason = seasonInfo.nSeasonID === curSeasonId;
      itemData.receiveTime = 0;
      itemData.markLevel = markLevel;
      var titleInfo;
      bqlog.SGameLog.info("[CLegalSymbolMgrFormLogic] ConstructViewData isCurrentSeason {0}", itemData.isCurrentSeason);
      bqlog.SGameLog.info("[CLegalSymbolMgrFormLogic] ConstructViewData seasonInfo.nSeasonID {0}", seasonInfo.nSeasonID);
      if (itemData.isCurrentSeason) {
        titleInfo = ladderSystem.GetCurSeasonTitleInfo();
      } else {
        for (let j = 0; j < historySeasonCount; j++) {
          const record = historySeasonData.get_Item(j);
          if (record) {
            if (record.dwSeasonId === seasonInfo.nSeasonID) {
              titleInfo = record.stShowKingTitleInfo;
              break;
            }
          }
        }
      }
      bqlog.SGameLog.info("[CLegalSymbolMgrFormLogic] ConstructViewData seasonInfo.bShowGrade {0}", seasonInfo.bShowGrade);
      bqlog.SGameLog.info("[CLegalSymbolMgrFormLogic] ConstructViewData seasonInfo.nGradeOfScore {0}", seasonInfo.nGradeOfScore);
      bqlog.SGameLog.info("[CLegalSymbolMgrFormLogic] ConstructViewData isCurrentSeason {0} titleInfo matched {1}", itemData.isCurrentSeason, titleInfo !== undefined);
      itemData.title = (titleInfo ? N.CLadderView.GetKingTitleNameByTitleInfo(titleInfo, seasonInfo.nGradeOfScore, 0, seasonInfo.bShowGrade) : "");
      itemData.gradeOfScore = seasonInfo.nGradeOfScore;
      viewData.seasonListData.push(itemData);
    }
    viewData.seasonListData.sort(function (a, b) {
      return b.seasonID - a.seasonID;
    });
    return viewData;
  }
  OnLegalSymbolMgrListItemValidated(uiEvent) {
    if (uiEvent.m_srcMonoScript instanceof N.CUIListElementScript) {
      const element = uiEvent.m_srcMonoScript;
      const index = element.GetIndexInBelongedList();
      this.m_view.RefreshListElement(element, index);
    }
  }
}
export { CLegalSymbolMgrFormLogic as default };

