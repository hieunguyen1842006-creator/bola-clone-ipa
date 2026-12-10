/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessLogicBase } from "gameframework";
import CachableBinder from "../../../Util/cachableBinder.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";
import RandomTalentSystem from "../System/RandomTalentSystem.mjs";

class RandomTalentJumpCache {
  constructor() {
    this.leftTypeValue = 0;
    this.selectedTalentId = 0;
  }
}
class CRandomTalentBusinessLogic extends CBusinessLogicBase {
  static SetJumpCache(cache) {
    CRandomTalentBusinessLogic.s_jumpCache = cache;
    bqlog.SGameLog.info(`[Talent] SetJumpCache leftType=${cache.leftTypeValue}, talentId=${cache.selectedTalentId}`);
  }
  static ConsumeJumpCache() {
    const cache = CRandomTalentBusinessLogic.s_jumpCache;
    CRandomTalentBusinessLogic.s_jumpCache = null;
    return cache;
  }
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    bqlog.SGameLog.info("[Talent] DoStart");
    appInstance.AddUIEventListener(305210453, this.OpenForm, this);
    appInstance.RegistSystem(RandomTalentSystem);
    this._onReturnBackToRoomBound = CachableBinder.bind(this.OnReturnBackToRoom, this);
    N.OLDSYS_CUIEventManager.GetInstance().AddUIEventListener(485, this._onReturnBackToRoomBound);
  }
  DoStop() {
    N.OLDSYS_CUIEventManager.GetInstance().RemoveUIEventListener(485, this._onReturnBackToRoomBound);
    appInstance.UnRegistSystem(RandomTalentSystem);
  }
  OpenForm(_uiEvent) {
    bqlog.SGameLog.info("[Talent] OpenForm");
    appInstance.StartLogic(CRandomTalentBusinessLogic.formLogicPath, _uiEvent.m_customizedParams);
  }
  OnReturnBackToRoom(_uiEvent) {
    const hasJumpCache = CRandomTalentBusinessLogic.s_jumpCache !== null;
    if (!hasJumpCache) {
      return;
    }
    const matchingSys = N.CMatchingSystem.GetInstance();
    if (matchingSys.IsMatchSucess) {
      bqlog.SGameLog.info("[Talent] OnReturnBackToRoom, match already succeeded, skip opening talent form");
      CRandomTalentBusinessLogic.s_jumpCache = null;
      return;
    }
    const mapId = matchingSys.CurrentMatchingMapID;
    const mapType = matchingSys.CurrentMatchingMapType;
    const isTalentRoom = N.CRandomTalentsHelper.IsRandomTalentMode(mapId, mapType);
    const isBossRushRoom = N.CMatchingSystem.GetInstance().IsBossRush();
    bqlog.SGameLog.info(`[Talent] OnReturnBackToRoom, isTalentRoom=${isTalentRoom}, isBossRushRoom=${isBossRushRoom},hasJumpCache=${hasJumpCache}`);
    if (!isTalentRoom) {
      if (!isBossRushRoom) {
        CRandomTalentBusinessLogic.s_jumpCache = null;
        return;
      }
    }
    appInstance.StartLogic(CRandomTalentBusinessLogic.formLogicPath);
  }
}
CRandomTalentBusinessLogic.formLogicPath = "InGamePath:JS/GameScripts/GameSystem/RandomTalent/Logic/CRandomTalentFormLogic.mjs";
CRandomTalentBusinessLogic.s_jumpCache = null;
let _default_ = CRandomTalentBusinessLogic;
export { RandomTalentJumpCache };
export { _default_ as default };

