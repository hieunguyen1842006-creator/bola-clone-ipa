/* ===== Module: <prebuilt-mod> ===== */
import { CPartLogic } from "gameframework";
import DimensionCreateRoleVideoPartView from "./DimensionCreateRoleVideoPartView.mjs";
import { DimensionCreateRoleVideoPartViewData } from "./DimensionCreateRoleVideoPartView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { EnCreateRoleUIState } from "./DimensionCreateRoleBaseFormLogic.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class DimensionCreateRoleVideoPartLogic extends CPartLogic {
  constructor() {
    this.firstFramePrefabPaths = { FullScreenEffect: "UGUI/Sprite/Dynamic/VideoFirstFrame/Dimension_CreateRole_FullScreenEffect", Step1: "UGUI/Sprite/Dynamic/VideoFirstFrame/Dimension_CreateRole_Step1", Step2_1: "UGUI/Sprite/Dynamic/VideoFirstFrame/Dimension_CreateRole_Step2_1", Step2_2: "UGUI/Sprite/Dynamic/VideoFirstFrame/Dimension_CreateRole_Step2_2", Step3_1: "UGUI/Sprite/Dynamic/VideoFirstFrame/Dimension_CreateRole_Step3_1", Step3_2: "UGUI/Sprite/Dynamic/VideoFirstFrame/Dimension_CreateRole_Step3_2", Step4_1: "UGUI/Sprite/Dynamic/VideoFirstFrame/Dimension_CreateRole_Step4_1", Step4_2: "UGUI/Sprite/Dynamic/VideoFirstFrame/Dimension_CreateRole_Step4_2", Step5_1: "UGUI/Sprite/Dynamic/VideoFirstFrame/Dimension_CreateRole_Step5_1", Step5_2: "UGUI/Sprite/Dynamic/VideoFirstFrame/Dimension_CreateRole_Step5_2", Step6: "UGUI/Sprite/Dynamic/VideoFirstFrame/Dimension_CreateRole_Step6" };
    this.viewData = new DimensionCreateRoleVideoPartViewData();
    this.m_delayShowSkipBtnTime = 20000;
  }
  SetView(cmp) {
    return new DimensionCreateRoleVideoPartView(cmp);
  }
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    super.DoStart();
    this.OnRegisterEvent();
    this.OnBegin();
  }
  DoStop() {
    super.DoStop();
    this.OnUnregisterEvent();
    this.OnEnd();
  }
  PlayVideoByStep(step, _gender) {
    bqlog.SGameLog.info(" PlayVideoByStep step:{0} | _gender:{1}", step, _gender);
    clearTimeout(this.m_skipBtnTimeSeq);
    if (step === EnCreateRoleUIState.EN_FullScreenEffect) {
      this.fullScreenEffectVideoPlayer = this.GetSpareVideoPlayer();
      this.fullScreenEffectVideoPlayer?.SetVideoPlaySettings(this.BuildVideoSettings(step, _gender));
      this.PlayVideo(this.fullScreenEffectVideoPlayer, 0, -1027751959, EnCreateRoleUIState.EN_FullScreenEffect);
      this.SetSkipBtnTimeOut();
    } else {
      if (step === EnCreateRoleUIState.EN_PlayerCome) {
        bqlog.SGameLog.info(" PlayVideoByStep setTimeout DispatchUIEvent_NoParam DimensionCreateRole_OnSecondVideoBegin ");
        setTimeout(function () {
          return appInstance.DispatchUIEvent_NoParam(888793774);
        }, 50);
        this.SetSkipBtnTimeOut();
      } else {
        if (step === EnCreateRoleUIState.EN_Gender) {
          this.step2VideoPlayer = this.GetSpareVideoPlayer();
          this.step2VideoPlayer?.SetVideoPlaySettings(this.BuildSecondVideoSettting(step, _gender));
          if (this.step2VideoPlayer) {
            this.PlayVideo(this.step2VideoPlayer);
            this.m_view.RefreshSkipBtn(false);
          }
          this.step2MaleVideoPlayer = this.m_view?.GetStep2MaleVideoPlayer();
          this.step2FemaleVideoPlayer = this.m_view?.GetStep2FemaleVideoPlayer();
          this.step2MaleVideoPlayer?.SetVideoPlaySettings(this.BuildChangeGenderVideoSettings(1));
          this.step2FemaleVideoPlayer?.SetVideoPlaySettings(this.BuildChangeGenderVideoSettings(2));
          bqlog.SGameLog.info(" PlayVideoByStep EN_Gender step:{0} | _gender:{1}", step, _gender);
        }
      }
    }
  }
  PlaySecondVideo(isFemale, endUIEventId, settings) {
    const spareVideoPlayer = this.GetSpareVideoPlayer();
    spareVideoPlayer?.SetVideoPlaySettings(settings);
    this.PlayVideo(spareVideoPlayer, 0, endUIEventId);
  }
  PlayChangeGenderVideo(gender) {
    this.step2MaleVideoPlayer?.SetVideoPlaySettings(this.BuildChangeGenderVideoSettings(1));
    this.step2FemaleVideoPlayer?.SetVideoPlaySettings(this.BuildChangeGenderVideoSettings(2));
    if (gender === 2) {
      this.PlayVideo(this.step2FemaleVideoPlayer, 0, 0, EnCreateRoleUIState.EN_Gender, true);
      return;
    }
    this.PlayVideo(this.step2MaleVideoPlayer, 0, 0, EnCreateRoleUIState.EN_Gender, true);
  }
  OnRegisterEvent() {
  }
  OnUnregisterEvent() {
  }
  OnBegin() {
    const roleInfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    if (roleInfo == null) {
      return;
    }
    const key = `Dimension_FirstEnterCreateRole_${roleInfo.playerUllUID}`;
    this.m_isFirstTime = U.PlayerPrefs.GetInt(key, 0) === 0;
    U.PlayerPrefs.SetInt(key, 1);
    this.m_view.RefreshSkipBtn(!this.m_isFirstTime);
    this.videoPlayers = this.m_view?.GetVideoPlayers();
    this.m_view?.SetData(this.viewData);
    bqlog.SGameLog.info(" DimensionCreateRoleVideoPartLogic OnBegin ");
  }
  OnEnd() {
    N.console.log("DimensionCreateRoleVideoPartLogic end");
    this.playingVideoPlayer = undefined;
    clearTimeout(this.m_skipBtnTimeSeq);
  }
  BuildVideoSettings(step, gender) {
    var settings;
    const {playerVideoPaths} = DimensionCreateRoleVideoPartLogic;
    switch (step) {
      case EnCreateRoleUIState.EN_FullScreenEffect:
        settings = CSharp.System.Array.CreateInstance(puerts.$typeof(N.VideoClipPlaySetting), 1);
        const setting = new N.VideoClipPlaySetting();
        setting.m_url = playerVideoPaths.FullScreenEffect;
        setting.m_playCount = 1;
        setting.m_firstFrameSpritePrefabPath = this.firstFramePrefabPaths.FullScreenEffect;
        settings.set_Item(0, setting);
        break;
      case EnCreateRoleUIState.EN_PlayerCome:
        settings = CSharp.System.Array.CreateInstance(puerts.$typeof(N.VideoClipPlaySetting), 1);
        const setting0 = new N.VideoClipPlaySetting();
        setting0.m_url = playerVideoPaths.Step1;
        setting0.m_playCount = 1;
        setting0.m_firstFrameSpritePrefabPath = this.firstFramePrefabPaths.Step1;
        settings.set_Item(0, setting0);
        break;
      default:
        settings = CSharp.System.Array.CreateInstance(puerts.$typeof(N.VideoClipPlaySetting), 0);
        bqlog.SGameLog.error("DimensionCreateRoleVideoPartLogic:BuildVideoSettings. error, step:{0}", step);
    }
    return settings;
  }
  BuildSecondVideoSettting(step, gender) {
    const isFemale = gender === 2;
    const setting1 = new N.VideoClipPlaySetting();
    const {playerVideoPaths} = DimensionCreateRoleVideoPartLogic;
    if (step === EnCreateRoleUIState.EN_PlayerCome) {
      setting1.m_playCount = 1;
      if (isFemale) {
        setting1.m_url = playerVideoPaths.Step2_2;
        setting1.m_firstFrameSpritePrefabPath = this.firstFramePrefabPaths.Step2_2;
      } else {
        setting1.m_url = playerVideoPaths.Step2_1;
        setting1.m_firstFrameSpritePrefabPath = this.firstFramePrefabPaths.Step2_1;
        if (step === EnCreateRoleUIState.EN_Gender) {
          setting1.m_playCount = 0;
          if (isFemale) {
            setting1.m_url = playerVideoPaths.Step3_2;
            setting1.m_firstFrameSpritePrefabPath = this.firstFramePrefabPaths.Step3_2;
          } else {
            setting1.m_url = playerVideoPaths.Step3_1;
            setting1.m_firstFrameSpritePrefabPath = this.firstFramePrefabPaths.Step3_1;
          }
        }
      }
    } else {
      if (step === EnCreateRoleUIState.EN_Gender) {
        setting1.m_playCount = 0;
        if (isFemale) {
          setting1.m_url = playerVideoPaths.Step3_2;
          setting1.m_firstFrameSpritePrefabPath = this.firstFramePrefabPaths.Step3_2;
        } else {
          setting1.m_url = playerVideoPaths.Step3_1;
          setting1.m_firstFrameSpritePrefabPath = this.firstFramePrefabPaths.Step3_1;
        }
      }
    }
    const settings = CSharp.System.Array.CreateInstance(puerts.$typeof(N.VideoClipPlaySetting), 1);
    settings.set_Item(0, setting1);
    return settings;
  }
  BuildChangeGenderVideoSettings(gender) {
    const isFemale = gender === 2;
    const settings = CSharp.System.Array.CreateInstance(puerts.$typeof(N.VideoClipPlaySetting), 1);
    const {playerVideoPaths} = DimensionCreateRoleVideoPartLogic;
    const setting0 = new N.VideoClipPlaySetting();
    if (isFemale) {
      setting0.m_url = playerVideoPaths.Step4_2;
      setting0.m_playCount = 1;
      setting0.m_firstFrameSpritePrefabPath = this.firstFramePrefabPaths.Step4_2;
    } else {
      setting0.m_url = playerVideoPaths.Step4_1;
      setting0.m_playCount = 1;
      setting0.m_firstFrameSpritePrefabPath = this.firstFramePrefabPaths.Step4_1;
    }
    settings.set_Item(0, setting0);
    return settings;
  }
  GetSpareVideoPlayer() {
    for (const videoPlayer of this.videoPlayers) {
      if (!(videoPlayer !== this.playingVideoPlayer)) {
        continue;
      }
      return videoPlayer;
    }
    bqlog.SGameLog.info("DimensionCreateRoleVideoPartLogic.GetSpareVideoPlayer failed");
    return this.videoPlayers[0];
  }
  PlayVideo(videoPlayer, beginUIEventId, endUIEventId, step, haveSecondVideo) {
    if (!videoPlayer || (videoPlayer.IsNull())) {
      return;
    }
    const tempVideoPlayer = videoPlayer;
    tempVideoPlayer.transform.localScale = U.Vector3.one;
    this.playingVideoPlayer = videoPlayer;
    videoPlayer.transform.SetAsLastSibling();
    videoPlayer.SetVideoPlayerBeginUIEvent(beginUIEventId, step);
    if (haveSecondVideo) {
      videoPlayer.SetVideoPlayerEndUIEvent(888793774);
    } else {
      videoPlayer.SetVideoPlayerEndUIEvent(endUIEventId, step);
    }
    bqlog.SGameLog.info(" DimensionCreateRoleVideoPartView.PlayVideo SetNativeSize videoPlayer.name:{0} | videoPlayer.PlayerState:{1} | m_path:{2}", videoPlayer.name, videoPlayer.PlayerState.toString(), videoPlayer.GetFirstVideoSettingPath());
    videoPlayer.Play();
    if (!N.CUICommonSystem.GetCurrentDeviceIsPlayVideo()) {
      bqlog.SGameLog.info(" PlayVideoByStep !N.CUICommonSystem.GetCurrentDeviceIsPlayVideo ");
      if (endUIEventId !== 0) {
        setTimeout(function () {
          return appInstance.DispatchUIEvent_NoParam(endUIEventId);
        }, 50);
      }
    }
  }
  SetSkipBtnTimeOut() {
    this.m_skipBtnTimeSeq = setTimeout(function () {
      this.m_view.RefreshSkipBtn(true);
    }, this.m_delayShowSkipBtnTime);
  }
  StopVideo(videoPlayer) {
    if (!videoPlayer || (videoPlayer.IsNull())) {
      return;
    }
    N.console.log(`DimensionCreateRoleVideoPartLogic:StopVideo. videoPlayer:${videoPlayer.name}, state:${videoPlayer.PlayerState}, url:${videoPlayer.GetFirstVideoSettingPath()}`);
    const tempVideoPlayer = videoPlayer;
    tempVideoPlayer.transform.localScale = U.Vector3.zero;
    videoPlayer.SetVideoPlayerEndUIEvent(0);
    videoPlayer.Stop();
  }
  StopVideoBySkip() {
    this.StopVideo(this.fullScreenEffectVideoPlayer);
    this.StopVideo(this.step1VideoPlayer);
  }
  CleanupOnExit() {
    bqlog.SGameLog.info("DimensionCreateRoleVideoPartLogic.CleanupOnExit开始执行清理");
    if (this.playingVideoPlayer) {
      bqlog.SGameLog.info("清理当前播放的视频播放器: {0}", this.playingVideoPlayer.name);
      this.StopVideo(this.playingVideoPlayer);
    }
    if (this.fullScreenEffectVideoPlayer) {
      bqlog.SGameLog.info("清理全屏特效视频播放器: {0}", this.fullScreenEffectVideoPlayer.name);
      this.StopVideo(this.fullScreenEffectVideoPlayer);
    }
    if (this.step1VideoPlayer) {
      bqlog.SGameLog.info("清理阶段1视频播放器: {0}", this.step1VideoPlayer.name);
      this.StopVideo(this.step1VideoPlayer);
    }
    if (this.step2VideoPlayer) {
      bqlog.SGameLog.info("清理阶段2视频播放器: {0}", this.step2VideoPlayer.name);
      this.StopVideo(this.step2VideoPlayer);
    }
    if (this.step2MaleVideoPlayer) {
      bqlog.SGameLog.info("清理阶段2男性视频播放器: {0}", this.step2MaleVideoPlayer.name);
      this.StopVideo(this.step2MaleVideoPlayer);
    }
    if (this.step2FemaleVideoPlayer) {
      bqlog.SGameLog.info("清理阶段2女性视频播放器: {0}", this.step2FemaleVideoPlayer.name);
      this.StopVideo(this.step2FemaleVideoPlayer);
    }
    if (this.videoPlayers) {
      for (let i = 0; i < this.videoPlayers.length; i++) {
        const videoPlayer = this.videoPlayers[i];
        if (videoPlayer) {
          bqlog.SGameLog.info("清理视频播放器数组中的播放器[{0}]: {1}", i, videoPlayer.name);
          this.StopVideo(videoPlayer);
        }
      }
    }
    this.playingVideoPlayer = undefined;
    this.m_view?.HideRootNode();
    bqlog.SGameLog.info("DimensionCreateRoleVideoPartLogic.CleanupOnExit清理完成");
  }
}
DimensionCreateRoleVideoPartLogic.playerVideoPaths = { FullScreenEffect: "Dimension/CreateRole/Dimension_CreateRole_FullScreenEffect.mp4", Step1: "Dimension/CreateRole/Dimension_CreateRole_Step1.mp4", Step2_1: "Dimension/CreateRole/Dimension_CreateRole_Step2_1.mp4", Step2_2: "Dimension/CreateRole/Dimension_CreateRole_Step2_2.mp4", Step3_1: "Dimension/CreateRole/Dimension_CreateRole_Step3_1.mp4", Step3_2: "Dimension/CreateRole/Dimension_CreateRole_Step3_2.mp4", Step4_1: "Dimension/CreateRole/Dimension_CreateRole_Step4_1.mp4", Step4_2: "Dimension/CreateRole/Dimension_CreateRole_Step4_2.mp4", Step5_1: "Dimension/CreateRole/Dimension_CreateRole_Step5_1.mp4", Step5_2: "Dimension/CreateRole/Dimension_CreateRole_Step5_2.mp4", Step6: "Dimension/CreateRole/Dimension_CreateRole_Step6.mp4" };
let _default_ = DimensionCreateRoleVideoPartLogic;
export { _default_ as default };

