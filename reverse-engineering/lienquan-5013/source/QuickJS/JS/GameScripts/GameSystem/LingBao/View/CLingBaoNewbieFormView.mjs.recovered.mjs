/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import CachableBinder from "../../../Util/cachableBinder.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CLingBaoNewbieFormViewData {
  constructor() {
    this.isLowDevice = false;
    this.video1Time = 7;
    this.intereactDelaytime = 7;
    this.intereactAutoClickDelaytime = 5;
    this.autoFinishTime = 14;
    this.isPlayVideo = true;
  }
}
class CLingBaoNewbieFormView extends CBusinessViewController {
  constructor() {
    this.videoBg = N.UI_BINDING;
    this.pPT = N.UI_BINDING;
    this.intereactArea = N.UI_BINDING;
    this.videoBg2 = N.UI_BINDING;
    this.videoWords = N.UI_BINDING;
    this.firstFrameImage1 = N.UI_BINDING;
    this.firstFrameImage2 = N.UI_BINDING;
    this.m_IntereactAreaTimerSeq = 0;
    this.m_IntereactAreaAutoClickTimerSeq = 0;
    this.m_videoWordsTimeSeq = 0;
    this.m_pptAmount = 0;
    this.m_curPptIndex = 0;
    this.m_finish = false;
    this.m_processBeginFired = false;
    this.m_autoFinishTimeSeq = 0;
  }
  DoBusinessOpen() {
    bqlog.SGameLog.info("[CLingBaoNewbieFormView] DoBusinessOpen");
    appInstance.AddUIEventListener(1625995433, this.OnProcessBegin, this);
    appInstance.AddUIEventListener(912163180, this.OnIntereactAreaClick, this);
    this.m_pptAmount = this.pPT.Length;
  }
  DoBusinessClose() {
    N.CTimerManager.GetInstance().RemoveTimer(this.m_IntereactAreaAutoClickTimerSeq);
    N.CTimerManager.GetInstance().RemoveTimer(this.m_IntereactAreaTimerSeq);
    N.CTimerManager.GetInstance().RemoveTimer(this.m_autoFinishTimeSeq);
    N.CTimerManager.GetInstance().RemoveTimer(this.m_videoWordsTimeSeq);
    appInstance.RemoveUIEventListener(1625995433, this.OnProcessBegin, this);
    appInstance.RemoveUIEventListener(912163180, this.OnIntereactAreaClick, this);
  }
  RefreshUI() {
    bqlog.SGameLog.info("[CLingBaoNewbieFormView]RefreshUI version5 ");
    N.CUICommonSystem.SetObjActive(this.videoBg.gameObject, false);
    N.CUICommonSystem.SetObjActive(this.videoBg2.gameObject, false);
    N.CUICommonSystem.SetObjActive(this.intereactArea.gameObject, false);
    N.CUICommonSystem.SetObjActive(this.videoWords.gameObject, false);
    if (!this.m_data.isLowDevice) {
      bqlog.SGameLog.info("[CLingBaoNewbieFormView]非低端设备，播放视频模式");
      N.CUICommonSystem.SetObjActive(this.videoBg.gameObject, true);
      N.CUICommonSystem.SetObjActive(this.videoBg2.gameObject, true);
      const videoUIData = new N.CLingBaoNewbieVideoUIData();
      videoUIData.FirstFrameImage1 = this.firstFrameImage1;
      videoUIData.FirstFrameImage2 = this.firstFrameImage2;
      const video1Listener = new N.CLingBaoNewbieVideo1StateListener(videoUIData);
      const video2Listener = new N.CLingBaoNewbieVideo2StateListener(videoUIData);
      this.videoBg.SetPlayerStateListener(video1Listener);
      this.videoBg2.SetPlayerStateListener(video2Listener);
      this.videoBg.Play();
      N.CUICommonSystem.SetObjActive(this.videoWords.gameObject, true);
      this.m_autoFinishTimeSeq = N.CTimerManager.GetInstance().AddTimer(this.m_data.autoFinishTime * 1000, 1, CachableBinder.bind(this.AutoFinishFlow, this));
      return;
    }
    bqlog.SGameLog.info("[CLingBaoNewbieFormView]RefreshUI lowdevice");
    N.CUICommonSystem.SetObjActive(this.intereactArea.gameObject, true);
    if (this.m_curPptIndex < this.m_pptAmount) {
      this.pPT.get_Item(this.m_curPptIndex).SetActive(true);
      this.m_curPptIndex = this.m_curPptIndex + 1;
    }
    this.m_IntereactAreaTimerSeq = N.CTimerManager.GetInstance().AddTimer(10 * 1000, this.m_pptAmount, CachableBinder.bind(this.OnPPtTimeUP, this));
  }
  OnPPtTimeUP() {
    N.CUIEventManager.GetInstance().DispatchUIEvent(912163180);
  }
  OnProcessBegin(_uiEvent) {
    if (this.m_processBeginFired) {
      bqlog.SGameLog.info("[CLingBaoNewbieFormView] OnProcessBegin already fired, skip duplicate");
      return;
    }
    this.m_processBeginFired = true;
    this.m_IntereactAreaTimerSeq = N.CTimerManager.GetInstance().AddTimer(this.m_data.intereactDelaytime * 1000, 1, CachableBinder.bind(this.OnIntereactAreaShowTimeUp, this));
    N.CUICommonSystem.SetTextContentByKey(this.videoWords?.gameObject, "LingBao_Newbie_PPT_Words_1");
    this.m_videoWordsTimeSeq = N.CTimerManager.GetInstance().AddTimer(this.m_data.video1Time * 1000, 1, CachableBinder.bind(this.OnFirstVideoEnd, this));
  }
  OnFirstVideoEnd() {
    N.CUICommonSystem.SetTextContentByKey(this.videoWords?.gameObject, "LingBao_Newbie_PPT_Words_2");
  }
  OnIntereactAreaShowTimeUp() {
    if (this.intereactArea) {
      this.intereactArea.SetActive(true);
      this.m_IntereactAreaAutoClickTimerSeq = N.CTimerManager.GetInstance().AddTimer(this.m_data.intereactAutoClickDelaytime * 1000, 1, CachableBinder.bind(this.OnIntereactAreaAutoClickTimeUP, this));
    }
  }
  AutoFinishFlow() {
    if (this.videoBg.PlayerState !== N.enPlayerState.Playing) {
      if (this.videoBg2.PlayerState !== N.enPlayerState.Playing) {
        this.SendFinLingBaoNiebieReq();
        bqlog.SGameLog.info("[CLingBaoNewbieFormView]兜底时间完成灵宝新手流程");
        N.CTimerManager.GetInstance().AddTimer(1 * 1000, 1, CachableBinder.bind(this.CloseForm, this));
      }
    }
  }
  CloseForm() {
    N.CUIEventManager.GetInstance().DispatchUIEvent(912169436);
  }
  OnIntereactAreaAutoClickTimeUP() {
    N.CUIEventManager.GetInstance().DispatchUIEvent(912163180);
    N.CTimerManager.GetInstance().RemoveTimer(this.m_autoFinishTimeSeq);
    N.CTimerManager.GetInstance().RemoveTimer(this.m_IntereactAreaAutoClickTimerSeq);
  }
  OnIntereactAreaClick(_uiEvent) {
    if (this.m_data.isLowDevice) {
      N.CTimerManager.GetInstance().RemoveTimer(this.m_IntereactAreaTimerSeq);
      if (this.m_curPptIndex < this.m_pptAmount) {
        if (this.m_pptAmount === 1) {
          this.SendFinLingBaoNiebieReq();
        } else {
          if ((this.m_curPptIndex + 1) === (this.m_pptAmount - 1)) {
            this.SendFinLingBaoNiebieReq();
          }
        }
        this.m_IntereactAreaTimerSeq = N.CTimerManager.GetInstance().AddTimer(10 * 1000, this.m_pptAmount, CachableBinder.bind(this.OnPPtTimeUP, this));
        this.pPT.get_Item(this.m_curPptIndex).SetActive(true);
        this.m_curPptIndex = this.m_curPptIndex + 1;
        return;
      }
      if (!this.m_finish) {
        this.m_finish = true;
        N.CUIEventManager.GetInstance().DispatchUIEvent(912169436);
        return;
      }
    }
    bqlog.SGameLog.info("[CLingBaoNewbieFormView]OnIntereactAreaClick");
    rect1 = this.videoBg.gameObject.GetComponent(puerts.$typeof(U.RectTransform));
    rect2 = this.videoBg2.gameObject.GetComponent(puerts.$typeof(U.RectTransform));
    if (rect1) {
      if (rect2) {
        rect2.sizeDelta = new U.Vector2(rect1.rect.width, rect1.rect.height);
      }
    }
    N.CTimerManager.GetInstance().RemoveTimer(this.m_IntereactAreaAutoClickTimerSeq);
    this.videoBg.SetPlayerStateListener(null);
    N.CUICommonSystem.SetObjActive(this.firstFrameImage2.gameObject, true);
    this.videoBg.ForceStop();
    N.CUICommonSystem.SetObjActive(this.videoBg.gameObject, false);
    N.CUICommonSystem.SetObjActive(this.videoBg2.gameObject, true);
    if (this.videoBg2.PlayerState !== N.enPlayerState.Playing) {
      if (this.m_data.isPlayVideo) {
        this.videoBg2.Play();
      }
    }
    this.m_finish = true;
    this.intereactArea.gameObject.SetActive(false);
    N.CUICommonSystem.SetTextContentByKey(this.videoWords?.gameObject, "LingBao_Newbie_PPT_Words_3");
    this.SendFinLingBaoNiebieReq();
    bqlog.SGameLog.info("[CLingBaoNewbieFormView]OnIntereactAreaClick End");
  }
  SendFinLingBaoNiebieReq() {
    const sacredAnimalSysytem = N.CSacredAnimalSystem.GetInstance();
    if (sacredAnimalSysytem) {
      if (!sacredAnimalSysytem.IsOwnLingbao()) {
        const reqMsg = N.NetworkModule.CreateDefaultCSPKG(22550);
        N.NetworkModule.GetInstance().SendLobbyMsg(puerts.$ref(reqMsg));
        reqMsg = N.NetworkModule.CreateDefaultCSPKG(22550);
        N.NetworkModule.GetInstance().SendLobbyMsg(puerts.$ref(reqMsg));
      }
    } else {
      reqMsg = N.NetworkModule.CreateDefaultCSPKG(22550);
      N.NetworkModule.GetInstance().SendLobbyMsg(puerts.$ref(reqMsg));
    }
    N.CSoundManager.GetInstance().PostEvent("Stop_G111_Music_LingBaoNewBie");
  }
}
export { CLingBaoNewbieFormViewData };
export { CLingBaoNewbieFormView as default };

