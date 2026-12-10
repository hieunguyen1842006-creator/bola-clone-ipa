/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { Utils } from "../../../Util/Util.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import CLingBaoSystem from "../System/CLingBaoSystem.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

var enLingBaoType;
class CLingBaoDispalyViewData {
  constructor() {
    this.m_Scene = N.enLingBaoScene.None;
    this.m_SceneModeNum = 0;
  }
}
(function (enLingBaoType) {
  enLingBaoType.Mode0 = 0;
  enLingBaoType[0] = "Mode0";
  enLingBaoType.Mode1 = 1;
  enLingBaoType[1] = "Mode1";
  enLingBaoType.Other2 = 2;
  enLingBaoType[2] = "Other2";
  enLingBaoType.Max = 3;
  enLingBaoType[3] = "Max";
})(enLingBaoType || (enLingBaoType = {}));
class CLingBaoDispalyView extends CBusinessViewController {
  constructor() {
    this.lobbyRegion = N.UI_BINDING;
    this.teamRoomRegion = N.UI_BINDING;
    this.lingBaoRoot = N.UI_BINDING;
    this.matchRegion = N.UI_BINDING;
    this.lingBaoHome = N.UI_BINDING;
    this.lingBaoWaitTimer = N.UI_BINDING;
    this.teamRoomPlayerRegion1 = N.UI_BINDING;
    this.renderLightNode = N.UI_BINDING;
    this.tail2 = N.UI_BINDING;
    this.tail1 = N.UI_BINDING;
    this.teamPoint1 = N.UI_BINDING;
    this.teamPoint2 = N.UI_BINDING;
    this.formAdapter = N.UI_BINDING;
    this.m_LingBaoPartLogics = new Array();
    this.m_ShowLingBaoDatas = new Array();
    this.trailTimer1 = 0;
    this.trialTimer2 = 0;
  }
  DoBusinessOpen() {
    bqlog.SGameLog.debug("[LingBao] CLingBaoDispalyView DoBusinessInit");
    const length = enLingBaoType.Max;
    this.m_LingBaoPartLogics = new Array();
    this.m_ShowLingBaoDatas = new Array();
    for (let i = 0; i < length; i++) {
      this.m_LingBaoPartLogics.push(null);
      this.m_ShowLingBaoDatas.push(null);
    }
    appInstance.AddUIEventListener(-3547910, this.OnMatchingConfirmBoxStartAnimEnd, this);
  }
  DoBusinessClose() {
    bqlog.SGameLog.debug("[LingBao] CLingBaoDispalyView DoBusinessUninit");
    appInstance.RemoveUIEventListener(-3547910, this.OnMatchingConfirmBoxStartAnimEnd, this);
    const length = enLingBaoType.Max;
    for (let i = 0; i < length; i++) {
      let partLogic = this.m_LingBaoPartLogics[i];
      if (partLogic === null) {
        continue;
      }
      partLogic.Stop();
      partLogic = null;
    }
    this.ClearRenderLightNode();
  }
  DoBusinessHide() {
    this.SetRenderLightNodeActive(false);
  }
  DoBusinessAppear() {
    this.SetRenderLightNodeActive(true);
  }
  RefreshUI() {
  }
  ProcessLingBaoRoot() {
    N.CUICommonSystem.SetObjActive(this.lingBaoRoot.gameObject, true);
  }
  SetRenderLightNodeActive(isActive) {
    if (isActive) {
      if (this.m_puertProxyView.m_belongedFormScript.IsHided()) {
        bqlog.SGameLog.info("[LingBao] ts SetRenderLightNodeActive hide no open");
        return;
      }
    }
    bqlog.SGameLog.info("[LingBao] SetRenderLightNodeActive: {0}", isActive);
    N.CUICommonSystem.SetObjActive(this.renderLightNode, isActive);
  }
  ClearRenderLightNode() {
    if (this.renderLightNode === null) {
      CSharp.UnityEngine.GameObject.Destroy(this.renderLightNode);
    }
  }
  isCanShowLingbao(lingbaoIndex) {
    const isLowDevice = N.CUICommonSystem.GetCurrentDeviceIsLow() || (N.CUICommonSystem.IsLowMemoryDevice());
    if (this.m_data.m_Scene === N.enLingBaoScene.TeamRoom) {
      if (isLowDevice) {
        if (lingbaoIndex === 1) {
          bqlog.SGameLog.info("[LingBao] isLowDevice lingbaoIndex: {0}", lingbaoIndex);
          return false;
        }
      }
    }
    return true;
  }
  AddAndShowLingBao(lingbaoIndex, lingbaoShowData) {
    if (!this.isCanShowLingbao(lingbaoIndex)) {
      return;
    }
    N.CLingBaoUtility.BeginSample("LingBao.AddAndShowLingBao");
    bqlog.SGameLog.info("[LingBao] AddAndShowLingBao: {0}", lingbaoIndex);
    const lingbaoModeGo = this.lingBaoRoot.GetWidget(lingbaoIndex);
    N.CUICommonSystem.SetObjActive(lingbaoModeGo, true);
    this.SetRenderLightNodeActive(true);
    if (this.m_data.m_Scene === N.enLingBaoScene.TeamRoom) {
      if (lingbaoIndex === 1) {
        N.CLingBaoUtility.TeamOtherLingBaoIsLaoding = true;
      }
    }
    this.m_ShowLingBaoDatas[lingbaoIndex] = lingbaoShowData;
    const nestGo = lingbaoModeGo.GetComponent(puerts.$typeof(N.CUINestedWidget));
    const loadingScene = this.m_data.m_Scene;
    N.CUINestedWidgetUtils.RemoveAllListener(nestGo);
    N.CUINestedWidgetUtils.AddListener(nestGo, function (isSucceed, nw) {
      this.OnModeLoad(isSucceed, nw, loadingScene);
    });
    nestGo.LoadWidget(true);
    this.StopWaitTimer();
    N.CLingBaoUtility.EndSample("LingBao.AddAndShowLingBao");
  }
  DeleteLingBao(lingbaoIndex, startTeamRoomTimer) {
    const lingbaoModeGo = this.lingBaoRoot.GetWidget(lingbaoIndex);
    N.CUICommonSystem.SetObjActive(lingbaoModeGo, false);
    this.m_ShowLingBaoDatas[lingbaoIndex] = null;
    N.CLingBaoUtility.DelteLingBaoMode(lingbaoIndex);
    if (this.m_data.m_Scene == N.enLingBaoScene.TeamRoom) {
      if (lingbaoIndex === 1) {
        N.CLingBaoUtility.TeamOtherLingBaoIsLaoding = false;
        if (startTeamRoomTimer) {
          this.StartWaitTimer();
        }
      }
    }
  }
  GetLingBoaUid(lingbaoIndex) {
    const lingbaoShowData = this.m_ShowLingBaoDatas[lingbaoIndex];
    if (lingbaoShowData === null || (lingbaoShowData === undefined)) {
      return "";
    }
    return lingbaoShowData.m_Uid;
  }
  ClearAllScene() {
    this.ProcessAllSceneRegionDisplay(false);
    this.ProcessAllLingBaoDisplay(false);
    this.SetRenderLightNodeActive(false);
  }
  ProcessAllLingBaoDisplay(isOpen) {
    const length = this.lingBaoRoot.m_widgets.Length;
    for (let i = 0; i < length; i++) {
      N.CUICommonSystem.SetObjActive(this.lingBaoRoot.GetWidget(i), isOpen);
    }
  }
  ProcessAllSceneRegionDisplay(isOpen) {
    for (let i = 1; i < N.enLingBaoScene.Max; i++) {
      const sceneGo = this.GetSceneGoBySceneType(i);
      if (sceneGo === null) {
        continue;
      }
      N.CUICommonSystem.SetObjActive(sceneGo.gameObject, isOpen);
      bqlog.SGameLog.info("[LingBao] ProcessAllSceneRegionDisplay scene: {0} is null", i);
    }
  }
  GetSceneGoBySceneType(sceneType) {
    if (sceneType === N.enLingBaoScene.Lobby) {
      return this.lobbyRegion;
    }
    if (sceneType === N.enLingBaoScene.TeamRoom) {
      return this.teamRoomRegion;
    }
    if (sceneType === N.enLingBaoScene.Match) {
      return this.matchRegion;
    }
    if (sceneType === N.enLingBaoScene.LingBaoHome) {
      return this.lingBaoHome;
    }
    bqlog.SGameLog.info("[LingBao] GetSceneGoBySceneType scene: {0} is null", sceneType);
    return null;
  }
  ProcessSceneVisual() {
    const sceneType = this.m_data.m_Scene;
    const sceneGo = this.GetSceneGoBySceneType(sceneType);
    N.CUICommonSystem.SetObjActive(sceneGo.gameObject, true);
    const regionsLength = sceneGo.m_widgets.Length;
    for (let i = 0; i < regionsLength; i++) {
      const tempGo = sceneGo.GetWidget(i);
      let imageGo = tempGo.GetComponent(puerts.$typeof(N.CUIImage));
      if (imageGo === null) {
        imageGo = tempGo.AddComponent(puerts.$typeof(N.CUIImage));
        imageGo.color = new CSharp.UnityEngine.Color(0.7, 0.33, 0.37, 0.5);
      }
      if (N.CLingBaoUtility.m_VisialLingbaoRegion) {
        imageGo.enabled = true;
      }
      const pointCuicomponent = tempGo.GetComponent(puerts.$typeof(N.CUIComponent));
      const pointLegth = pointCuicomponent.m_widgets.Length;
      for (let j = 0; j < pointLegth; j++) {
        const tempPointGo = pointCuicomponent.GetWidget(j);
        let pointImageGo = tempPointGo.GetComponent(puerts.$typeof(N.CUIImage));
        if (pointImageGo === null) {
          pointImageGo = tempPointGo.AddComponent(puerts.$typeof(N.CUIImage));
          pointImageGo.color = new CSharp.UnityEngine.Color(0.2, 0.2, 0.2, 1);
        }
        if (N.CLingBaoUtility.m_VisialLingbaoRegion) {
          pointImageGo.enabled = true;
        }
      }
    }
  }
  GetSceneScreenRect(sceneType, rectIndex) {
    const sceneGo = this.GetSceneGoBySceneType(sceneType);
    const go = sceneGo.GetWidget(rectIndex);
    const rectTranfsorm = go.GetComponent(puerts.$typeof(CSharp.UnityEngine.RectTransform));
    return N.CLingBaoUtility.ConvertUIRegion2Screen(rectTranfsorm);
  }
  GetSceneRegionSize(sceneType) {
    let res = 0;
    const sceneGo = this.GetSceneGoBySceneType(sceneType);
    if (sceneGo === null) {
      res = sceneGo.m_widgets.Length;
    }
    return res;
  }
  GetSceneAllPoints(sceneType, rectIndex) {
    const points = Utils.NewList(N.CLingBaoPointData);
    const sceneGo = this.GetSceneGoBySceneType(sceneType);
    const go = sceneGo.GetWidget(rectIndex);
    const pointCuicomponent = go.GetComponent(puerts.$typeof(N.CUIComponent));
    const pointLegth = pointCuicomponent.m_widgets.Length;
    for (let j = 0; j < pointLegth; j++) {
      const lingBaoPoint = new N.CLingBaoPointData();
      const tempPointGo = pointCuicomponent.GetWidget(j);
      const rectTranfsorm = tempPointGo.GetComponent(puerts.$typeof(CSharp.UnityEngine.RectTransform));
      lingBaoPoint.m_Point = N.CLingBaoUtility.ConvertUIPos2Screen(rectTranfsorm);
      lingBaoPoint.m_Position = rectTranfsorm.position;
      lingBaoPoint.m_RegionIndex = rectIndex;
      points.Add(lingBaoPoint);
    }
    return points;
  }
  ProcessNoteNode() {
    bqlog.SGameLog.info("[LingBao] ProcessNoteNode");
    if (this.m_data.m_Scene === N.enLingBaoScene.Lobby) {
      const lingBaoSys = appInstance.GetSystem(CLingBaoSystem);
      let hasNew = false;
      const hasGift = false;
      if (lingBaoSys) {
        if (lingBaoSys.IsLingBaoWardrobeHasNewThings()) {
          hasNew = true;
        }
      }
      this.m_LingBaoPartLogics[0]?.TriggerGiftNoteNode(hasGift);
      this.m_LingBaoPartLogics[0]?.TriggerNewGetNoteNode(false);
      this.m_LingBaoPartLogics[0]?.TriggerWardrobeNoteNode(hasNew);
      return;
    }
    this.m_LingBaoPartLogics[0]?.TriggerGiftNoteNode(false);
    this.m_LingBaoPartLogics[0]?.TriggerNewGetNoteNode(false);
    this.m_LingBaoPartLogics[0]?.TriggerWardrobeNoteNode(false);
  }
  OnModeLoad(isSucceed, nw, loadingScene) {
    N.CLingBaoUtility.BeginSample("LingBao.OnModeLoad");
    const lingbaoIndex = Number(nw.gameObject.name);
    if (isSucceed) {
      if (nw !== null) {
        if (loadingScene !== this.m_data.m_Scene) {
          bqlog.SGameLog.info("[LingBao] OnModeLoad error scene changed drop, index:{0} loadingScene:{1} currentScene:{2}", lingbaoIndex, loadingScene, this.m_data.m_Scene);
          N.CLingBaoUtility.EndSample("LingBao.OnModeLoad");
          return;
        }
        if (this.m_data.m_Scene === N.enLingBaoScene.TeamRoom) {
          if (lingbaoIndex === 1) {
            if (N.CLingBaoUtility.TeamOtherLingBaoIsLaoding === false) {
              bqlog.SGameLog.error("[LingBao] OnModeLoad early return,not valid loadData");
              return;
            }
          }
        }
        if (this.m_LingBaoPartLogics[lingbaoIndex] === null || (this.m_LingBaoPartLogics[lingbaoIndex] === undefined)) {
          bqlog.SGameLog.info("[LingBao] OnModeLoad modeIndex:{0}", lingbaoIndex);
          this.InitialPartLogic(lingbaoIndex, nw, this.m_ShowLingBaoDatas[lingbaoIndex]);
        } else {
          this.m_LingBaoPartLogics[lingbaoIndex].SetAppearanceData(this.m_ShowLingBaoDatas[lingbaoIndex].m_lingBaoShowData);
        }
        if (this.m_data.m_Scene === N.enLingBaoScene.LingBaoHome) {
          this.m_LingBaoPartLogics[lingbaoIndex].SetCanDragRotate(true);
        } else {
          this.m_LingBaoPartLogics[lingbaoIndex].SetCanDragRotate(false);
        }
        this.m_LingBaoPartLogics[lingbaoIndex].SetCameraSizeByConfig(this.GetCamerSize());
        this.SetLingBaoMode(lingbaoIndex, nw.GetComponent(puerts.$typeof(CSharp.UnityEngine.RectTransform)), lingbaoIndex === 0, lingbaoIndex);
        if (this.m_data.m_Scene === N.enLingBaoScene.TeamRoom) {
          if (lingbaoIndex === 1) {
            N.CLingBaoUtility.TeamOtherLingBaoIsLaoding = false;
          }
        }
        this.ProcessNoteNode();
      }
    } else {
      bqlog.SGameLog.error("[LingBao] OnModeLoad nwName:{0} fail", nw.name);
    }
    N.CLingBaoUtility.EndSample("LingBao.OnModeLoad");
  }
  GetCamerSize() {
    if (this.m_data.m_Scene === N.enLingBaoScene.Lobby) {
      return 3;
    }
    if (this.m_data.m_Scene === N.enLingBaoScene.TeamRoom) {
      return 4;
    }
    if (this.m_data.m_Scene === N.enLingBaoScene.Match) {
      return 5;
    }
    if (this.m_data.m_Scene === N.enLingBaoScene.LingBaoHome) {
      return 6;
    }
    return 0;
  }
  InitialPartLogic(lingbaoType, nw, lingbaoShowData) {
    bqlog.SGameLog.debug("[LingBao] InitialPartLogic type:{0}", lingbaoType);
    const isLoadCamera = lingbaoType === enLingBaoType.Mode0;
    this.m_LingBaoPartLogics[lingbaoType] = new N.CSacredAnimalInteractPartLogic(0, lingbaoShowData.m_lingBaoShowData, null, CSharp.UnityEngine.Vector3.zero, isLoadCamera, this.renderLightNode);
    this.m_LingBaoPartLogics[lingbaoType].SetRootTrans(nw.WidgetTrans);
    this.m_LingBaoPartLogics[lingbaoType].Start();
  }
  SetLingBaoMode(lingbaoIndex, rectTranfsorm, isSelf, lingbaoMode) {
    const lingBaoData = new N.CLingBaoModeData();
    lingBaoData.m_ScenType = this.m_data.m_Scene;
    lingBaoData.m_StartPoint = N.CLingBaoUtility.GetSceneRegionInitialPoint(this.m_data.m_Scene, isSelf, lingbaoMode);
    lingBaoData.m_UIRoot = rectTranfsorm;
    lingBaoData.m_UIRoot.position = lingBaoData.m_StartPoint.m_Position;
    lingBaoData.SetCurrentPos(lingBaoData.m_StartPoint.m_Point, lingBaoData.m_StartPoint.m_Position);
    lingBaoData.m_SacredAnimalInteractPartLogic = this.m_LingBaoPartLogics[lingbaoIndex];
    if (this.m_data.m_Scene === N.enLingBaoScene.Lobby) {
      if (lingBaoData.m_SacredAnimalInteractPartLogic) {
        lingBaoData.m_SacredAnimalInteractPartLogic.ResetDragStatus();
      }
    }
    lingBaoData.m_AccompanylingBaoShowData = this.m_ShowLingBaoDatas[lingbaoIndex];
    N.CLingBaoUtility.AddLingBaoMode(lingbaoIndex, lingBaoData);
  }
  OnMatchingConfirmBoxStartAnimEnd(uiEvent) {
    bqlog.SGameLog.info("[LingBao] OnMatchingConfirmBoxStartAnimEnd");
    const sceneType = this.m_data.m_Scene;
    if (sceneType === N.enLingBaoScene.Match) {
      let i = 0;
      if (i < this.m_data.m_SceneModeNum) {
        const lingbaoModeGo = this.lingBaoRoot.GetWidget(i);
        N.CUICommonSystem.SetObjActive(lingbaoModeGo, true);
        i++;
        bqlog.SGameLog.info("[LingBao] OnMatchingConfirmBoxStartAnimEnd sceneType:{0} is not match", sceneType);
      }
    }
    bqlog.SGameLog.info("[LingBao] OnMatchingConfirmBoxStartAnimEnd sceneType:{0} is not match", sceneType);
  }
  StartWaitTimer() {
    bqlog.SGameLog.info("[LingBao] StartWaitTimer");
    this.lingBaoWaitTimer.EndTimer();
    this.lingBaoWaitTimer.StartTimer();
  }
  StopWaitTimer() {
    bqlog.SGameLog.debug("[LingBao] StopWaitTimer");
    this.lingBaoWaitTimer.EndTimer();
  }
  PlayTeamRoomAppearAnimation(lingbaoIndex, pos) {
    let trailNode = this.tail1.gameObject;
    if (lingbaoIndex === 0) {
      trailNode = this.tail1.gameObject;
    } else {
      if (lingbaoIndex === 1) {
        trailNode = this.tail2.gameObject;
      }
    }
    let targetNode = this.teamPoint1;
    if (lingbaoIndex === 0) {
      targetNode = this.teamPoint1;
    } else {
      if (lingbaoIndex === 1) {
        targetNode = this.teamPoint2;
      }
    }
    this.TryPlayTrailEffect(trailNode, this.teamRoomPlayerRegion1.m_widgets.get_Item(pos), targetNode);
    this.PlayTrailEffectTimer(lingbaoIndex);
  }
  TryPlayTrailEffect(trailNode, srcNode, targetNode) {
    trailNode.transform.position = srcNode.transform.position;
    const leanTween = trailNode.GetComponentInChildren(puerts.$typeof(N.LeanTweenVisual));
    if (!leanTween) {
      bqlog.SGameLog.info("[lingbao] PlayTrailEffect failed, leanTween is null");
      return;
    }
    leanTween.gameObject.transform.position = srcNode.transform.position;
    const srcRect = srcNode.GetComponent(puerts.$typeof(U.RectTransform));
    const targetRect = targetNode.GetComponent(puerts.$typeof(U.RectTransform));
    leanTween.restartOnEnable = true;
    const cnt = 2;
    for (let i = 0; i < cnt; i++) {
      const leantweenItem = leanTween?.GetLeanTweenItem(0, i);
      if (leantweenItem) {
        if (targetRect) {
          if (srcRect) {
            const targetLocalPos = srcRect.InverseTransformPoint(targetRect.position);
            leantweenItem.SetFrom(0);
            leantweenItem.SetTo((i === 0 ? targetLocalPos.x : targetLocalPos.y));
          }
        } else {
          bqlog.SGameLog.error("[lingbao] PlayTrailEffect failed, srcRect or targetRect is null");
        }
      }
    }
    N.CUICommonSystem.SetObjActive(trailNode.gameObject, false);
    N.CUICommonSystem.SetObjActive(trailNode.gameObject, true);
    this.PlaySound();
  }
  PlaySound() {
    N.CSoundManager.GetInstance().PostEvent("Play_UI_B51_xdgc_AvatarFly");
  }
  PlayTrailEffectTimer(lingbaoIndex) {
    if (lingbaoIndex === 0) {
      clearTimeout(this.trailTimer1);
      this.trailTimer1 = setTimeout(function () {
        this.ResetTrailObj(lingbaoIndex);
      }, 1 * 1000);
      return;
    }
    if (lingbaoIndex === 1) {
      clearTimeout(this.trialTimer2);
      this.trialTimer2 = setTimeout(function () {
        this.ResetTrailObj(lingbaoIndex);
      }, 1 * 1000);
    }
  }
  ResetTrailObj(lingbaoIndex) {
    if (lingbaoIndex === 0) {
      N.CUICommonSystem.SetObjActive(this.tail1.gameObject, false);
      return;
    }
    if (lingbaoIndex === 1) {
      N.CUICommonSystem.SetObjActive(this.tail2.gameObject, false);
    }
  }
}
export { CLingBaoDispalyViewData };
export { CLingBaoDispalyView as default };

