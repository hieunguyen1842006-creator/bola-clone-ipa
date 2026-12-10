/* ===== Module: <prebuilt-mod> ===== */
import { BindTsComponent } from "gameframework";
import { CBusinessLogicBase } from "gameframework";
import { CBusinessViewControllerBase } from "gameframework";
import { CFormLogic } from "gameframework";
import { PuertsTimerManager } from "gameframework";
import { UnbindTsComponent } from "gameframework";
import { appInstance } from "../MainApp.mjs";
import TdrDataCfg from "./Tdr/TdrDataCfg.mjs";
import { TDR_DATA_CFG_CSHARP as TdrDataCfgCSharp } from "./Tdr/TdrDataCfg.mjs";
import TdrProtoCfg from "./Tdr/TdrProtoCfg.mjs";
import { bqlog } from "../Plugins/BqLog.mjs";

class KernelLogic extends CBusinessLogicBase {
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    bqlog.SGameLog.info("KernelLogic DoStart");
    CSharp.Assets.Scripts.GameSystem.JSInterface.Init(!CSharp.Assets.Scripts.GameLogic.LobbyLogic.instance.isLogin);
    if (!CSharp.PuertsExt.TdrJs.IS_DISABLE_PANDORA_PUERTS_TDRJS) {
      bqlog.SGameLog.info("KernelLogic DoStart========Load TdrJs");
      CSharp.PuertsExt.TdrJs.LoadTdrJs();
      N.TdrData = N.TdrDataTS;
      N.TdrData.Init(TdrDataCfg, TdrDataCfgCSharp);
      const startTime = new Date().getTime();
      N.TdrData.Load();
      bqlog.SGameLog.info(`Load Databin Cost: ${new Date().getTime() - startTime}ms`);
      N.TdrProto.Init(TdrProtoCfg);
      bqlog.SGameLog.info(`[TDRJS] Metalib Verison Check: tdrdef.bytes:${N.TdrProto.protoMetaLib.version} tdrdef.d.ts:${5504}!!`);
      appInstance.AddEventHandler(N.EventIDNew.PandoraPuerts_OnEnterFight, function () {
        bqlog.SGameLog.info("KernelLogic DoStart========Clear LazyAPI");
        global.puerts.LazyAPI.Clear();
        if (N.CUICommonSystem.IsLowMemoryDevice()) {
          appInstance.GetManager(PuertsTimerManager).AddTimer(100, 1, function () {
            global.CSharp.System.GC.Collect();
            global.CSharp.System.GC.WaitForPendingFinalizers();
            N.JsEnvManager.GetJsEnv().LowMemoryNotification();
          });
        }
      }, this);
    }
  }
  DoStop() {
    CSharp.Assets.Scripts.GameSystem.JSInterface.UnInit();
    if (!CSharp.PuertsExt.TdrJs.IS_DISABLE_PANDORA_PUERTS_TDRJS) {
      N.TdrData.Uninit();
      N.TdrProto.Uninit();
    }
  }
}
class Logic extends CFormLogic {
  GetCurentApp() {
    return appInstance;
  }
  get belongedFormScript() {
    return this.m_view.m_puertProxyView.m_belongedFormScript;
  }
  DoCacheView() {
    super.DoCacheView();
    BindTsComponent(this, this.m_view.m_puertProxyView);
  }
  DoClearViewCache() {
    if (this.m_view) {
      UnbindTsComponent(this, this.m_view.m_puertProxyView);
      super.DoClearViewCache();
    }
  }
  SetView(puertProxyView) {
    return new CBusinessViewControllerBase(puertProxyView);
  }
}
export { KernelLogic as default };
export { Logic };

