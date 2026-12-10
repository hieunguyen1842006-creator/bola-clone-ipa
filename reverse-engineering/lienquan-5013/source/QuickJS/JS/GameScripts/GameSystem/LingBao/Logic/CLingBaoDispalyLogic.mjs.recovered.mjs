/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import CLingBaoDispalyView from "../View/CLingBaoDispalyView.mjs";
import { CLingBaoDispalyViewData } from "../View/CLingBaoDispalyView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { Utils } from "../../../Util/Util.mjs";
import CachableBinder from "../../../Util/cachableBinder.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CLingBaoDispalyLogic extends CFormLogic {
  constructor() {
    this.m_ViewData = new CLingBaoDispalyViewData();
    this.m_CurrnetSceneData = null;
    this.m_TeamRoomOtherLingBaoIndex = 1;
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/164_LingBao/Accompany/Form/Form_LingBaoDisplay.prefab";
  }
  SetView(cmp) {
    return new CLingBaoDispalyView(cmp);
  }
  OnEnter() {
    bqlog.SGameLog.info("[LingBao] OpenDispalyForm OnEnter");
    appInstance.AddUIEventListener(-889011590, this.CloseDisplayForm, this);
    appInstance.AddUIEventListener(1808301558, this.OnVisualRegion, this);
    N.OLDSYS_CUIEventManager.GetInstance().AddUIEventListener(272, CachableBinder.bind(this.OnLobbyShow, this));
    N.OLDSYS_CUIEventManager.GetInstance().AddUIEventListener(34164, CachableBinder.bind(this.OnJoinTeamEvent, this));
    N.OLDSYS_CUIEventManager.GetInstance().AddUIEventListener(484, CachableBinder.bind(this.OnMatchingTemporarilyPartLeaveRoom, this));
    N.OLDSYS_CUIEventManager.GetInstance().AddUIEventListener(485, CachableBinder.bind(this.Matching_Back_To_Team, this));
    appInstance.AddUIEventListener(-166037612, this.CloseDisplayForm, this);
    appInstance.AddEventHandler1(N.EventIDNew.LINGBAO_PLAYERLEAVE_SHOWDATA, this.OnPlayerLeave, this, N.CTeamRoomPlayerLeaveData);
    appInstance.AddEventHandler1(N.EventIDNew.LINGBAO_PLAYERADD_SHOWDATA, this.OnPlayerAdd, this, N.CAccompanyLingBaoShowData);
    appInstance.AddUIEventListener(373651555, this.OnDisplayMatch, this);
    appInstance.AddUIEventListener(1751640749, this.OnDisplayTeamRoom2Match, this);
    appInstance.AddUIEventListener(-1976330018, this.OnLingBaoHomeOnEnter, this);
    appInstance.AddUIEventListener(-1970151235, this.OnLingBaoHomeOnLeave, this);
    appInstance.AddEventHandler1(N.EventIDNew.LINGBAO_TEAMROOM_OTHERANIMATION_LEAVE, this.OnOtherAnimationLeave, this, N.CInteger);
    appInstance.AddUIEventListener(1464549339, this.OnWaitTimeUpTrigger, this);
    appInstance.AddUIEventListener(335143884, this.OnTimeout2ExitRoom, this);
    appInstance.AddEventHandler1(N.EventIDNew.LINGBAO_TEAMROOM_APPEAR, this.OnAnimationAppear, this, N.CAccompanyLingBaoShowData);
    appInstance.AddUIEventListener(48, this.OnResolutionChanged, this);
    appInstance.AddUIEventListener(98279, this.HideForm, this);
    this.BuildAllSceneData();
    this.InitialSceneData();
  }
  OnLeave() {
    appInstance.RemoveUIEventListener(-889011590, this.CloseDisplayForm, this);
    appInstance.RemoveUIEventListener(1808301558, this.OnVisualRegion, this);
    N.OLDSYS_CUIEventManager.GetInstance().RemoveUIEventListener(272, CachableBinder.bind(this.OnLobbyShow, this));
    N.OLDSYS_CUIEventManager.instance.RemoveUIEventListener(34164, CachableBinder.bind(this.OnJoinTeamEvent, this));
    N.OLDSYS_CUIEventManager.GetInstance().RemoveUIEventListener(484, CachableBinder.bind(this.OnMatchingTemporarilyPartLeaveRoom, this));
    N.OLDSYS_CUIEventManager.GetInstance().RemoveUIEventListener(485, CachableBinder.bind(this.Matching_Back_To_Team, this));
    appInstance.RemoveUIEventListener(373651555, this.OnDisplayMatch, this);
    appInstance.RemoveUIEventListener(-166037612, this.CloseDisplayForm, this);
    appInstance.RemoveEventHandler1(N.EventIDNew.LINGBAO_PLAYERLEAVE_SHOWDATA, this.OnPlayerLeave, this, N.CTeamRoomPlayerLeaveData);
    appInstance.RemoveEventHandler1(N.EventIDNew.LINGBAO_PLAYERADD_SHOWDATA, this.OnPlayerAdd, this, N.CAccompanyLingBaoShowData);
    appInstance.RemoveUIEventListener(1751640749, this.OnDisplayTeamRoom2Match, this);
    appInstance.RemoveUIEventListener(-1976330018, this.OnLingBaoHomeOnEnter, this);
    appInstance.RemoveUIEventListener(-1970151235, this.OnLingBaoHomeOnLeave, this);
    appInstance.RemoveEventHandler1(N.EventIDNew.LINGBAO_TEAMROOM_OTHERANIMATION_LEAVE, this.OnOtherAnimationLeave, this, N.CInteger);
    appInstance.RemoveUIEventListener(1464549339, this.OnWaitTimeUpTrigger, this);
    appInstance.RemoveUIEventListener(335143884, this.OnTimeout2ExitRoom, this);
    appInstance.RemoveEventHandler1(N.EventIDNew.LINGBAO_TEAMROOM_APPEAR, this.OnAnimationAppear, this, N.CAccompanyLingBaoShowData);
    appInstance.RemoveUIEventListener(48, this.OnResolutionChanged, this);
    appInstance.RemoveUIEventListener(98279, this.HideForm, this);
  }
  UpdateCurrentSceneData(scene) {
    N.CLingBaoUtility.BeginSample("LingBao.UpdateCurrentSceneData");
    if (scene === N.enLingBaoScene.TeamRoom) {
      this.m_view.formAdapter.SetPriority(4, 0);
    } else {
      if (scene === N.enLingBaoScene.Match) {
        this.m_view.formAdapter.SetPriority(4, 5);
      } else {
        if (scene === N.enLingBaoScene.LingBaoHome) {
          this.m_view.formAdapter.SetPriority(2, 0);
        } else {
          if (this.m_view.formAdapter.Priority !== 1) {
            this.m_view.formAdapter.SetPriority(1, 2);
          }
        }
      }
    }
    bqlog.SGameLog.info("[LingBao] UpdateCurrentSceneData: {0} priority:{1} ", Number(scene), this.m_view.formAdapter.Priority);
    N.CLingBaoUtility.UpdateCurrentScene(scene);
    this.m_CurrnetSceneData = N.CLingBaoUtility.GetSceneData(scene);
    this.m_ViewData.m_Scene = scene;
    this.m_view.SetData(this.m_ViewData);
    this.m_view.ProcessAllLingBaoDisplay(false);
    this.ShowMyLingBao(scene);
    N.CLingBaoUtility.EndSample("LingBao.UpdateCurrentSceneData");
  }
  ShowMyLingBao(scene) {
    const lingbaoShowData = N.CLingBaoUtility.GetSelfLingBaoShowData();
    const accompanyShowData = new N.CAccompanyLingBaoShowData();
    accompanyShowData.m_lingBaoShowData = lingbaoShowData;
    const master = N.CRoleInfoManager.instance.GetMasterRoleInfo();
    accompanyShowData.m_Uid = master.playerUllUID.toString();
    accompanyShowData.m_LingBaoIndex = 0;
    if (scene === N.enLingBaoScene.TeamRoom) {
      accompanyShowData.m_TeamRoomPlayerPos = N.CLingBaoUtility.GetTeamRoomSelfPos();
    }
    this.m_view.AddAndShowLingBao(0, accompanyShowData);
  }
  InitialSceneData() {
    const params = this.m_startParam;
    const openData = params.m_value;
    if (openData === null || (openData === undefined)) {
      bqlog.SGameLog.info("[LingBao] initialSceneData openData invalid");
      return;
    }
    const scene = openData.m_SceneType;
    this.UpdateCurrentSceneData(scene);
    N.CUIManager.instance.ResetFormOpenOrder(this.m_view.m_puertProxyView.m_belongedFormScript);
    if (scene === N.enLingBaoScene.TeamRoom) {
      bqlog.SGameLog.info("[LingBao] initialSceneData: {0} trigger teamroom", Number(scene));
      this.OnJoinTeam();
    }
  }
  BuildAllSceneData() {
    for (let i = 1; i < N.enLingBaoScene.Max; i++) {
      this.BuildOneScene(i);
    }
  }
  BuildOneScene(sceneType) {
    if (this.m_view === null || (this.m_view === undefined)) {
      bqlog.SGameLog.error("[LingBao] buildeOneScene view invalid");
      return;
    }
    bqlog.SGameLog.info(`[LingBao] buildeOneScene: ${sceneType}`);
    this.m_view.ProcessAllSceneRegionDisplay(true);
    const maps = Utils.NewList(N.CLingBaoMap);
    const length = this.m_view.GetSceneRegionSize(sceneType);
    for (let i = 0; i < length; i++) {
      const tempMap = new N.CLingBaoMap();
      const tempRect = this.m_view.GetSceneScreenRect(sceneType, i);
      const points = this.m_view.GetSceneAllPoints(sceneType, i);
      tempMap.SetData(sceneType, tempRect, points, true);
      maps.Add(tempMap);
    }
    N.CLingBaoUtility.SetSceneData(sceneType, maps);
    this.m_view.ProcessAllSceneRegionDisplay(false);
  }
  CloseDisplayForm(uiEvent) {
    bqlog.SGameLog.info("[LingBao] CloseDisplayForm");
    N.CLingBaoUtility.UpdateCurrentScene(N.enLingBaoScene.None);
    this.Stop();
  }
  OnVisualRegion(uiEvent) {
    this.m_view.ProcessSceneVisual();
  }
  OnLobbyShow(uiEvent) {
    const matchConfirmBox = `${N.CUIStaticVarsHelper.s_SystemRes_Dir_Matching}Form/Form_MatchingConfirmBox.prefab`;
    const matchConfirmLogic = N.CUIManager.GetInstance().GetForm(matchConfirmBox);
    if (matchConfirmLogic === null) {
      bqlog.SGameLog.info("[LingBao] OnLobbyShow matchconfirm not process lobbyShow");
      return;
    }
    if (!N.CLingBaoUtility.IsCanShowLingBao(1)) {
      return;
    }
    bqlog.SGameLog.info("[LingBao] ts OnLobbyShow");
    this.UpdateCurrentSceneData(N.enLingBaoScene.Lobby);
  }
  ShowForm() {
    this.m_view.RefreshUI();
  }
  HideForm() {
    this.m_view.ClearAllScene();
  }
  OnJoinTeamEvent(uiEvent) {
    bqlog.SGameLog.debug("[LingBao] OnJoinTeamEvent");
    this.OnJoinTeam();
  }
  OnJoinTeam() {
    const is5V5 = N.CLingBaoUtility.Is5v5InCurrentTeamRoom();
    const isRank = N.CLingBaoUtility.IsLaddderInCurrentTeamRoom();
    bqlog.SGameLog.info(`[LingBaoTest] OnJoinTeam is5V5: ${0} isRank: ${1}`);
    if (is5V5 || (isRank)) {
      if (!N.CLingBaoUtility.IsCanShowLingBao(2)) {
        return;
      }
      bqlog.SGameLog.info("[LingBao] On OnJoinTeam");
      const currentScene = N.CLingBaoUtility.GetCurrentScene();
      if (currentScene !== N.enLingBaoScene.TeamRoom) {
        if (this.m_formScript !== undefined) {
          N.CUIManager.instance.ResetFormOpenOrder(this.m_formScript);
        } else {
          bqlog.SGameLog.info("[LingBao] OnJoinTeam m_formScript invalid");
          if (this.IsNeedUpdateOrderByFormOrder(currentScene)) {
            N.CUIManager.instance.ResetFormOpenOrder(this.m_formScript);
          }
        }
      } else {
        if (this.IsNeedUpdateOrderByFormOrder(currentScene)) {
          N.CUIManager.instance.ResetFormOpenOrder(this.m_formScript);
        }
      }
      this.UpdateCurrentSceneData(N.enLingBaoScene.TeamRoom);
      this.TryShowTeamSceneGetOtherLingbao();
      return;
    }
    bqlog.SGameLog.debug("[LingBao] OnJoinTeam mode is invalid");
  }
  TryShowTeamSceneGetOtherLingbao() {
    N.CLingBaoUtility.BeginSample("LingBao.TryShowTeamSceneGetOtherLingbao");
    const lingbaoShowData = N.CLingBaoUtility.TriggerTeamSceneGetOtherLingbaoShowData(this.m_TeamRoomOtherLingBaoIndex, null);
    if (lingbaoShowData === null) {
      if (lingbaoShowData !== undefined) {
        this.m_view.AddAndShowLingBao(this.m_TeamRoomOtherLingBaoIndex, lingbaoShowData);
      }
    }
    N.CLingBaoUtility.EndSample("LingBao.TryShowTeamSceneGetOtherLingbao");
  }
  IsNeedUpdateOrderByFormOrder(currentScene) {
    const cloudKey = "IsNeedUpdateOrder.modify";
    if (N.ccs.get_settings_value_bool(cloudKey, true)) {
      if (currentScene === N.enLingBaoScene.TeamRoom) {
        const lingbaoUIorder = this.m_view.m_puertProxyView.m_belongedFormScript.OpenOrder;
        const matchForm = N.OLDSYS_CUIManager.instance.GetForm(N.CMatchingSystem.PATH_MATCHING_MULTI);
        if (matchForm != null) {
          const matchFormOrder = matchForm.GetOpenOrder();
          if (lingbaoUIorder < matchFormOrder) {
            return true;
          }
        }
      }
    }
    return false;
  }
  OnMatchingTemporarilyPartLeaveRoom(uiEvent) {
    bqlog.SGameLog.info("[LingBao] On Matching_TemporarilyPartLeaveRoom");
    if (N.CLingBaoUtility.GetCurrentScene() !== N.enLingBaoScene.TeamRoom) {
      bqlog.SGameLog.debug("[LingBao] OnMatchingTemporarilyPartLeaveRoom scene not teamroom");
      return;
    }
    this.OnMatching_LeaveTeam(uiEvent);
  }
  OnMatching_LeaveTeam(uiEvent) {
    bqlog.SGameLog.info("[LingBao] On OnMatching_LeaveTeam");
    if (N.CLingBaoUtility.GetCurrentScene() !== N.enLingBaoScene.TeamRoom) {
      bqlog.SGameLog.debug("[LingBao] OnMatching_LeaveTeam scene not teamroom");
      return;
    }
    this.HideForm();
    N.CLingBaoUtility.UpdateCurrentScene(N.enLingBaoScene.None);
  }
  OnTimeout2ExitRoom(uiEvent) {
    bqlog.SGameLog.info("[LingBao] OnTimeout2ExitRoom Or leaveRoom");
    if (N.CLingBaoUtility.GetCurrentScene() !== N.enLingBaoScene.TeamRoom) {
      bqlog.SGameLog.debug("[LingBao] OnTimeout2ExitRoom scene not teamroom");
      return;
    }
    this.HideForm();
    N.CLingBaoUtility.UpdateCurrentScene(N.enLingBaoScene.None);
  }
  OnDisplayTeamRoom2Match(uievent) {
    bqlog.SGameLog.info("[LingBao] OnDisplayTeamRoom2Match");
    this.HideForm();
    N.CLingBaoUtility.UpdateCurrentScene(N.enLingBaoScene.None);
  }
  Matching_Back_To_Team(uievent) {
    if (N.CLingBaoUtility.GetCurrentScene() === N.enLingBaoScene.TeamRoom) {
      bqlog.SGameLog.debug("[LingBao] Matching_Back_To_Team scene not change");
      return;
    }
    bqlog.SGameLog.info("[LingBao] On Matching_Back_To_Team");
    this.OnJoinTeam();
  }
  OnDisplayMatch(uievent) {
    bqlog.SGameLog.info("[LingBao] OnDisplayMatchStart");
    if (!N.CLingBaoUtility.IsCanShowLingBao(4)) {
      return;
    }
    if (!N.CLingBaoUtility.isValidTeamRoomMode()) {
      bqlog.SGameLog.debug("[LingBao] OnDisplayMatch invalidTeamRoomMod");
      return;
    }
    if (N.CLingBaoUtility.GetCurrentScene() === N.enLingBaoScene.Match) {
      bqlog.SGameLog.info("[LingBao] OnDisplayMatch scene not change");
      return;
    }
    bqlog.SGameLog.info("[LingBao] OnDisplayMatch");
    N.CUIManager.instance.ResetFormOpenOrder(this.m_view.m_puertProxyView.m_belongedFormScript);
    this.UpdateCurrentSceneData(N.enLingBaoScene.Match);
    this.ReportMatchData();
  }
  ReportMatchData() {
    const teamInfo = N.CMatchingSystem.GetInstance().teamInfo;
    if (teamInfo === null) {
      bqlog.SGameLog.debug("[LingBao] ReportMatchData teamInfo invalid");
      return;
    }
    let teamInfoStr = "";
    if (teamInfo.MemInfoList.Count > 0) {
      if (teamInfo.TeamId !== 0) {
        const info = teamInfo;
        teamInfoStr = `${info.TeamId}_${info.TeamSeq}_${info.TeamEntity}`;
      }
    }
    N.TLogReportMgr.instance.ReportCustomEvent(4850, 0, 0, 0, teamInfoStr);
  }
  OnPlayerLeave(leaveData) {
    bqlog.SGameLog.info("[LingBao] OnPlayerLeave");
    if (leaveData === null || (leaveData === undefined)) {
      bqlog.SGameLog.error("[LingBao] OnPlayerLeave leaveData invalid");
      return;
    }
    bqlog.SGameLog.info("[LingBao] OnPlayerLeave uid:{0}", leaveData.m_Uid);
    const currentUid = this.m_view.GetLingBoaUid(this.m_TeamRoomOtherLingBaoIndex);
    if (leaveData.m_Uid === currentUid) {
      this.m_view.DeleteLingBao(this.m_TeamRoomOtherLingBaoIndex, true);
    }
  }
  OnPlayerAdd(lingbaoShowData) {
    const cloudKey = "OnPlayerAdd.modify";
    if (N.ccs.get_settings_value_bool(cloudKey, true)) {
      const currentScene = N.CLingBaoUtility.GetCurrentScene();
      if (currentScene != N.enLingBaoScene.TeamRoom) {
        bqlog.SGameLog.debug("[LingBao] OnPlayerAdd scene not teamroom");
        return;
      }
    }
    bqlog.SGameLog.info("[LingBao] OnPlayerAdd uid:{0}", lingbaoShowData.m_Uid);
    this.m_view.AddAndShowLingBao(1, lingbaoShowData);
  }
  OnLingBaoHomeOnEnter(uievent) {
    N.CUIManager.instance.ResetFormOpenOrder(this.m_view.m_puertProxyView.m_belongedFormScript);
    this.UpdateCurrentSceneData(N.enLingBaoScene.LingBaoHome);
  }
  OnLingBaoHomeOnLeave(uievent) {
    bqlog.SGameLog.info("[LingBao] On LingBaoHomeLeave");
    const currentScene = N.CLingBaoUtility.GetCurrentScene();
    if (currentScene !== N.enLingBaoScene.LingBaoHome) {
      bqlog.SGameLog.info("[LingBao] On LingBaoHomeLeave scene not lingbaohome");
      return;
    }
    this.HideForm();
    N.CLingBaoUtility.UpdateCurrentScene(N.enLingBaoScene.None);
    const useCloseLingBaoExceptHome = N.ccs.get_settings_value_bool("CloseLingBaoExceptHome", false);
    if (useCloseLingBaoExceptHome) {
      this.Stop();
    }
  }
  OnOtherAnimationLeave(interger) {
    if (interger === null) {
      bqlog.SGameLog.info("[LingBao]OnOtherAnimationLeave index:{0}", interger.m_value);
      const scene = N.CLingBaoUtility.GetCurrentScene();
      if (scene === N.enLingBaoScene.TeamRoom) {
        this.m_view.DeleteLingBao(interger.m_value, true);
        return;
      }
      if (scene === N.enLingBaoScene.Match) {
        this.m_view.DeleteLingBao(interger.m_value, false);
        return;
      }
    }
    bqlog.SGameLog.error("[LingBao] OnOtherAnimationLeave interger is null");
  }
  OnWaitTimeUpTrigger(uiEvent) {
    if (N.CLingBaoUtility.GetCurrentScene() !== N.enLingBaoScene.TeamRoom) {
      bqlog.SGameLog.info("[LingBao] OnWaitTimeUpTrigger scene not teamroom");
      return;
    }
    bqlog.SGameLog.info("[LingBao] OnWaitTimeUpTrigger");
    this.TryShowTeamSceneGetOtherLingbao();
  }
  OnAnimationAppear(accompanyShowData) {
    if (accompanyShowData === null) {
      bqlog.SGameLog.error("[LingBao] OnAnimationAppear accompanyShowData is null");
      return;
    }
    if (accompanyShowData.m_TeamRoomPlayerPos === -1) {
      bqlog.SGameLog.error("[LingBao] OnAnimationAppear accompanyShowData.m_TeamRoomPlayerPos is -1");
      return;
    }
    if (this.m_view === null) {
      bqlog.SGameLog.error("[LingBao] OnAnimationAppear m_view is null");
      return;
    }
    this.m_view.PlayTeamRoomAppearAnimation(accompanyShowData.m_LingBaoIndex, accompanyShowData.m_TeamRoomPlayerPos);
  }
  OnResolutionChanged(uievent) {
    if (uievent.m_srcMonoScript !== this.m_view.m_puertProxyView.m_belongedFormScript) {
      bqlog.SGameLog.debug("[LingBao] invalid OnResolutionChanged");
      return;
    }
    bqlog.SGameLog.info("[LingBao] valid OnResolutionChanged");
    this.BuildAllSceneData();
  }
}
export { CLingBaoDispalyLogic as default };

