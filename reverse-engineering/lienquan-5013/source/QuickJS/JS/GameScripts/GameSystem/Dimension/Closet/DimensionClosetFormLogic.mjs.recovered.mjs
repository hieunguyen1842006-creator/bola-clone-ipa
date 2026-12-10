/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import DimensionClosetFormView from "./DimensionClosetFormView.mjs";
import { DimensionClosetFormViewData } from "./DimensionClosetFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { Utils } from "../../../Util/Util.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";
import DimensionLogic from "../DimensionLogic.mjs";

class DimensionClosetFormLogic extends CFormLogic {
  constructor() {
    this.viewData = new DimensionClosetFormViewData();
    this.noSaveTipInCurWeekKey = "DimensionCloset_NoSaveTipInCurWeek";
    this.firstEquipWeaponSaveKey = "DimensionCloset_FirstEquipWeapon";
    this.waitCloseSelf = false;
    this.OnDLCDownloadFinished = function (_dlcId) {
      if (!this.m_view.isPartLoading) {
        if (!this.m_view.IsDownloadingTipsShowing()) {
          return;
        }
      }
      const hasUndownloaded = this.HasUndownloadedPartsInOutfit();
      const tipsShowing = this.m_view.IsDownloadingTipsShowing();
      bqlog.SGameLog.info("[DimensionCloset] OnDLCDownloadFinished: dlcId={0}, hasUndownloaded={1}, tipsShowing={2}", _dlcId, hasUndownloaded, tipsShowing);
      if (hasUndownloaded) {
        this.m_view.SetPartLoadingState(true);
        return;
      }
      const isMisjudgedNotReady = !tipsShowing;
      if (isMisjudgedNotReady) {
        this.m_view.RefreshActorDisplay(true, false, true, true, false);
        this.m_view.SetPartLoadingState(false);
        return;
      }
      this.m_view.RefreshActorDisplay(true, false, true, false, false);
      this.m_view.ShowModelAfterDlcReady();
    };
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return DimensionLogic.DimensionFormPaths.DimensionClosetPath;
  }
  SetView(cmp) {
    return new DimensionClosetFormView(cmp);
  }
  OnEnter() {
    this.dimensionSystem = N.CDimensionSystem.GetInstance();
    this.waitCloseSelf = false;
    N.CSoundManager.GetInstance().LoadBank("CiYuan_Lobby", N.enBankType.Lobby);
    if (N.CUICommonSystem.GetCurrentDeviceIsLow()) {
      this.m_view.m_puertProxyView.StartCoroutine(puerts.cs_generator(this.DelayOnBegin()));
      return;
    }
    this.m_view.OpenLowView();
    this.OnRegisterEvent();
    this.OnBegin();
  }
  *DelayOnBegin() {
    yield null;
    if (this === null || (this.m_view === null || (this.m_view.m_puertProxyView === null || (this.m_view.m_puertProxyView.gameObject === null)))) {
      return undefined;
    }
    this.m_view.OpenLowView();
    this.OnRegisterEvent();
    this.OnBegin();
  }
  OnLeave() {
    N.CSoundManager.GetInstance().UnLoadBank("CiYuan_Lobby");
    this.OnUnregisterEvent();
    this.OnEnd();
  }
  OnRegisterEvent() {
    appInstance.AddUIEventListener(-1827762944, this.OnSortTypeChanged, this);
    appInstance.AddUIEventListener(579213740, this.OnMenuClick, this);
    appInstance.AddUIEventListener(-1443232300, this.OnUnitItemClick, this);
    appInstance.AddUIEventListener(1305591026, this.OnWearGroupItemClick, this);
    appInstance.AddUIEventListener(49730779, this.OnSaveAndExit, this);
    appInstance.AddUIEventListener(-1432238671, this.OnNotSaveExit, this);
    appInstance.AddUIEventListener(-1572352462, this.OnUnitExpTimeEnd, this);
    appInstance.AddUIEventListener(-546284036, this.OnDimensionModelClick, this);
    appInstance.AddEventHandler1(N.EventIDNew.Dimension_OutfitUpdate, this.OnOutfitUpdate, this, CSharp.System.UInt32);
    appInstance.AddEventHandler(N.EventIDNew.Dimension_RspFromOutfitUpdate, this.RspFromOutfitUpdate, this);
    appInstance.AddEventHandler(N.EventIDNew.Dimension_OutfitIndexUpdate, this.OnOutfitIndexUpdate, this);
    appInstance.AddUIEventListener(1063603839, this.OnFormAppear, this);
    appInstance.AddUIEventListener(-684517807, this.JumpDimensionUGCCamp, this);
    Utils.TsAddEventListener(DimensionLogic.Events.ChangeGenderRsp, this.OnChangeGenderRsp, this);
    appInstance.AddEventHandler(N.EventIDNew.SCID_VIRTUAL_APPEARANCE_UGC_CHG_NTF, this.OnRefreshUgcPanel, this);
    appInstance.AddUIEventListener(2122062533, this.WearGroupBtnClick, this);
    appInstance.AddUIEventListener(-1803592877, this.WearGroupCloseBtnClick, this);
    appInstance.AddUIEventListener(1883143862, this.SetSwitchGenderBtnClick, this);
    appInstance.AddUIEventListener(-585714131, this.SetRevertBtnClick, this);
    appInstance.AddUIEventListener(1272973894, this.InBattleBtnClick, this);
    appInstance.AddUIEventListener(-1653986109, this.UgcCreatOrResetBtnClick, this);
    N.EventID.DLC_DOWNLOAD_FINISHED.AddEventHandler(this.OnDLCDownloadFinished);
  }
  OnUnregisterEvent() {
    appInstance.RemoveUIEventListener(-1827762944, this.OnSortTypeChanged, this);
    appInstance.RemoveUIEventListener(579213740, this.OnMenuClick, this);
    appInstance.RemoveUIEventListener(-1443232300, this.OnUnitItemClick, this);
    appInstance.RemoveUIEventListener(1305591026, this.OnWearGroupItemClick, this);
    appInstance.RemoveUIEventListener(49730779, this.OnSaveAndExit, this);
    appInstance.RemoveUIEventListener(-1432238671, this.OnNotSaveExit, this);
    appInstance.RemoveUIEventListener(-1572352462, this.OnUnitExpTimeEnd, this);
    appInstance.RemoveUIEventListener(-546284036, this.OnDimensionModelClick, this);
    appInstance.RemoveEventHandler1(N.EventIDNew.Dimension_OutfitUpdate, this.OnOutfitUpdate, this, CSharp.System.UInt32);
    appInstance.RemoveEventHandler(N.EventIDNew.Dimension_RspFromOutfitUpdate, this.RspFromOutfitUpdate, this);
    appInstance.RemoveEventHandler(N.EventIDNew.Dimension_OutfitIndexUpdate, this.OnOutfitIndexUpdate, this);
    appInstance.RemoveUIEventListener(1063603839, this.OnFormAppear, this);
    appInstance.RemoveUIEventListener(-684517807, this.JumpDimensionUGCCamp, this);
    Utils.TsRemoveEventListener(DimensionLogic.Events.ChangeGenderRsp, this.OnChangeGenderRsp, this);
    appInstance.RemoveEventHandler(N.EventIDNew.SCID_VIRTUAL_APPEARANCE_UGC_CHG_NTF, this.OnRefreshUgcPanel, this);
    appInstance.RemoveUIEventListener(2122062533, this.WearGroupBtnClick, this);
    appInstance.RemoveUIEventListener(-1803592877, this.WearGroupCloseBtnClick, this);
    appInstance.RemoveUIEventListener(1883143862, this.SetSwitchGenderBtnClick, this);
    appInstance.RemoveUIEventListener(-585714131, this.SetRevertBtnClick, this);
    appInstance.RemoveUIEventListener(1272973894, this.InBattleBtnClick, this);
    appInstance.RemoveUIEventListener(-1653986109, this.UgcCreatOrResetBtnClick, this);
    N.EventID.DLC_DOWNLOAD_FINISHED.RemoveEventHandler(this.OnDLCDownloadFinished);
  }
  OnBegin() {
    this.viewData.originPlayerDimensionData = N.CDimensionSystem.GetCurPlayerDimensionData();
    if (this.viewData.originPlayerDimensionData === null) {
      N.console.error("找不到玩家的次元穿搭数据");
      this.Stop();
      return;
    }
    this.BuildFormViewData();
    this.m_view.SetCloseBtnClick(function () {
      if (!this.viewData.IsOriginOutfit()) {
        if (this.IsCurrentWeekCanTipSave()) {
          const messageTip = N.CTextManager.GetInstance().GetText("DimensionCloset_ExitSaveTip");
          const confirmStr = N.CTextManager.GetInstance().GetText("Save");
          const cancelStr = N.CTextManager.GetInstance().GetText("DimensionCloset_NotSaveExit");
          const toggleTip = N.CTextManager.GetInstance().GetText("DimensionCloset_NotShowTipCurWeek");
          N.CMessageBoxHelper.GetInstance().OpenMessageBoxWithToggle(messageTip, 49730779, -1432238671, null, toggleTip, confirmStr, cancelStr);
        }
      } else {
        this.SetCurShowUseableNewGetRedPoint();
        this.Stop();
      }
      N.OLDSYS_CUIEventManager.GetInstance().DispatchUIEvent(35421);
    });
    this.m_view.SetSaveBtnClick(function () {
      if (this.SaveCurOutfitSet()) {
        this.m_view.ShowItemRefreshEffect(true);
      }
    });
    this.m_view.SetOutfitGoShopBtnClick(function () {
      this.JumpToShop();
      this.m_view.SetData(this.viewData);
    });
    this.m_view.SetUnitGoShopBtnClick(function () {
      this.JumpToShop();
      this.m_view.SetData(this.viewData);
    });
    this.m_view.SetDetailInfoBtnClick(function () {
      if (this.viewData.curPreviewDimensionUseable) {
        N.CDimensionUtility.EnterDimensionDetailInfoByUseable(this.viewData.curPreviewDimensionUseable);
      }
    });
    this.m_view.RegistListEnableEvent();
    this.m_view.SetData(this.viewData);
    if (!this.GuardOutfitDlcNotReady()) {
      this.m_view.RefreshActorDisplay(false, true, false, true);
      this.m_view.SetPartLoadingState(false);
    }
    this.OnRefreshUgcPanel();
    this.m_view.ScrollToSelectedItem();
    this.m_view.ShowItemRefreshEffect();
  }
  OnEnd() {
  }
  BuildFormViewData() {
    N.CLingBaoUtility.BeginSample("Dimension.Closet.BuildFormViewData");
    let heroId = 0;
    if (this.m_startParam instanceof N.CDimensionClosetFormLogicEnterParam) {
      heroId = this.m_startParam.m_heroID;
    }
    if (heroId <= 0) {
      heroId = N.GameDataMgr.GetGlobeValue(1027);
    }
    this.viewData.heroId = heroId;
    this.InitMenuData();
    const curMenuType = this.viewData.mainMenuType;
    N.TLogReportMgr.instance.ReportCustomEvent(5067, curMenuType);
    this.viewData.sortTypeIndex = 0;
    this.viewData.showWearGroupList = false;
    N.CLingBaoUtility.BeginSample("Dimension.Closet.BuildFormViewData.curDimensionOutfitSetData");
    this.viewData.curDimensionOutfitSetData = this.viewData.originPlayerDimensionData.GetChoiceOutfitSetData().GetClone();
    N.CLingBaoUtility.EndSample("Dimension.Closet.BuildFormViewData.curDimensionOutfitSetData");
    this.RefreshItemData();
    this.RefreshPreviewDimensionUseable();
    N.CLingBaoUtility.EndSample("Dimension.Closet.BuildFormViewData");
  }
  InitMenuData() {
    N.CLingBaoUtility.BeginSample("Dimension.Closet.InitMenuData");
    this.viewData.mainMenuTypeList.length = 0;
    for (let i = N.enDimensionClosetMenuType.None + 1; i < N.enDimensionClosetMenuType.Max; i++) {
      const isOpen = N.CDimensionSystem.IsMenuOpen(i);
      if (isOpen) {
        if (i === N.enDimensionClosetMenuType.Weapon) {
          this.viewData.mainMenuTypeList.splice(0, 0, i);
        } else {
          if (i === N.enDimensionClosetMenuType.FaceModel) {
            let isAdd = false;
            for (let j = 0; j < this.viewData.mainMenuTypeList.length; j++) {
              if (this.viewData.mainMenuTypeList[j] > N.enDimensionClosetMenuType.LowerBody) {
                this.viewData.mainMenuTypeList.splice(j, 0, i);
                isAdd = true;
                break;
              }
            }
            if (!isAdd) {
              this.viewData.mainMenuTypeList.push(i);
              this.viewData.mainMenuTypeList.push(i);
            }
          } else {
            this.viewData.mainMenuTypeList.push(i);
          }
        }
      }
    }
    if (this.m_startParam instanceof N.CDimensionClosetFormLogicEnterParam) {
      const targetMenuType = this.m_startParam.m_menuType;
      if (targetMenuType !== N.enDimensionClosetMenuType.None) {
        this.viewData.mainMenuType = targetMenuType;
      }
    }
    this.viewData.noRedDotMenuDict.clear();
    N.CLingBaoUtility.EndSample("Dimension.Closet.InitMenuData");
  }
  RefreshItemData() {
    N.CLingBaoUtility.BeginSample("Dimension.Closet.RefreshItemData");
    const curSelectMenuType = this.viewData.GetCurSelectMenuType();
    this.viewData.showDimensionUseables = N.CDimensionSystem.GetAllUseableByMenuType(curSelectMenuType, this.viewData.curDimensionOutfitSetData.m_gender, true);
    this.RefreshItemDataBySortType();
    N.CLingBaoUtility.EndSample("Dimension.Closet.RefreshItemData");
  }
  RefreshItemDataBySortType() {
    N.CLingBaoUtility.BeginSample("Dimension.Closet.RefreshItemDataBySortType");
    if (this.viewData.GetCurSelectMenuType() === N.enDimensionClosetMenuType.FaceModel) {
      N.CDimensionSystem.SortDimensionUseablesByOnSaleTime(this.viewData.showDimensionUseables);
      return;
    }
    if (this.viewData.sortTypeIndex === 0) {
      N.CDimensionSystem.SortDimensionUseablesByQuality(this.viewData.showDimensionUseables);
    } else {
      if (this.viewData.sortTypeIndex === 1) {
        N.CDimensionSystem.SortDimensionUseablesByOnSaleTime(this.viewData.showDimensionUseables);
      }
    }
    N.CLingBaoUtility.EndSample("Dimension.Closet.RefreshItemDataBySortType");
  }
  RefreshPreviewDimensionUseable() {
    N.CLingBaoUtility.BeginSample("Dimension.Closet.RefreshPreviewDimensionUseable");
    this.viewData.curPreviewDimensionUseable = null;
    for (let i = 0; i < this.viewData.showDimensionUseables.Count; i++) {
      const dimensionUseable = this.viewData.showDimensionUseables.get_Item(i);
      if (this.viewData.curDimensionOutfitSetData.IsWearDimensionUseable(dimensionUseable)) {
        this.viewData.curPreviewDimensionUseable = dimensionUseable;
        break;
      }
    }
    N.CLingBaoUtility.EndSample("Dimension.Closet.RefreshPreviewDimensionUseable");
  }
  HasIncompatiblePartsInOutfit() {
    const outfitData = this.viewData.curDimensionOutfitSetData;
    if (!outfitData) {
      return false;
    }
    const parts = outfitData.m_dimensionParts;
    L1: for (let i = 0; i < parts.Length; i++) {
      const partData = parts.get_Item(i);
      let useable = null;
      for (let ct = 0; ct < N.enDimensionContainerType.MaxNum; ct++) {
        useable = N.CDimensionSystem.GetDimensionUseableByID(partData.m_id, ct);
        if (useable) {
          continue L1;
        }
      }
      if (useable) {
        if (useable.IsCannotUse()) {
          return true;
        }
      }
    }
    return false;
  }
  HasUndownloadedPartsInOutfit() {
    const outfitData = this.viewData.curDimensionOutfitSetData;
    if (!outfitData) {
      return false;
    }
    const parts = outfitData.m_dimensionParts;
    L1: for (let i = 0; i < parts.Length; i++) {
      const partData = parts.get_Item(i);
      if (partData.m_id === 0) {
        continue;
      }
      let useable = null;
      for (let ct = 0; ct < N.enDimensionContainerType.MaxNum; ct++) {
        useable = N.CDimensionSystem.GetDimensionUseableByID(partData.m_id, ct);
        if (useable) {
          continue L1;
        }
      }
      if (useable) {
        if (!this.IsClosetPartDlcDownloaded(useable)) {
          return true;
        }
      }
    }
    return false;
  }
  GuardOutfitDlcNotReady(allowDelayShow) {
    if (!this.HasUndownloadedPartsInOutfit()) {
      return false;
    }
    this.m_view.SetPartLoadingState(true, allowDelayShow);
    return true;
  }
  SaveCurOutfitSet(checkWeapon) {
    const {curDimensionOutfitSetData} = this.viewData;
    if (this.HasIncompatiblePartsInOutfit()) {
      const noticeTip = N.CTextManager.GetInstance().GetText("DimensionCloset_CommonCannotUseTip");
      N.CMessageBoxHelper.GetInstance().OpenTips(noticeTip);
      return false;
    }
    if (this.HasUndownloadedPartsInOutfit()) {
      noticeTip = N.CTextManager.GetInstance().GetText("DimensionCloset_DlcNotReadyTip");
      N.CMessageBoxHelper.GetInstance().OpenTips(noticeTip);
      return false;
    }
    const textManager = N.CTextManager.GetInstance();
    if (checkWeapon) {
      if (curDimensionOutfitSetData.HasWeapon()) {
        if (this.IsFirstEqipWeapon()) {
          const content = textManager.GetText("Dinsion_Closet_EquipWeaponPopupContent");
          const confirmBtnName = textManager.GetText("Nobe_Tip_Button_2");
          N.CMessageBoxHelper.GetInstance().OpenMessageBoxAction(content, function () {
            this.SetFirstEqipWeaponSave();
            if (this.SaveCurOutfitSet(false)) {
              this.m_view.ShowItemRefreshEffect(true);
            }
          }, null, null, confirmBtnName);
          return false;
        }
      }
    }
    this.ReqSaveOutfitSet();
    return true;
  }
  ReqSaveOutfitSet() {
    this.dimensionSystem.ReqDimensionSetCustonOutfit(this.viewData.originPlayerDimensionData.m_choiceOutfitIndex, this.viewData.curDimensionOutfitSetData, true);
    N.CMiShuSystem.SendUIClickToServer(N.enUIClickReportID.rp_DimensionCloset_SaveOutfit);
  }
  IsFirstEqipWeapon() {
    const roleInfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    const saveKey = (roleInfo ? N.CRoleInfo.GetPlayerPrefKey(this.firstEquipWeaponSaveKey) : this.firstEquipWeaponSaveKey);
    const value = N.CUIUtility.GetIntValueToPlayerPrefeb(saveKey, 0);
    return value === 0;
  }
  SetFirstEqipWeaponSave() {
    const roleInfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    const saveKey = (roleInfo ? N.CRoleInfo.GetPlayerPrefKey(this.firstEquipWeaponSaveKey) : this.firstEquipWeaponSaveKey);
    N.CUIUtility.SetIntValueToPlayerPrefeb(saveKey, Number(N.CRoleInfo.GetCurrentUTCTime()));
  }
  JumpToShop() {
    appInstance.DispatchUIEvent(85, null);
  }
  OnSortTypeChanged(uiEvent) {
    if (this.viewData.sortTypeIndex === uiEvent.m_srcWidgetIndexInBelongedList) {
      return;
    }
    this.viewData.sortTypeIndex = uiEvent.m_srcWidgetIndexInBelongedList;
    this.RefreshItemDataBySortType();
    this.m_view.RefreshUnitItemPart();
    N.TLogReportMgr.instance.ReportCustomEvent(5068, this.viewData.sortTypeIndex);
  }
  OnMenuClick(uiEvent) {
    const intParam = uiEvent.m_customizedParams;
    if (intParam === null) {
      return;
    }
    if (this.viewData.mainMenuType === intParam.m_value) {
      return;
    }
    this.SetCurShowUseableNewGetRedPoint();
    const oldPosType = this.viewData.GetDimensionPositionType();
    this.viewData.mainMenuType = intParam.m_value;
    this.RefreshItemData();
    this.RefreshPreviewDimensionUseable();
    this.m_view.SetData(this.viewData);
    this.m_view.ScrollToSelectedItem();
    this.m_view.ShowItemRefreshEffect();
    const newPosType = this.viewData.GetDimensionPositionType();
    if (oldPosType !== newPosType) {
      this.m_view.SetActorPositionType(true, true);
    }
    this.CheckFacialExpTips();
    N.TLogReportMgr.instance.ReportCustomEvent(5067, this.viewData.mainMenuType);
  }
  OnUnitItemClick(uiEvent) {
    const curDimensionUseable = uiEvent.m_customizedParams;
    if (curDimensionUseable.IsCannotUse()) {
      if (this.viewData.GetCurSelectMenuType() === N.enDimensionClosetMenuType.FaceModel) {
        const noticeTip = N.CTextManager.GetInstance().GetText("DimensionCloset_FaceModelCannotUseTip");
        N.CMessageBoxHelper.GetInstance().OpenTips(noticeTip);
      } else {
        noticeTip = N.CTextManager.GetInstance().GetText("DimensionCloset_CommonCannotUseTip");
        N.CMessageBoxHelper.GetInstance().OpenTips(noticeTip);
      }
      this.SetNewGetRedPoint(curDimensionUseable);
      this.m_view.SetData(this.viewData);
      return;
    }
    if (this.viewData.GetCurSelectMenuType() === N.enDimensionClosetMenuType.FacialExp) {
      const configRef = puerts.$ref();
      if (this.viewData.curDimensionOutfitSetData.IsWearFacemodelUseable(configRef)) {
        noticeTip = N.CTextManager.GetInstance().GetText("DimensionCloset_CannotWearByFaceModel");
        N.CMessageBoxHelper.GetInstance().OpenTips(noticeTip);
      }
    }
    if (this.viewData.curPreviewDimensionUseable === null) {
      if (this.viewData.curPreviewDimensionUseable.m_baseID === curDimensionUseable.m_baseID) {
        this.viewData.curPreviewDimensionUseable = null;
        this.viewData.curDimensionOutfitSetData.TakeOffDimensionUseable(curDimensionUseable);
        N.TLogReportMgr.instance.ReportCustomEvent(5069, curDimensionUseable.m_baseID);
      }
    } else {
      this.viewData.curPreviewDimensionUseable = curDimensionUseable;
      this.viewData.curDimensionOutfitSetData.TakeOnDimensionUseable(curDimensionUseable, true);
      N.TLogReportMgr.instance.ReportCustomEvent(5070, curDimensionUseable.m_baseID);
    }
    this.SetNewGetRedPoint(curDimensionUseable);
    this.m_view.SetData(this.viewData);
    if (!this.GuardOutfitDlcNotReady(true)) {
      this.m_view.RefreshActorDisplay(true, false, true, true, false);
      this.m_view.SetPartLoadingState(false);
    }
  }
  SetNewGetRedPoint(useable) {
    useable.SetNewGetRedPointAndAnother();
  }
  SetCurShowUseableNewGetRedPoint() {
    let i = 0;
    let count = this.viewData.showDimensionUseables.Count;
    while (i < count) {
      this.SetNewGetRedPoint(this.viewData.showDimensionUseables.get_Item(i));
      i++;
    }
  }
  IsClosetPartDlcDownloaded(useable) {
    if (useable === null) {
      return true;
    }
    const baseID = useable.m_baseID;
    if (baseID === 0) {
      return true;
    }
    const gender = (useable.m_dimensionGender === 2 ? 2 : 1);
    if (N.CDimensionSystem.IsDefaultUseable(baseID, gender)) {
      bqlog.SGameLog.info("[DimensionCloset] IsClosetPartDlcDownloaded baseID={0} isDefault=true, treat as ready", baseID);
      return true;
    }
    const useableType = useable.m_type;
    const isLow = N.GameSettings.RenderQuality >= N.SGameRenderQuality.Low;
    if (useableType === N.COM_ITEM_TYPE.COM_OBJTYPE_DIMENSION_OUTFIT) {
      const outfitUseable = useable;
      if (outfitUseable === null) {
        return true;
      }
      const partIDs = outfitUseable.m_partIDs;
      const partCount = partIDs.Count;
      let allReady = true;
      for (let i = 0; i < partCount; i++) {
        const partId = partIDs.get_Item(i);
        if (partId === 0) {
          continue;
        }
        const partReady = N.CDimensionHelper.IsDimensionPartResourceReady(partId, isLow, true, true);
        if (!partReady) {
          allReady = false;
        }
      }
      bqlog.SGameLog.info("[DimensionCloset] IsClosetPartDlcDownloaded outfit baseID={0} partCount={1} allReady={2}", baseID, partCount, allReady);
      return allReady;
    }
    if (useableType === N.COM_ITEM_TYPE.COM_OBJTYPE_DIMENSION_UNIT) {
      const ready = N.CDimensionHelper.IsDimensionPartResourceReady(baseID, isLow, true, true);
      bqlog.SGameLog.info("[DimensionCloset] IsClosetPartDlcDownloaded part baseID={0} ready={1}", baseID, ready);
      return ready;
    }
    bqlog.SGameLog.info("[DimensionCloset] IsClosetPartDlcDownloaded unknown type={0} baseID={1}, treat as ready", useableType, baseID);
    return true;
  }
  OnWearGroupItemClick(uiEvent) {
    const intParam = uiEvent.m_customizedParams;
    if (intParam === null) {
      return;
    }
    if (this.viewData.originPlayerDimensionData.m_choiceOutfitIndex === intParam.m_value) {
      return;
    }
    this.dimensionSystem.ReqDimensionSetCustomOutfitIndex(intParam.m_value);
    N.TLogReportMgr.instance.ReportCustomEvent(5071, intParam.m_value);
  }
  OnRefreshUgcPanel() {
    this.m_view.RefreshUgcImg();
    this.m_view.RefreshUgcBtnText();
  }
  OnSaveAndExit(_uiEvent) {
    this.HandleToggleCheckState();
    this.SetCurShowUseableNewGetRedPoint();
    this.waitCloseSelf = true;
    this.SaveCurOutfitSet();
  }
  OnNotSaveExit(_uiEvent) {
    this.HandleToggleCheckState();
    this.SetCurShowUseableNewGetRedPoint();
    this.Stop();
  }
  OnUnitExpTimeEnd(_uiEvent) {
    N.console.log("[flash ts log] 有道具过期了，触发刷新");
    this.RefreshItemData();
    this.m_view.SetData(this.viewData);
  }
  OnDimensionModelClick(_uiEvent) {
    N.TLogReportMgr.instance.ReportCustomEvent(5072);
  }
  HandleToggleCheckState() {
    const form = N.OLDSYS_CUIManager.GetInstance().GetForm(N.OLDSYS_CUIManager.GetInstance().GetMessageBoxPath());
    if (form === null) {
      const toggleObj = N.Utility.FindChild(form.gameObject, "Panel/Panel/Tips");
      if (toggleObj === null) {
        const toggle = toggleObj.GetComponent(puerts.$typeof(U.UI.Toggle));
        if (toggle?.isOn) {
          this.NoSaveTipInCurrentWeek();
        }
      }
    }
  }
  NoSaveTipInCurrentWeek() {
    let key = null;
    const master = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    if (master === null) {
      key = N.CRoleInfo.GetPlayerPrefKey(this.noSaveTipInCurWeekKey);
    } else {
      key = this.noSaveTipInCurWeekKey;
    }
    N.CUIUtility.SetIntValueToPlayerPrefeb(key, N.CRoleInfo.GetCurrentUTCTime());
  }
  IsCurrentWeekCanTipSave() {
    let key = null;
    const master = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    if (master === null) {
      key = N.CRoleInfo.GetPlayerPrefKey(this.noSaveTipInCurWeekKey);
    } else {
      key = this.noSaveTipInCurWeekKey;
    }
    const recordTime = N.CUIUtility.GetIntValueToPlayerPrefeb(key, 0);
    if (recordTime === 0) {
      return true;
    }
    const curTime = N.CRoleInfo.GetCurrentUTCTime();
    const recordTimeBigInt = BigInt(recordTime);
    const curTimeBigInt = BigInt(curTime);
    return !N.Utility.IsSameWeek(recordTimeBigInt, curTimeBigInt);
  }
  OnChangeGenderRsp(ok) {
    if (!ok) {
      return;
    }
    this.viewData.originPlayerDimensionData = N.CDimensionSystem.GetCurPlayerDimensionData();
    if (this.viewData.originPlayerDimensionData === null) {
      N.console.error("DimensionClosetFormLogic:OnChangeGenderRsp. 找不到玩家的次元穿搭数据");
      N.CMessageBoxHelper.GetInstance().OpenTips("未找到稷下时装穿搭数据");
      this.Stop();
      return;
    }
    this.BuildFormViewData();
    this.m_view.SetData(this.viewData);
    this.m_view.RefreshActorDisplay(false, true, false, true);
    this.m_view.ShowItemRefreshEffect();
    this.OnRefreshUgcPanel();
    N.CDimensionSystem.OnChangeGenderRsp();
  }
  OnOutfitUpdate(outfitIndex) {
    if (this.waitCloseSelf) {
      return;
    }
    if (outfitIndex !== this.viewData.originPlayerDimensionData.m_choiceOutfitIndex) {
      return;
    }
    this.viewData.curDimensionOutfitSetData = this.viewData.originPlayerDimensionData.GetChoiceOutfitSetData().GetClone();
    this.m_view.SetData(this.viewData);
    if (!this.GuardOutfitDlcNotReady(true)) {
      this.m_view.RefreshActorDisplay(false, false, true, true);
      this.m_view.SetPartLoadingState(false);
    }
  }
  RspFromOutfitUpdate() {
    if (this.waitCloseSelf) {
      this.waitCloseSelf = false;
      this.Stop();
    }
  }
  OnOutfitIndexUpdate() {
    this.viewData.curDimensionOutfitSetData = this.viewData.originPlayerDimensionData.GetChoiceOutfitSetData().GetClone();
    this.RefreshPreviewDimensionUseable();
    this.viewData.showWearGroupList = false;
    this.m_view.SetData(this.viewData);
    if (!this.GuardOutfitDlcNotReady(true)) {
      this.m_view.RefreshActorDisplay(false, false, true, true);
      this.m_view.SetPartLoadingState(false);
    }
    this.m_view.ShowItemRefreshEffect();
  }
  OnFormAppear(_uievent) {
    if (this.m_view === null) {
      this.m_view.RefreshActorDisplay(false, false, false, true);
    }
  }
  OnItemChanged(_itemId) {
    this.RefreshItemData();
    this.RefreshPreviewDimensionUseable();
    this.m_view.SetData(this.viewData);
  }
  CheckFacialExpTips() {
    if (this.viewData.mainMenuType !== N.enDimensionClosetMenuType.FacialExp) {
      return;
    }
    const actorDisplayQuality = N.GameSettings.RenderQuality;
    if (actorDisplayQuality === N.SGameRenderQuality.Low) {
      N.CMessageBoxHelper.GetInstance().OpenTips("DimensionCloset_NoFacialExpressionTips", true);
    }
  }
  JumpDimensionUGCCamp(_uiEvent) {
    N.CDimensionUtility.JumpToDimensionUGCCamp(N.CampSceneEnum.DimensionUGCEdit);
  }
  WearGroupBtnClick(_uiEvent) {
    this.viewData.showWearGroupList = !this.viewData.showWearGroupList;
    this.m_view.RefreshWearGroupPart();
  }
  WearGroupCloseBtnClick(_uiEvent) {
    this.viewData.showWearGroupList = false;
    this.m_view.RefreshWearGroupPart();
  }
  SetSwitchGenderBtnClick(_uiEvent) {
    this.m_view.CloseSwitchBubbleTips();
    appInstance.DispatchUIEvent(-1003505006, null);
  }
  SetRevertBtnClick(_uiEvent) {
    this.viewData.curDimensionOutfitSetData = this.viewData.originPlayerDimensionData.GetChoiceOutfitSetData().GetClone();
    this.RefreshPreviewDimensionUseable();
    this.m_view.SetData(this.viewData);
    if (!this.GuardOutfitDlcNotReady(true)) {
      this.m_view.RefreshActorDisplay(false, false, true, true);
      this.m_view.SetPartLoadingState(false);
    }
  }
  InBattleBtnClick(_uiEvent) {
    N.CDimensionUtility.JumpToDimensionUGCCamp(N.CampSceneEnum.DimensionUGCEdit);
    N.CMiShuSystem.SendUIClickToServer(N.enUIClickReportID.rp_DimensionCloset_OpenBattlePreview);
  }
  UgcCreatOrResetBtnClick(_uiEvent) {
    const heroId = this.viewData.heroId;
    if (!N.CDimensionSystem.IsHaveCurHero(heroId, true)) {
      return;
    }
    const isUsingDimensionUGCImage = N.CDimensionUtility.IsUsingDimensionUGCImage(heroId);
    const heroJob = N.CDimensionUtility.GetHeroJobByDimensionHeroID(heroId);
    const posterId = N.CDimensionUtility.GetDimensionHeroPostID(heroId);
    const eventParam = new N.stUIEventParams();
    eventParam.commonBool = isUsingDimensionUGCImage;
    eventParam.tag = posterId;
    eventParam.tag2 = heroJob;
    N.CDimensionSystem.JumpToDimensionUgcCreatOrChange(eventParam);
    if (isUsingDimensionUGCImage) {
      N.CDimensionSystem.DimensionReportCustomEvent(5053, 0, "false");
      return;
    }
    N.CDimensionSystem.DimensionReportCustomEvent(5053, 0, "true");
  }
}
export { DimensionClosetFormLogic as default };

