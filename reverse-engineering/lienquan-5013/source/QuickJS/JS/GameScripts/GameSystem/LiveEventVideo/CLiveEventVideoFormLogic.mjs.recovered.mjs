/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import CLiveEventVideoFormView from "./CLiveEventVideoFormView.mjs";
import { CLiveEventVideoFormViewData } from "./CLiveEventVideoFormView.mjs";
import { appInstance } from "../../../MainApp.mjs";
import { bqlog } from "../../../Plugins/BqLog.mjs";

class CLiveEventVideoFormLogic extends CFormLogic {
  constructor() {
    this.m_data = new CLiveEventVideoFormViewData();
    this.m_isIntroVideoFinished = false;
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/003_Lobby/Form/Form_Lobby_CountDown_TS.prefab";
  }
  SetView(cmp) {
    return new CLiveEventVideoFormView(cmp);
  }
  DoStart() {
    bqlog.SGameLog.info("[LiveEvent][TSLogic] DoStart");
  }
  DoStop() {
    bqlog.SGameLog.info("[LiveEvent][TSLogic] DoStop");
  }
  OnEnter() {
    this.m_isIntroVideoFinished = false;
    bqlog.SGameLog.info("[LiveEvent][TSLogic] OnEnter");
    if (N.CLiveEventSystem.GetInstance().HasPlayedIntroVideo) {
      bqlog.SGameLog.info("[LiveEvent][TSLogic] OnEnter: HasPlayedIntroVideo=true, stop");
      this.Stop();
      return;
    }
    appInstance.AddUIEventListener(1173399762, this.OnLiveEventVideoEndEvent, this);
    if (!this.m_view) {
      bqlog.SGameLog.info("[LiveEvent][TSLogic] OnEnter: m_view is null, mark finished");
      this.SetIntroVideoFinished(true);
      return;
    }
    this.m_data.isPlayVideo = true;
    this.m_data.useNewVideoComponent = N.ccs.get_settings_value_bool("LobbyLiveEventVideo.UseNewComponent", true);
    this.m_view.SetData(this.m_data);
  }
  OnLeave() {
    bqlog.SGameLog.info("[LiveEvent][TSLogic] OnLeave");
    appInstance.RemoveUIEventListener(1173399762, this.OnLiveEventVideoEndEvent, this);
  }
  OnLiveEventVideoEndEvent(_uiEvent) {
    bqlog.SGameLog.info("[LiveEvent][TSLogic] OnLiveEventVideoEndEvent");
    this.SetIntroVideoFinished(true);
  }
  SetIntroVideoFinished(finished) {
    if (this.m_isIntroVideoFinished === finished) {
      bqlog.SGameLog.info(`[LiveEvent][TSLogic] SetIntroVideoFinished: already ${finished}, skip duplicate`);
      return;
    }
    this.m_isIntroVideoFinished = finished;
    if (finished) {
      N.CLiveEventSystem.GetInstance().FinishIntroVideo();
      this.Stop();
    }
  }
}
export { CLiveEventVideoFormLogic as default };

