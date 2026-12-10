/* ===== Module: <prebuilt-mod> ===== */
import { CSharpEventRouterManager } from "gameframework";
import { CUITsViewManager } from "gameframework";
import { PuertsEventRouter } from "gameframework";
import { PuertsGameCommandRouter } from "gameframework";
import { PuertsLogicManager } from "gameframework";
import { PuertsSystemManager } from "gameframework";
import { PuertsTimerManager } from "gameframework";
import { PuertsUIEventManager } from "gameframework";
import { appInstance } from "../MainApp.mjs";
import { GameCommand } from "./Common/EventId.mjs";
import { CUITsPartLogicManager } from "../Manager/CUITsPartLogicManager.mjs";
import CLingBaoWardrobeBusinessLogic from "./GameSystem/LingBao/Business/CLingBaoWardrobeBussinessLogic.mjs";
import CLingBaoHomeFormBusinessLogic from "./GameSystem/LingBao/Business/CLingBaoHomeFormBusinessLogic.mjs";
import CLingBaoSystem from "./GameSystem/LingBao/System/CLingBaoSystem.mjs";
import CLingBaoWardrobeDetailInfoBusinessLogic from "./GameSystem/LingBao/Business/CLingBaoWardrobeDetailInfoBusinessLogic.mjs";
import CLingBaoWardrobeDisplayTipBusinessLogic from "./GameSystem/LingBao/Business/CLingBaoWardrobeDisplayTipBusinessLogic.mjs";
import { bqlog } from "../Plugins/BqLog.mjs";
import CachableBinder from "./Util/cachableBinder.mjs";
import DimensionLogic from "./GameSystem/Dimension/DimensionLogic.mjs";
import CRandomTalentBusinessLogic from "./GameSystem/RandomTalent/Business/CRandomTalentBusinessLogic.mjs";
import SettlementLuckyDrawBusinessLogic from "./GameSystem/SettlementLuckyDraw/SettlementLuckyDrawBusinessLogic.mjs";
import SettlementComplaintByVoiceBusinessLogic from "./GameSystem/SettlementComplaintByVoice/SettlementComplaintByVoiceBusinessLogic.mjs";
import CHonorRoadBusinessLogic from "./GameSystem/HonorRoad/Logic/CHonorRoadBusinessLogic.mjs";
import HeroSelectTransitionBusinessLogic from "./GameSystem/HeroSelectTransition/HeroSelectTransitionBusinessLogic.mjs";

class GameInit {
  static *Start() {
    bqlog.SGameLog.info("GameInit start-----------------------------!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!");
    const scene = N.CLingBaoUtility.GetCurrentScene();
    bqlog.SGameLog.info(`GameInit Start, Current Scene is ${scene}`);
    const isLowMemoryDevice = N.CUICommonSystem.IsLowMemoryDevice();
    bqlog.SGameLog.info(`GameInit Start, IsLowMemoryDevice: ${isLowMemoryDevice}`);
    bqlog.SGameLog.info("GameInit RegistManager Start");
    bqlog.SGameLog.info("GameInit RegistManager Start");
    if (!M.ACTIVITY_MOCK) {
      bqlog.SGameLog.info("GameInit RegistSystem StartGlobLogic");
      bqlog.SGameLog.info("GameInit RegistSystem");
      GameInit.RegistSystem();
      if (N.PandoraSys.instance.IsUseTsOptimize()) {
        appInstance.m_GameLogicStartTaskSeq = N.CLobbyTaskManager.instance.RegistTask(puerts.cs_generator(function* () {
          for (let i = 0; i < GameInit.LogicSet.length; i++) {
            try {
              appInstance.StartLogic(GameInit.LogicSet[i]);
            } catch (e) {
              if (e instanceof Error) {
                bqlog.SGameLog.error(e.message.toString());
              }
            }
            yield null;
          }
        }), CachableBinder.bind(N.NetworkModule.instance.ProcessTsDelayMsg, N.NetworkModule.instance));
        N.PandoraSys.instance.m_GameLogicStartTaskSeq = appInstance.m_GameLogicStartTaskSeq;
        appInstance.m_gameStateManager.ChangeState(N.GameStateCtrl.GetInstance().currentStateName);
        bqlog.SGameLog.info("GameLogicStartTaskSeq:{0}", appInstance.m_GameLogicStartTaskSeq);
      } else {
        yield* GameInit.StartLogic();
      }
    }
  }
  static *StartLogic() {
    for (let i = 0; i < GameInit.LogicSet.length; i++) {
      appInstance.StartLogic(GameInit.LogicSet[i]);
    }
    appInstance.m_gameStateManager.ChangeState(N.GameStateCtrl.GetInstance().currentStateName);
  }
  static RegistManager() {
    appInstance.RegistManager(PuertsLogicManager);
    appInstance.RegistManager(PuertsSystemManager);
    appInstance.RegistManager(PuertsTimerManager);
    appInstance.RegistManager(PuertsEventRouter);
    appInstance.RegistManager(CSharpEventRouterManager);
    appInstance.RegistManager(PuertsUIEventManager);
    appInstance.RegistManager(CUITsPartLogicManager);
    appInstance.RegistManager(CUITsViewManager);
    const router = appInstance.RegistManager(PuertsGameCommandRouter);
    router.AddGameCommandListener(GameCommand.OnGameStateChange, GameInit.OnGameStateChange, GameInit);
  }
  static RegistSystem() {
    appInstance.RegistSystem(CLingBaoSystem);
  }
  static StartGlobLogic() {
    appInstance.m_gameStateManager.ChangeState(CSharp.Assets.Scripts.Framework.GameStateCtrl.GetInstance().currentStateName);
  }
  static OnGameStateChange(arg) {
    appInstance.m_gameStateManager.ChangeState(arg.content);
  }
  static OnCheatCommandInitialize() {
    if (M.SGAME_TEST || (M.UNITY_EDITOR || (CSharp.Assets.Scripts.GameLogic.LobbyMsgHandler.isHostGMAcnt))) {
      bqlog.SGameLog.info("jersay CheatCommandInitialize Begin");
      if (undefined === undefined) {
        const mCheatCommandRegister = undefined.CheatCommandRegister;
      } else {
      }
      mCheatCommandRegister.TotalGMCount = 0;
      if (M.AUTOTEST_PERFORMANCE) {
        try {
          CSharp.Assets.Scripts.GameSystem.JSInterface.ImportSync("InGamePath:JS/GameScripts/Util/CheatCommand/CheatCommand_AutoTest.mjs");
          bqlog.SGameLog.info(`jersay CheatCommandInitialize CheatCommand_AutoTest.mjs End, Total GM Count:${mCheatCommandRegister.TotalGMCount}`);
          return;
        } catch (error) {
          bqlog.SGameLog.error(`import CheatCommand_AutoTest.mjs error: ${error}`);
        }
      }
      try {
        CSharp.Assets.Scripts.GameSystem.JSInterface.ImportSync("InGamePath:JS/GameScripts/Util/CheatCommand/CheatCommand.mjs");
        bqlog.SGameLog.info(`jersay CheatCommandInitialize CheatCommand.mjs End, Total GM Count:${mCheatCommandRegister.TotalGMCount}`);
        return;
      } catch (error) {
        bqlog.SGameLog.error(`import CheatCommand.mjs error: ${error}`);
      }
    }
  }
  static InitAutoTest() {
  }
}
GameInit.LogicSet = [CLingBaoHomeFormBusinessLogic, CLingBaoWardrobeBusinessLogic, CLingBaoWardrobeDetailInfoBusinessLogic, CLingBaoWardrobeDisplayTipBusinessLogic, DimensionLogic, CRandomTalentBusinessLogic, SettlementLuckyDrawBusinessLogic, SettlementComplaintByVoiceBusinessLogic, CHonorRoadBusinessLogic, HeroSelectTransitionBusinessLogic];
export { GameInit };

