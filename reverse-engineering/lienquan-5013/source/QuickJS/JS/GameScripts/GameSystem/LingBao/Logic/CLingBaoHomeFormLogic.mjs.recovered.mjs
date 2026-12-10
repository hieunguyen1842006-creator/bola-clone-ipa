/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import CLingBaoHomeFormView from "../View/CLingBaoHomeFormView.mjs";
import { CLingBaoHomeFormViewData } from "../View/CLingBaoHomeFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import CLingBaoSystem from "../System/CLingBaoSystem.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CLingBaoHomeFormLogic extends CFormLogic {
  constructor() {
    this.m_data = new CLingBaoHomeFormViewData();
    this.m_lingBaoSys = undefined;
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/164_LingBao/LingBaoHome/Form/Form_LingBaoHome.prefab";
  }
  SetView(cmp) {
    return new CLingBaoHomeFormView(cmp);
  }
  DoStart() {
    N.CSoundManager.GetInstance().LoadBank("SP_UI_3", N.CSoundManager.BankType.Lobby);
    bqlog.SGameLog.info("[CLingBaoHomeFormLogic] DoStart");
  }
  DoStop() {
  }
  OnEnter() {
    bqlog.SGameLog.info("[CLingBaoHomeFormLogic] OnEnter");
    N.CSoundManager.GetInstance().PostEvent("Play_G111_LingBaoLobby_LobbyMusic");
    this.m_lingBaoSys = appInstance.GetSystem(CLingBaoSystem);
    const isLingbaoMiniGameOnline = N.ccs.get_settings_value_bool("LingBao_Game_IsOnline", true);
    this.m_data.IsMiniGameOnline = isLingbaoMiniGameOnline;
    appInstance.AddUIEventListener(-1976330018, this.OnFormEnter, this);
    appInstance.AddUIEventListener(1957789661, this.OnLingbaoHomeClose, this);
    appInstance.AddEventHandler1(N.EventIDNew.LINGBAO_SET_CUSTOM_OUTFIT_RESPONED, this.OnGetSaveResult, this, CSharp.System.Int32);
    if (this.m_lingBaoSys) {
      this.m_data.IsWardrobeHasNew = this.m_lingBaoSys.IsLingBaoWardrobeHasNewThings();
    }
    this.m_view.SetData(this.m_data);
  }
  OnLeave() {
    N.CSoundManager.GetInstance().PostEvent("Stop_G111_LingBaoLobby_LobbyMusic");
    appInstance.RemoveUIEventListener(-1976330018, this.OnFormEnter, this);
    appInstance.RemoveUIEventListener(1957789661, this.OnLingbaoHomeClose, this);
    appInstance.RemoveEventHandler1(N.EventIDNew.LINGBAO_SET_CUSTOM_OUTFIT_RESPONED, this.OnGetSaveResult, this, CSharp.System.Int32);
  }
  OnFormEnter(_uiEvent) {
    if (this.m_lingBaoSys) {
      this.m_data.IsWardrobeHasNew = this.m_lingBaoSys.IsLingBaoWardrobeHasNewThings();
    }
    this.m_view.SetData(this.m_data);
  }
  OnLingbaoHomeClose(_uiEvent) {
    bqlog.SGameLog.info("[LingBao] OnLingbaoHomeClose");
    this.Stop();
  }
  OnGetSaveResult(_res) {
    const modeData = N.CLingBaoUtility.GetCurrentLingBaoModeData(0);
    if (modeData) {
      if (modeData.m_SacredAnimalInteractPartLogic) {
        const m_sacredAnimalSysytem = N.CSacredAnimalSystem.GetInstance();
        const showData = m_sacredAnimalSysytem.GetSelfLingBaoShowData();
        if (showData) {
          modeData.m_SacredAnimalInteractPartLogic.SetAppearanceData(showData);
          return;
        }
      }
    }
    if (this.m_formScript?.IsHided() === false) {
      N.CUIEventManager.GetInstance().DispatchUIEvent(-1976330018);
    }
  }
  RefreshCatchphraseUI() {
    this.m_view.RefreshCatchphraseUI();
  }
}
export { CLingBaoHomeFormLogic as default };

