/* ===== Module: <prebuilt-mod> ===== */
import Debug from "./Kernel/debug.mjs";
import { appInstance } from "./MainApp.mjs";
import { bqlog } from "./Plugins/BqLog.mjs";
import { CSharpEventRouterManager } from "gameframework";
import { CUITsViewManager } from "gameframework";
import { PuertsEventRouter } from "gameframework";
import { PuertsGameCommandRouter } from "gameframework";
import { PuertsLogicManager } from "gameframework";
import { PuertsSystemManager } from "gameframework";
import { PuertsTimerManager } from "gameframework";
import { PuertsUIEventManager } from "gameframework";
import { CUITsPartLogicManager } from "./Manager/CUITsPartLogicManager.mjs";
import { GameCommand } from "./GameScripts/Common/EventId.mjs";
import KernelLogic from "./Kernel/KernelLogic.mjs";
import LobbyBackdropBusinessLogic from "./GameScripts/GameSystem/LobbyBackdrop/LobbyBackdropBusinessLogic.mjs";
import CLingBaoBeforeLobbyBusinessLogic from "./GameScripts/GameSystem/LingBao/Business/CLingBaoBeforeLobbyBusinessLogic.mjs";
import CLingBaoNewbieBussinessLogic from "./GameScripts/GameSystem/LingBao/Business/CLingBaoNewbieBussinessLogic.mjs";
import CLiveEventVideoBusinessLogic from "./GameScripts/GameSystem/LiveEventVideo/CLiveEventVideoBusinessLogic.mjs";
import CSuperSaturdayBusinessLogic from "./GameScripts/GameSystem/SuperSaturday/Logic/CSuperSaturdayBusinessLogic.mjs";

function main() {
  if (M.UNITY_EDITOR) {
    Debug.Setup();
  }
  bqlog.SGameLog.info("bqlogts main start");
  try {
    puerts.$extension(CSharp.UnityEngine.GameObject, CSharp.GameObjectExtension);
  } catch (e) {
    bqlog.SGameLog.error("bqlogts main puerts.$extension error: {0}", e);
  }
  if (CSharp.PuertsExt.TdrJs.JS_DURING_STEP_LOAD) {
    CSharp.com.tencent.pandora.CSharpInterface.GetPxRoot().StartCoroutine(puerts.cs_generator(function* () {
      yield null;
      if (undefined === undefined) {
        const mGameInit = undefined.GameInit;
      } else {
      }
      yield null;
      mGameInit.Start();
      yield null;
    }));
    bqlog.SGameLog.info("[Main] JS_DURING_STEP_LOAD:{0}", CSharp.PuertsExt.TdrJs.JS_DURING_STEP_LOAD);
    return;
  }
  CSharp.Assets.Scripts.GameSystem.JSInterface.Init(!CSharp.Assets.Scripts.GameLogic.LobbyLogic.instance.isLogin);
  UGC.appInstance = appInstance;
  RegistManager();
  if (N.PandoraSys.instance.IsUseTsOptimize()) {
    N.CLobbyTaskManager.instance.RemoveTaskInQue(N.PandoraSys.instance.m_GameInitTaskSeq);
    N.CLobbyTaskManager.instance.RemoveTaskInQue(N.PandoraSys.instance.m_GameLogicStartTaskSeq);
    N.PandoraSys.instance.m_GameInitTaskSeq = 0;
    N.PandoraSys.instance.m_GameLogicStartTaskSeq = 0;
    appInstance.m_GameInitTaskSeq = N.CLobbyTaskManager.instance.RegistTask(OnGameInitStart);
    N.PandoraSys.instance.m_GameInitTaskSeq = appInstance.m_GameInitTaskSeq;
    bqlog.SGameLog.info("ts maininit, seq:{0}", appInstance.m_GameInitTaskSeq);
    return;
  }
  const {GameInit} = N.importSync("InGamePath:JS/GameScripts/GameInit.mjs");
  for (const _it of GameInit.Start()) {
  }
  bqlog.SGameLog.info("[Main] JS_DURING_STEP_LOAD:{0}", CSharp.PuertsExt.TdrJs.JS_DURING_STEP_LOAD);
}
function RegistManager() {
  appInstance.RegistManager(PuertsLogicManager);
  appInstance.RegistManager(PuertsSystemManager);
  appInstance.RegistManager(PuertsTimerManager);
  appInstance.RegistManager(PuertsEventRouter);
  appInstance.RegistManager(CSharpEventRouterManager);
  appInstance.RegistManager(PuertsUIEventManager);
  appInstance.RegistManager(CUITsPartLogicManager);
  appInstance.RegistManager(CUITsViewManager);
  const router = appInstance.RegistManager(PuertsGameCommandRouter);
  router.AddGameCommandListener(GameCommand.OnGameStateChange, OnGameStateChange);
  appInstance.StartLogic(KernelLogic);
  appInstance.StartLogic(LobbyBackdropBusinessLogic);
  appInstance.StartLogic(CLingBaoBeforeLobbyBusinessLogic);
  appInstance.StartLogic(CLingBaoNewbieBussinessLogic);
  appInstance.StartLogic(CLiveEventVideoBusinessLogic);
  appInstance.StartLogic(CSuperSaturdayBusinessLogic);
}
function OnGameStateChange(arg) {
  appInstance.m_gameStateManager.ChangeState(arg.content);
}
function OnGameInitStart() {
  if (undefined === undefined) {
    const mGameInit = undefined.GameInit;
  } else {
  }
  for (const _it of mGameInit.Start()) {
  }
}
if (M.UNITY_EDITOR) {
  M.G_LOG_LEVEL = -2;
} else {
  M.G_LOG_LEVEL = (M.SGAME_TEST && (!M.AUTOTEST_PERFORMANCE) || (M.FORCE_LOG) ? 0 : 3);
}
if (typeof window === "undefined") {
  global.window = global;
  global.onerror = function () {
    console.warn("unsupport function call: window.onError");
  };
  global.addEventListener = function () {
    console.warn("unsupport function call: window.addEventListener");
  };
}
main();

