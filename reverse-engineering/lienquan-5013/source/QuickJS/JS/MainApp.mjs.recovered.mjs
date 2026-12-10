/* ===== Module: <prebuilt-mod> ===== */
import { AppManager } from "gameframework";
import { PuertsLogicManager } from "gameframework";
import { PuertsSystemManager } from "gameframework";
import { BaseApp } from "gameframework";
import { PuertsUIEventManager } from "gameframework";
import { GameStateCtrl } from "./GameScripts/GameState/GameStateCtrl.mjs";

class MainApp extends BaseApp {
  constructor() {
    this.m_gameStateManager = new GameStateCtrl();
    this.m_GameInitTaskSeq = 0;
    this.m_GameLogicStartTaskSeq = 0;
  }
  GetGameInitTaskSeq() {
    return this.m_GameInitTaskSeq;
  }
  IsGameInitTaskDone() {
    const state = N.CLobbyTaskManager.GetInstance().GetTaskStateBySeq(this.m_GameInitTaskSeq);
    return state === N.enLobbyTaskState.Done;
  }
  GetGameLogicStartTaskSeq() {
    return this.m_GameLogicStartTaskSeq;
  }
  IsGameLogicStartTaskDone() {
    const state = N.CLobbyTaskManager.GetInstance().GetTaskStateBySeq(this.m_GameLogicStartTaskSeq);
    return state === N.enLobbyTaskState.Done;
  }
  IsIngame() {
    return true;
  }
  GetSystem(T) {
    return this.GetManager(PuertsSystemManager).GetSystem(T);
  }
  RegistSystem(T) {
    return this.GetManager(PuertsSystemManager).RegistSystem(T);
  }
  UnRegistSystem(T) {
    this.GetManager(PuertsSystemManager).UnRegistSystem(T);
  }
  StartLogic(ctr, param) {
    return this.GetManager(PuertsLogicManager).StartLogic(ctr, param);
  }
  StopLogic(logic) {
    this.GetManager(PuertsLogicManager).StopLogic(logic);
  }
  GetLogic(ctr) {
    return this.GetManager(PuertsLogicManager).GetLogic(ctr);
  }
  Init() {
    super.Init();
    this.m_gameStateManager.Init();
  }
  UnInit() {
    super.UnInit();
    this.m_gameStateManager.Clear();
  }
  GetManager(t) {
    return super.GetManager(t);
  }
  AddUIEventListener(eventID, callBack, target) {
    const uiEventMgr = this.GetManager(PuertsUIEventManager);
    if (uiEventMgr) {
      uiEventMgr.AddUIEventListener(eventID, callBack, target);
    }
  }
  RemoveUIEventListener(eventID, callBack, target) {
    const uiEventMgr = this.GetManager(PuertsUIEventManager);
    if (uiEventMgr) {
      uiEventMgr.RemoveUIEventListener(eventID, callBack, target);
    }
  }
  DispatchUIEvent_NoParam(eventID) {
    if (typeof eventID === "string") {
      const uiEventMgr = this.GetManager(PuertsUIEventManager);
      if (uiEventMgr) {
        uiEventMgr.DispatchUIEvent(eventID, N.CUIEventManager.instance.GetUIEvent());
        return;
      }
    }
    N.CUIEventManager.instance.DispatchUIEvent(eventID);
  }
  DispatchUIEvent(eventID, param) {
    if (typeof eventID === "string") {
      const uiEventMgr = this.GetManager(PuertsUIEventManager);
      if (uiEventMgr) {
        const event = N.CUIEventManager.instance.GetUIEvent();
        event.m_customizedParams = param;
        uiEventMgr.DispatchUIEvent(eventID, event);
        return;
      }
    }
    N.CUIEventManager.instance.DispatchUIEvent(eventID, param);
  }
}
export const appInstance = AppManager.GetInstance().RegisteApp(MainApp);

