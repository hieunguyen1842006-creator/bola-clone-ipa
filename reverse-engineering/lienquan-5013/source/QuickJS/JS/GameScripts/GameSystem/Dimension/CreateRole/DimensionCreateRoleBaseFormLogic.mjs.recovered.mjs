/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import { PuertsEventRouter } from "gameframework";
import { Utils } from "../../../Util/Util.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import DimensionSystem from "../DimensionSystem.mjs";
import DimensionLogic from "../DimensionLogic.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";
import CachableBinder from "../../../Util/cachableBinder.mjs";

var EnCreateRoleUIState;
(function (EnCreateRoleUIState) {
  EnCreateRoleUIState.EN_None = 0;
  EnCreateRoleUIState[0] = "EN_None";
  EnCreateRoleUIState.EN_FullScreenEffect = 1;
  EnCreateRoleUIState[1] = "EN_FullScreenEffect";
  EnCreateRoleUIState.EN_PlayerCome = 2;
  EnCreateRoleUIState[2] = "EN_PlayerCome";
  EnCreateRoleUIState.EN_Gender = 3;
  EnCreateRoleUIState[3] = "EN_Gender";
  EnCreateRoleUIState.EN_Base = 4;
  EnCreateRoleUIState[4] = "EN_Base";
  EnCreateRoleUIState.EN_Closet = 5;
  EnCreateRoleUIState[5] = "EN_Closet";
  EnCreateRoleUIState.EN_UGC = 6;
  EnCreateRoleUIState[6] = "EN_UGC";
  EnCreateRoleUIState.EN_Finish = 7;
  EnCreateRoleUIState[7] = "EN_Finish";
  EnCreateRoleUIState.EN_Max = 8;
  EnCreateRoleUIState[8] = "EN_Max";
})(EnCreateRoleUIState || (EnCreateRoleUIState = {}));
class DimensionCreateRoleBaseFormLogic extends CFormLogic {
  OnBegin() {
    this.dimensionSystem = N.CDimensionSystem.GetInstance();
    N.CSoundManager.GetInstance().LoadBank("CiYuan_Lobby", N.enBankType.Lobby);
    N.CSoundManager.GetInstance().PostEvent("Play_CiYuan_CreatMusic");
  }
  OnEnd() {
    N.CSoundManager.GetInstance().PostEvent("Stop_CiYuan_CreatMusic");
    N.CSoundManager.GetInstance().UnLoadBank("CiYuan_Lobby");
  }
  OnRegisterEvent() {
    const eventRouter = appInstance.GetManager(PuertsEventRouter);
    appInstance.AddUIEventListener(1505048209, this.OnSkinItemClick, this);
    appInstance.AddUIEventListener(-1311221966, this.OnClosetItemClick, this);
    appInstance.AddUIEventListener(-973423998, this.MoveToNextStep, this);
    appInstance.AddUIEventListener(-1347775463, this.OpenCheckMessageBox, this);
    appInstance.AddUIEventListener(1646108964, this.OnChangeGender, this);
    appInstance.AddUIEventListener(-392180099, this.SaveBaseInfo, this);
    appInstance.AddUIEventListener(-152126027, this.SaveOutfit, this);
    appInstance.AddUIEventListener(-268031526, this.SyncUGCData, this);
    appInstance.AddUIEventListener(-10713350, this.JumpToUGCCampBtn, this);
    appInstance.AddEventHandler1(N.EventIDNew.Dimension_UGC_ReceiveData, this.OnReceiveCampUGCData, this, N.DimensionUGCCampData);
    appInstance.AddEventHandler(N.EventIDNew.SCID_DIMENSION_NTF, this.OnReceiveSvrUGCData, this);
    appInstance.AddEventHandler(N.EventIDNew.SCID_VIRTUAL_APPEARANCE_UGC_CHG_NTF, this.OnUGCChange, this);
    eventRouter.AddEventListener(DimensionLogic.Events.CreateRoleRsp, this.OnCreateRoleRsp, this);
    N.OLDSYS_CUIEventManager.GetInstance().AddUIEventListener(35414, CachableBinder.bind(this.SaveBaseInfo, this));
    N.OLDSYS_CUIEventManager.GetInstance().AddUIEventListener(35422, CachableBinder.bind(this.CancleSaveBaseInfo, this));
  }
  OnUnregisterEvent() {
    const eventRouter = appInstance.GetManager(PuertsEventRouter);
    appInstance.RemoveUIEventListener(1505048209, this.OnSkinItemClick, this);
    appInstance.RemoveUIEventListener(-1311221966, this.OnClosetItemClick, this);
    appInstance.RemoveUIEventListener(-973423998, this.MoveToNextStep, this);
    appInstance.RemoveUIEventListener(-1347775463, this.OpenCheckMessageBox, this);
    appInstance.RemoveUIEventListener(1646108964, this.OnChangeGender, this);
    appInstance.RemoveUIEventListener(-392180099, this.SaveBaseInfo, this);
    appInstance.RemoveUIEventListener(-152126027, this.SaveOutfit, this);
    appInstance.RemoveUIEventListener(-268031526, this.SyncUGCData, this);
    appInstance.RemoveUIEventListener(-10713350, this.JumpToUGCCampBtn, this);
    appInstance.RemoveEventHandler1(N.EventIDNew.Dimension_UGC_ReceiveData, this.OnReceiveCampUGCData, this, N.DimensionUGCCampData);
    appInstance.RemoveEventHandler(N.EventIDNew.SCID_DIMENSION_NTF, this.OnReceiveSvrUGCData, this);
    appInstance.RemoveEventHandler(N.EventIDNew.SCID_VIRTUAL_APPEARANCE_UGC_CHG_NTF, this.OnUGCChange, this);
    eventRouter.RemoveEventListener(DimensionLogic.Events.CreateRoleRsp, this.OnCreateRoleRsp, this);
    N.OLDSYS_CUIEventManager.GetInstance().RemoveUIEventListener(35414, CachableBinder.bind(this.SaveBaseInfo, this));
    N.OLDSYS_CUIEventManager.GetInstance().RemoveUIEventListener(35422, CachableBinder.bind(this.CancleSaveBaseInfo, this));
  }
  OnDimensionCreateRoleClose(_uievent) {
    if (N.CDimensionSystem.IsRoleCreated) {
      this.Stop();
      DimensionLogic.SetIsCreatingRole(false);
      return;
    }
    N.OLDSYS_CUIManager.instance.OpenMessageBoxCallBack(N.CTextManager.GetInstance().GetText("exitCreateRoleForm"), true, CachableBinder.bind(this.ExitCreateRoleFormConfirm, this), CachableBinder.bind(this.ExitCreateRoleFormCancle, this));
    this.m_view.SetCloseBtnGray(true);
  }
  ExitCreateRoleFormConfirm(_uievent) {
    this.CleanupVideoBeforeExit();
    this.Stop();
    DimensionLogic.SetIsCreatingRole(false);
    bqlog.SGameLog.info(" DimensionCreateRoleBaseFormLogic ExitCreateRoleFormConfirm ");
  }
  CleanupVideoBeforeExit() {
    const startTime = Date.now();
    bqlog.SGameLog.info("DimensionCreateRoleBaseFormLogic.CleanupVideoBeforeExit: 开始执行视频清理");
    try {
      const formLogic = this;
      return;
    } catch (error) {
      bqlog.SGameLog.error("DimensionCreateRoleBaseFormLogic.CleanupVideoBeforeExit: 清理视频时发生异常, 错误: {0}", error);
    }
  }
  ExitCreateRoleFormCancle(_uievent) {
    this.m_view.SetCloseBtnGray(false);
    bqlog.SGameLog.info(" DimensionCreateRoleBaseFormLogic ExitCreateRoleFormCancle ");
  }
  OnSkinItemClick(uiEvent) {
    if (this.viewData.uiState > EnCreateRoleUIState.EN_Base) {
      return;
    }
    const index = uiEvent.m_srcWidgetIndexInBelongedList;
    this.viewData.skinColorID = this.viewData.skinColorList[index].bID;
    this.m_view.RefreshSyncBtn();
  }
  OnClosetItemClick(uiEvent) {
    const index = uiEvent.m_srcWidgetIndexInBelongedList;
    this.viewData.closetSelectUsable = this.viewData.closetUsableList.get_Item(index);
    this.viewData.outfitSetData.TakeOnDimensionUseable(this.viewData.closetSelectUsable, true);
  }
  OnCreateRoleRsp(createRoleRsp) {
    if (createRoleRsp === null || (createRoleRsp === undefined || (createRoleRsp.Result === undefined || (createRoleRsp.Result.ResultId === undefined || (createRoleRsp.Result.ResultId !== 0))))) {
      bqlog.SGameLog.warning("DimensionCreateRoleBaseFormLogic.OnCreateRoleRsp error ResultId: {0}", createRoleRsp.Result.ResultId);
    } else {
      this.viewData.gender = createRoleRsp.DimensionMapInfo?.RoleInfo?.Gender ?? (this.viewData.gender);
      this.viewData.skinColorID = createRoleRsp.DimensionMapInfo?.RoleInfo?.SkinColorID ?? (this.viewData.skinColorID);
      bqlog.SGameLog.info("DimensionCreateRoleBaseFormLogic.OnCreateRoleRsp success");
    }
    this.viewData.closetUsableList = this.GetClosetList(true);
    this.MoveToTargetStep(EnCreateRoleUIState.EN_Closet);
  }
  OnChangeGender(_uiEvent) {
    if (this.viewData.uiState > EnCreateRoleUIState.EN_Base) {
      return;
    }
    const selectedGender = (this.viewData.gender === 1 ? 2 : 1);
    this.viewData.gender = selectedGender;
    this.viewData.closetUsableList = this.GetClosetList(false);
    this.viewData.closetSelectUsable = this.GetDefaultClosetUsable();
    this.m_view.RefreshSyncBtn();
  }
  MoveToNextStep() {
  }
  MoveToTargetStep(_targetStep) {
  }
  GetSkinColorList() {
    const dimensionSystem = appInstance.GetSystem(DimensionSystem);
    return dimensionSystem.GetSkinColorList();
  }
  GetClosetList(checkOwn) {
    const closetList = N.CDimensionSystem.GetAllDirectDispatchUseable(this.viewData.gender, checkOwn);
    return closetList;
  }
  GetDefaultClosetUsable() {
    for (let i = 0; i < this.viewData.closetUsableList.Count; i++) {
      const closetUsable = this.viewData.closetUsableList.get_Item(i);
      if (closetUsable.m_baseID === 7) {
        continue;
      }
      if (closetUsable.m_baseID === 8) {
        return closetUsable;
      }
    }
    if (this.viewData?.closetUsableList != null) {
      if (this.viewData?.closetUsableList.Count > 0) {
        return this.viewData.closetUsableList.get_Item(0);
      }
    }
    return new N.CDimensionUseable();
  }
  InitOutfitSetData() {
    const outfitSetData = new N.CDimensionOutfitSetData(this.viewData.gender, this.viewData.skinColorID);
    outfitSetData.TryWearDefaultUnitUseable();
    this.viewData.outfitSetData = outfitSetData;
  }
  OpenCheckMessageBox() {
    const content = (this.m_view.IsUGCBaseDataDiff() ? N.CTextManager.GetInstance().GetText("CreateRole_SkinConfirmMessageBox_Content_DiffData") : N.CTextManager.GetInstance().GetText("CreateRole_SkinConfirmMessageBox_Content"));
    N.OLDSYS_CUIManager.instance.OpenMessageBoxWithCancelAndDelayTime(content, 35414, 35422);
    this.m_view.SetCloseBtnGray(true);
  }
  SaveBaseInfo() {
    const dimensionSystem = appInstance.GetSystem(DimensionSystem);
    dimensionSystem.ReqCreateRole(this.viewData.gender, this.viewData.skinColorID);
    N.CMiShuSystem.SendUIClickToServer(CSharp.Assets.Scripts.GameSystem.enUIClickReprotID.rp_DimensionCreateRole_ClickCreate);
    this.m_view.SetCloseBtnGray(false);
  }
  CancleSaveBaseInfo() {
    this.m_view.SetCloseBtnGray(false);
  }
  SaveOutfit() {
    this.dimensionSystem.ReqDimensionSetCustonOutfit(0, this.viewData.outfitSetData, false);
    this.MoveToTargetStep(EnCreateRoleUIState.EN_UGC);
    bqlog.SGameLog.info("DimensionCreateRoleBaseFormLogic.SaveOutfit");
  }
  SyncUGCData() {
    if (this.m_view.IsUGCBaseDataValid()) {
      this.viewData.gender = this.viewData.ugcBaseData?.Gender ?? (0);
      this.viewData.skinColorID = this.viewData.ugcBaseData?.SkinColorID ?? (0);
      this.viewData.closetUsableList = this.GetClosetList(false);
      this.viewData.closetSelectUsable = this.GetDefaultClosetUsable();
      if (this.viewData.uiState < EnCreateRoleUIState.EN_Base) {
        this.MoveToTargetStep(EnCreateRoleUIState.EN_Base);
        return;
      }
      if (this.viewData.uiState === EnCreateRoleUIState.EN_Base) {
        this.m_view.SetData(this.viewData);
        return;
      }
    }
    N.CMessageBoxHelper.GetInstance().OpenTips("DimensionCreateRole_UGC_SyncDataError", true);
  }
  GetUGCData() {
    this.viewData.ugcBaseData = this.GetSvrUGCData();
    if (!this.m_view.IsUGCBaseDataValid1(this.viewData.ugcBaseData)) {
      N.CDimensionUtility.SendUGCDataRequestToCamp();
    }
  }
  GetSvrUGCData() {
    const ugcData = new N.DimensionUGCCampData();
    ugcData.Gender = N.CDimensionSystem.GetDimensionServerGender();
    ugcData.SkinColorID = N.CDimensionSystem.GetDimensionServerSkinColorID();
    return ugcData;
  }
  OnReceiveCampUGCData(ugcData) {
    this.viewData.ugcBaseData = ugcData;
    if (this.viewData.uiState === EnCreateRoleUIState.EN_Gender || (this.viewData.uiState === EnCreateRoleUIState.EN_Base)) {
      bqlog.SGameLog.info(" UpdateUgc OnReceiveCampUGCData ");
      this.TryOpenSyncMessageBox();
    }
  }
  OnReceiveSvrUGCData() {
    this.viewData.ugcBaseData = this.GetSvrUGCData();
    if (this.viewData.uiState === EnCreateRoleUIState.EN_UGC) {
      bqlog.SGameLog.info(" UpdateUgc OnReceiveSvrUGCData ");
      this.TryOpenSyncMessageBox();
    }
  }
  OnUGCChange() {
    bqlog.SGameLog.info(" DimensionCreateRoleBaseFormLogic OnUGCChange ");
    this.OnReceiveSvrUGCData();
    this.m_view.UpdateUgc();
  }
  TryOpenSyncMessageBox() {
    if (!this.m_view.IsUGCBaseDataValid() || (!N.CDimensionSystem.IsRoleCreated)) {
      return;
    }
    bqlog.SGameLog.info("  TryOpenSyncMessageBox ");
  }
  JumpToUGCCampBtn() {
    N.CDimensionUtility.JumpToDimensionUGCCamp(N.CampSceneEnum.DimensionUGCEdit);
    N.CMiShuSystem.SendUIClickToServer(CSharp.Assets.Scripts.GameSystem.enUIClickReprotID.rp_DimensionCreateRole_ClickJumpUGC);
  }
  OnFinish() {
    const heroId = Utils.GetMultiAreaGlobalInfoValue(1027);
    bqlog.SGameLog.info("todo  OnFinish heroId:{0} ", heroId);
    N.CUICommonSystem.JumpForm(N.RES_GAME_ENTRANCE_TYPE.RES_GAME_ENTRANCE_SKIN_DETAIL_PAGE, heroId, 0);
    DimensionLogic.SetIsCreatingRole(false);
  }
}
export { EnCreateRoleUIState };
export { DimensionCreateRoleBaseFormLogic as default };

