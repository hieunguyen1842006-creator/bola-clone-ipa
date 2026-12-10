/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { appInstance } from "../../../MainApp.mjs";
import CachableBinder from "../../Util/cachableBinder.mjs";
import { bqlog } from "../../../Plugins/BqLog.mjs";

class CLiveEventVideoFormViewData {
  constructor() {
    this.autoFinishTime = 19;
    this.isPlayVideo = true;
    this.useNewVideoComponent = true;
  }
}
class CLiveEventVideoFormView extends CBusinessViewController {
  constructor() {
    this.videoLobbyFadein = N.UI_BINDING;
    this.closeButton = N.UI_BINDING;
    this.videoLobbyFadeinNew = N.UI_BINDING;
    this.m_isPlayingIntroVideo = false;
    this.m_useNewVideoComponent = true;
    this.m_showSkipBtnTimerSeq = 0;
    this.m_autoFinishTimerSeq = 0;
  }
  DoBusinessOpen() {
    this.RemoveAutoFinishTimer();
    this.RemoveShowSkipBtnTimer();
    this.m_isPlayingIntroVideo = false;
    this.m_useNewVideoComponent = true;
    appInstance.AddUIEventListener(2016068712, this.OnSkipBtnClickEvent, this);
  }
  DoBusinessClose() {
    this.StopIntroVideo();
    appInstance.RemoveUIEventListener(2016068712, this.OnSkipBtnClickEvent, this);
  }
  RefreshUI() {
    if (!this.m_data || (!this.m_data.isPlayVideo)) {
      bqlog.SGameLog.info("[LiveEvent][TSView] RefreshUI: skip (data null or isPlayVideo false)");
      return;
    }
    this.PlayIntroVideo();
  }
  PlayIntroVideo() {
    if (this.m_isPlayingIntroVideo) {
      return;
    }
    this.m_useNewVideoComponent = (this.m_data ? this.m_data.useNewVideoComponent : true);
    bqlog.SGameLog.info(`[LiveEvent][TSView] PlayIntroVideo: useNewVideoComponent=${this.m_useNewVideoComponent}`);
    if (this.m_useNewVideoComponent) {
      this.PlayIntroVideoByNew();
      return;
    }
    this.PlayIntroVideoByOld();
  }
  PlayIntroVideoByNew() {
    if (!this.videoLobbyFadeinNew) {
      bqlog.SGameLog.info("[LiveEvent][TSView] PlayIntroVideoByNew: player is null, dispatch finished");
      this.DispatchIntroVideoFinished();
      return;
    }
    N.CUICommonSystem.SetObjActive(this.videoLobbyFadeinNew.gameObject, true);
    N.CUICommonSystem.SetObjActive(this.videoLobbyFadein.gameObject, false);
    N.CUICommonSystem.SetObjActive(this.closeButton.gameObject, false);
    if (!this.videoLobbyFadeinNew.GetFirstVideoSettingPath()) {
      this.videoLobbyFadeinNew.SetFirstVideoPath("Anniversary10LiveEvent/Anniversary10LiveEventMovie.mp4", 1);
    }
    this.videoLobbyFadeinNew.SetVideoPlayerEndUIEvent(1173399762);
    this.StartShowSkipBtnTimer();
    this.StartAutoFinishTimer();
    this.m_isPlayingIntroVideo = true;
    this.videoLobbyFadeinNew.Play(true);
  }
  PlayIntroVideoByOld() {
    if (!this.videoLobbyFadein) {
      bqlog.SGameLog.info("[LiveEvent][TSView] PlayIntroVideoByOld: player is null, dispatch finished");
      this.DispatchIntroVideoFinished();
      return;
    }
    N.CUICommonSystem.SetObjActive(this.videoLobbyFadein.gameObject, true);
    N.CUICommonSystem.SetObjActive(this.videoLobbyFadeinNew.gameObject, false);
    N.CUICommonSystem.SetObjActive(this.closeButton.gameObject, false);
    const listener = new N.CLiveEventVideoStateListener();
    this.videoLobbyFadein.SetPlayerStateListener(listener);
    this.StartShowSkipBtnTimer();
    this.StartAutoFinishTimer();
    listener.m_isPlaying = true;
    this.m_isPlayingIntroVideo = true;
    this.videoLobbyFadein.Play();
  }
  StopIntroVideo() {
    this.RemoveAutoFinishTimer();
    this.RemoveShowSkipBtnTimer();
    const wasPlaying = this.m_isPlayingIntroVideo;
    this.m_isPlayingIntroVideo = false;
    if (this.videoLobbyFadeinNew) {
      this.videoLobbyFadeinNew.SetVideoPlayerEndUIEvent(0);
      if (wasPlaying) {
        this.videoLobbyFadeinNew.Stop();
      }
      N.CUICommonSystem.SetObjActive(this.videoLobbyFadeinNew.gameObject, false);
    }
    if (this.videoLobbyFadein) {
      this.videoLobbyFadein.SetPlayerStateListener(null);
      if (wasPlaying) {
        this.videoLobbyFadein.Stop();
      }
      N.CUICommonSystem.SetObjActive(this.videoLobbyFadein.gameObject, false);
    }
    if (this.closeButton) {
      N.CUICommonSystem.SetObjActive(this.closeButton.gameObject, false);
    }
  }
  StartShowSkipBtnTimer() {
    this.RemoveShowSkipBtnTimer();
    this.m_showSkipBtnTimerSeq = N.CTimerManager.GetInstance().AddTimer(3 * 1000, 1, CachableBinder.bind(this.OnShowSkipBtnTimeout, this));
  }
  RemoveShowSkipBtnTimer() {
    if (this.m_showSkipBtnTimerSeq !== 0) {
      N.CTimerManager.GetInstance().RemoveTimer(this.m_showSkipBtnTimerSeq);
      this.m_showSkipBtnTimerSeq = 0;
    }
  }
  OnShowSkipBtnTimeout() {
    this.m_showSkipBtnTimerSeq = 0;
    if (this.m_isPlayingIntroVideo) {
      N.CUICommonSystem.SetObjActive(this.closeButton.gameObject, true);
    }
  }
  OnSkipBtnClickEvent(_uiEvent) {
    if (!this.m_isPlayingIntroVideo) {
      return;
    }
    bqlog.SGameLog.info("[LiveEvent][TSView] OnSkipBtnClickEvent: user skip");
    this.StopIntroVideo();
    this.DispatchIntroVideoFinished();
  }
  StartAutoFinishTimer() {
    this.RemoveAutoFinishTimer();
    const autoFinishTime = (this.m_data ? this.m_data.autoFinishTime : 14);
    this.m_autoFinishTimerSeq = N.CTimerManager.GetInstance().AddTimer(autoFinishTime * 1000, 1, CachableBinder.bind(this.OnAutoFinishFlow, this));
  }
  RemoveAutoFinishTimer() {
    if (this.m_autoFinishTimerSeq !== 0) {
      N.CTimerManager.GetInstance().RemoveTimer(this.m_autoFinishTimerSeq);
      this.m_autoFinishTimerSeq = 0;
    }
  }
  OnAutoFinishFlow() {
    this.m_autoFinishTimerSeq = 0;
    if (!this.m_isPlayingIntroVideo) {
      return;
    }
    bqlog.SGameLog.info("[LiveEvent][TSView] 兜底时间到达，视频未正常结束，强制完成");
    this.StopIntroVideo();
    this.DispatchIntroVideoFinished();
  }
  DispatchIntroVideoFinished() {
    bqlog.SGameLog.info("[LiveEvent][TSView] DispatchIntroVideoFinished");
    N.CUIEventManager.GetInstance().DispatchUIEvent(1173399762);
  }
}
export { CLiveEventVideoFormViewData };
export { CLiveEventVideoFormView as default };

