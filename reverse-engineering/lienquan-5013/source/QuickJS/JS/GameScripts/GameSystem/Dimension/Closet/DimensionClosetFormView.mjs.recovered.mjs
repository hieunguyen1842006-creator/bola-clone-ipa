/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { Utils } from "../../../Util/Util.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

var enUIComponentWidgets_SwitchGenderBtn;
var enUIComponentWidgets_Right;
var UIComponentWidgetsMenuItemElement;
var UIComponentWidgetsWearGroupItem;
(function (enUIComponentWidgets_SwitchGenderBtn) {
  enUIComponentWidgets_SwitchGenderBtn.EN_bubbleTips_0 = 0;
  enUIComponentWidgets_SwitchGenderBtn[0] = "EN_bubbleTips_0";
})(enUIComponentWidgets_SwitchGenderBtn || (enUIComponentWidgets_SwitchGenderBtn = {}));
(function (enUIComponentWidgets_Right) {
  enUIComponentWidgets_Right.EN_RevertBtn_0 = 0;
  enUIComponentWidgets_Right[0] = "EN_RevertBtn_0";
  enUIComponentWidgets_Right.EN_InBattleBtn_1 = 1;
  enUIComponentWidgets_Right[1] = "EN_InBattleBtn_1";
  enUIComponentWidgets_Right.EN_WearGroupText_2 = 2;
  enUIComponentWidgets_Right[2] = "EN_WearGroupText_2";
  enUIComponentWidgets_Right.EN_NoUGCData_3 = 3;
  enUIComponentWidgets_Right[3] = "EN_NoUGCData_3";
  enUIComponentWidgets_Right.EN_DimensionHeroUgcImg_4 = 4;
  enUIComponentWidgets_Right[4] = "EN_DimensionHeroUgcImg_4";
  enUIComponentWidgets_Right.EN_UgcBtnTxt_5 = 5;
  enUIComponentWidgets_Right[5] = "EN_UgcBtnTxt_5";
  enUIComponentWidgets_Right.EN_WearGroupList_6 = 6;
  enUIComponentWidgets_Right[6] = "EN_WearGroupList_6";
})(enUIComponentWidgets_Right || (enUIComponentWidgets_Right = {}));
class DimensionClosetFormViewData {
  constructor() {
    this.heroId = 0;
    this.mainMenuTypeList = [];
    this.interactMenuTypeList = [];
    this.mainMenuType = N.enDimensionClosetMenuType.Outfit;
    this.sortTypeIndex = 0;
    this.showWearGroupList = false;
    this.curPreviewDimensionUseable = null;
    this.noRedDotMenuDict = new Map();
  }
  GetCurSelectMenuType() {
    return this.mainMenuType;
  }
  IsWeaponMenu() {
    return this.mainMenuType === N.enDimensionClosetMenuType.Weapon;
  }
  IsOriginOutfit() {
    const originOutfitSetData = this.originPlayerDimensionData.GetChoiceOutfitSetData();
    const isOriginOutfit = originOutfitSetData.IsSameSetData(this.curDimensionOutfitSetData);
    return isOriginOutfit;
  }
  GetDimensionPositionType() {
    switch (this.mainMenuType) {
      case N.enDimensionClosetMenuType.Outfit:
      case N.enDimensionClosetMenuType.Suit:
      case N.enDimensionClosetMenuType.Weapon:
      case N.enDimensionClosetMenuType.Bracelet:
      case N.enDimensionClosetMenuType.UpperBody:
      case N.enDimensionClosetMenuType.LowerBody:
        return N.enDimension3DPositionType.ClosetFullBody;
      case N.enDimensionClosetMenuType.HeadGear:
      case N.enDimensionClosetMenuType.Hair:
      case N.enDimensionClosetMenuType.Earring:
      case N.enDimensionClosetMenuType.Mask:
      case N.enDimensionClosetMenuType.FacialExp:
      case N.enDimensionClosetMenuType.FaceModel:
        return N.enDimension3DPositionType.ClosetHead;
      case N.enDimensionClosetMenuType.BackGear:
        return N.enDimension3DPositionType.ClosetBack;
    }
    return N.enDimension3DPositionType.ClosetFullBody;
  }
}
(function (UIComponentWidgetsMenuItemElement) {
  UIComponentWidgetsMenuItemElement.EN_Select = 0;
  UIComponentWidgetsMenuItemElement[0] = "EN_Select";
  UIComponentWidgetsMenuItemElement.EN_Text = 1;
  UIComponentWidgetsMenuItemElement[1] = "EN_Text";
  UIComponentWidgetsMenuItemElement.EN_RedDot = 2;
  UIComponentWidgetsMenuItemElement[2] = "EN_RedDot";
  UIComponentWidgetsMenuItemElement.EN_TabName_Selected = 3;
  UIComponentWidgetsMenuItemElement[3] = "EN_TabName_Selected";
  UIComponentWidgetsMenuItemElement.EN_icon = 4;
  UIComponentWidgetsMenuItemElement[4] = "EN_icon";
})(UIComponentWidgetsMenuItemElement || (UIComponentWidgetsMenuItemElement = {}));
(function (UIComponentWidgetsWearGroupItem) {
  UIComponentWidgetsWearGroupItem.EN_normal = 0;
  UIComponentWidgetsWearGroupItem[0] = "EN_normal";
  UIComponentWidgetsWearGroupItem.EN_Select = 1;
  UIComponentWidgetsWearGroupItem[1] = "EN_Select";
  UIComponentWidgetsWearGroupItem.EN_NormalText = 2;
  UIComponentWidgetsWearGroupItem[2] = "EN_NormalText";
  UIComponentWidgetsWearGroupItem.EN_SelectText = 3;
  UIComponentWidgetsWearGroupItem[3] = "EN_SelectText";
})(UIComponentWidgetsWearGroupItem || (UIComponentWidgetsWearGroupItem = {}));
class DimensionClosetFormView extends CBusinessViewController {
  constructor() {
    this.closeBtn = N.UI_BINDING;
    this.titleText = N.UI_BINDING;
    this.menuList = N.UI_BINDING;
    this.unitItemRoot = N.UI_BINDING;
    this.sortDropList = N.UI_BINDING;
    this.unitItemList = N.UI_BINDING;
    this.emptyUnitItemText = N.UI_BINDING;
    this.nameText = N.UI_BINDING;
    this.saveBtn = N.UI_BINDING;
    this.modelNested = N.UI_BINDING;
    this.outfitSubItemList = N.UI_BINDING;
    this.outfitItemList = N.UI_BINDING;
    this.emptyUnitOutfitItemText = N.UI_BINDING;
    this.expTimeText = N.UI_BINDING;
    this.modelNestedLod1 = N.UI_BINDING;
    this.detailInfoBtn = N.UI_BINDING;
    this.unitItemListScrollRect = N.UI_BINDING;
    this.switchGenderNested = N.UI_BINDING;
    this.rightNested = N.UI_BINDING;
    this.left = N.UI_BINDING;
    this.rightBottom = N.UI_BINDING;
    this.dimensionPartDownloadingTipsGo = N.UI_BINDING;
    this.wearGroupText = null;
    this.wearGroupList = null;
    this.bubbleTips = null;
    this.revertBtn = null;
    this.inBattleBtn = null;
    this.ugcBtn = null;
    this.dimensionHeroUgcImg = null;
    this.ugcBtnTxt = null;
    this.activeModelNested = null;
    this.isPartLoading = false;
    this.pendingLoadingShowSeq = 0;
  }
  DoBusinessOpen() {
    this.actorPartController = new N.CActorDisplayPartController();
    if (N.GameSettings.DeviceLevel < N.SGameDeviceLevel.High) {
      this.modelNested.gameObject.CustomSetActive(true);
      this.modelNested.LoadWidget();
      this.activeModelNested = this.modelNested;
      this.actorPartController.Init(null, this.m_puertProxyView.m_belongedFormScript, this.modelNested.transform);
    } else {
      this.modelNestedLod1.gameObject.CustomSetActive(true);
      this.modelNestedLod1.LoadWidget();
      this.activeModelNested = this.modelNestedLod1;
      this.actorPartController.Init(null, this.m_puertProxyView.m_belongedFormScript, this.modelNestedLod1.transform);
    }
    if (this.ugcBtn) {
      this.ugcBtn.CustomSetActive(N.CDimensionSystem.GetInstance().CanLoadDimenisonHeroUgcAndShowEntrance);
    }
    this.LoadNestedPart(this.switchGenderNested);
    this.LoadNestedPart(this.rightNested);
    this.m_puertProxyView.StartCoroutine(puerts.cs_generator(this.DelayPlaySound("Play_UI40_Lv2Click_Common")));
  }
  *DelayPlaySound(key) {
    yield null;
    N.CSoundManager.GetInstance().PostEvent(key);
  }
  DoBusinessClose() {
    if (this.actorPartController) {
      this.actorPartController.Uninit();
    }
    N.CCoroutineManager.instance.StartCoroutine(puerts.cs_generator(this.DelayPlaySound("Play_UI40_Lv2Click_Common")));
  }
  RefreshActorDisplay(isLerp, resetRotation, reserveAnimState, asyncLoad, forceRefresh) {
    const data = this.m_data;
    if (!data || (!this.actorPartController)) {
      return;
    }
    const displayData = new N.CActorDisplayData(data.heroId, data.curDimensionOutfitSetData, data.GetDimensionPositionType(), N.enDimensionCharacterType.CustomModel, isLerp, resetRotation, reserveAnimState);
    displayData.m_asyncLoad = asyncLoad;
    displayData.m_showWeapon = this.m_data.IsWeaponMenu();
    if (!forceRefresh) {
      if (this.m_data.GetCurSelectMenuType() === N.enDimensionClosetMenuType.FacialExp) {
        this.actorPartController.ModifyFacialExp(displayData);
        return;
      }
    }
    N.CLingBaoUtility.BeginSample("Dimension.Closet.RefreshActorDisplay");
    this.actorPartController.SetDimensionActorComeAnimType(N.enDimensionActorAnimType.enIdle);
    this.actorPartController.SetData(displayData);
    N.CLingBaoUtility.EndSample("Dimension.Closet.RefreshActorDisplay");
  }
  SetPartLoadingState(isLoading, allowDelayShow) {
    this.isPartLoading = isLoading;
    this.pendingLoadingShowSeq = this.pendingLoadingShowSeq + 1;
    if (isLoading) {
      if (allowDelayShow) {
        this.m_puertProxyView.StartCoroutine(puerts.cs_generator(this.DoShowPartLoadingDelayed(this.pendingLoadingShowSeq)));
        return;
      }
    }
    if (this.activeModelNested === null) {
      this.activeModelNested.gameObject.CustomSetActive(!isLoading);
    }
    this.dimensionPartDownloadingTipsGo.CustomSetActive(isLoading);
  }
  *DoShowPartLoadingDelayed(seq) {
    for (let i = 0; i < DimensionClosetFormView.PART_LOADING_SHOW_DELAY_FRAME; i++) {
      yield null;
      if (seq !== this.pendingLoadingShowSeq) {
        continue;
      }
      if (!this.isPartLoading) {
        return undefined;
      }
    }
    if (this.activeModelNested === null) {
      this.activeModelNested.gameObject.CustomSetActive(false);
    }
    this.dimensionPartDownloadingTipsGo.CustomSetActive(true);
  }
  SetActorNextIdleType() {
    this.actorPartController.SetNextIdleType();
  }
  ShowModelAfterDlcReady() {
    this.isPartLoading = false;
    this.pendingLoadingShowSeq = this.pendingLoadingShowSeq + 1;
    this.m_puertProxyView.StartCoroutine(puerts.cs_generator(this.DoShowModelAfterDlcReady()));
  }
  *DoShowModelAfterDlcReady() {
    for (let i = 0; i < DimensionClosetFormView.MODEL_READY_MAX_WAIT_FRAME; i++) {
      yield null;
      if (this.IsDimensionModelGoActive()) {
        break;
      }
    }
    if (this.activeModelNested === null) {
      this.activeModelNested.gameObject.CustomSetActive(true);
    }
    const data = this.m_data;
    if (data) {
      if (this.actorPartController) {
        this.actorPartController.ReplayCharacterAnimWithoutCamera(N.enDimensionActorAnimType.enIdle, data.curDimensionOutfitSetData.m_gender);
      }
    }
    yield null;
    this.dimensionPartDownloadingTipsGo.CustomSetActive(false);
  }
  IsDownloadingTipsShowing() {
    if (this.dimensionPartDownloadingTipsGo === null) {
      return false;
    }
    return this.dimensionPartDownloadingTipsGo.activeSelf;
  }
  IsDimensionModelGoActive() {
    if (!this.actorPartController) {
      return false;
    }
    const displayModel = this.actorPartController.GetDisplayModel();
    if (displayModel === null) {
      return false;
    }
    const modelTrans = displayModel.transform.Find(DimensionClosetFormView.DIMENSION_ROOT_GO_NAME);
    if (modelTrans === null) {
      return false;
    }
    return modelTrans.gameObject.activeSelf;
  }
  PlayActorCustomAction(dimensionUseable) {
    const data = this.m_data;
    if (!data) {
      return;
    }
    const actionId = dimensionUseable.m_baseID;
    const isPlayerAction = dimensionUseable.m_subType !== 3;
    this.StopActorCustomAction();
    if (isPlayerAction) {
      if (this.actorPartController) {
        this.actorPartController.PlayCustomAction(data.curDimensionOutfitSetData, actionId);
      }
    }
  }
  StopAllCustomAction() {
    this.StopActorCustomAction();
  }
  StopActorCustomAction() {
    if (this.actorPartController) {
      this.actorPartController.StopCustomAction();
    }
  }
  SetActorPositionType(isLerp, resetRotation) {
    const data = this.m_data;
    if (!data || (!this.actorPartController)) {
      return;
    }
    this.actorPartController.SetDimensionPositionType(data.GetDimensionPositionType(), isLerp, resetRotation);
  }
  RefreshUI() {
    const data = this.m_data;
    if (!data) {
      return;
    }
    this.unitItemRoot.gameObject.CustomSetActive(true);
    this.RefreshUnitItemPart();
    const isOriginOutfit = data.IsOriginOutfit();
    if (this.revertBtn) {
      this.revertBtn.CustomSetActive(!isOriginOutfit);
    }
    this.saveBtn.gameObject.CustomSetActive(!isOriginOutfit);
    this.menuList.SetElementAmount(data.mainMenuTypeList?.length);
    this.RefreshWearGroupPart();
    this.RefreshUgcImg();
    this.RefreshUgcBtnText();
    this.nameText.gameObject.CustomSetActive(data.curPreviewDimensionUseable !== null);
    this.detailInfoBtn.gameObject.CustomSetActive(false);
    this.expTimeText.gameObject.CustomSetActive(false);
    if (data.curPreviewDimensionUseable === null) {
      this.nameText.text = data.curPreviewDimensionUseable.m_name;
      if (!CSharp.System.String.IsNullOrWhiteSpace(data.curPreviewDimensionUseable.m_description)) {
        this.detailInfoBtn.gameObject.CustomSetActive(true);
      }
      const endTime = N.CDimensionSystem.GetEndTimeByDimensionUseable(data.curPreviewDimensionUseable);
      if (endTime > 0) {
        const curTime = N.CRoleInfo.GetCurrentUTCTime();
        if (endTime > curTime) {
          this.expTimeText.gameObject.CustomSetActive(true);
          this.expTimeText.SetTotalTime(endTime - curTime);
          this.expTimeText.ReStartTimer();
        }
      }
    }
    const defineNumberParam = Utils.GetUIEventParam(N.UIEventParamDefineNumbers);
    defineNumberParam.tagUInt = data.heroId;
    defineNumberParam.commonUInt32Param1 = 0;
    const rectTransform = this.unitItemList.transform;
    if (this.m_data.GetCurSelectMenuType() === N.enDimensionClosetMenuType.FaceModel) {
      this.sortDropList.gameObject.CustomSetActive(false);
      this.unitItemListScrollRect.offsetMax = new U.Vector2(0, -rectTransform.offsetMax.y);
      return;
    }
    this.sortDropList.gameObject.CustomSetActive(true);
    this.unitItemListScrollRect.offsetMax = new U.Vector2(0, 0);
  }
  RefreshUnitItemPart() {
    N.CLingBaoUtility.BeginSample("Dimension.Closet.RefreshUnitItemPart");
    const data = this.m_data;
    if (!data) {
      return;
    }
    const sortItemArr = CSharp.System.Array.CreateInstance(puerts.$typeof(CSharp.System.String), 2);
    sortItemArr.set_Item(0, N.CTextManager.GetInstance().GetText("DimensionClosetSort_Quality"));
    sortItemArr.set_Item(1, N.CTextManager.GetInstance().GetText("DimensionClosetSort_Time"));
    this.sortDropList.InitDropList(sortItemArr, data.sortTypeIndex, false);
    if (this.IsUseOutfitItemList()) {
      this.unitItemList.gameObject.CustomSetActive(false);
      this.outfitItemList.gameObject.CustomSetActive(true);
      N.CLingBaoUtility.BeginSample("Dimension.Closet.RefreshUnitItemPart.outfitItemList");
      this.outfitItemList.SetElementAmount(data.showDimensionUseables.Count);
      N.CLingBaoUtility.EndSample("Dimension.Closet.RefreshUnitItemPart.outfitItemList");
      if (data.showDimensionUseables.Count === 0) {
        this.SetEmptyItemTip(this.emptyUnitOutfitItemText, data.GetCurSelectMenuType());
        this.outfitItemList.gameObject.CustomSetActive(false);
        this.unitItemList.gameObject.CustomSetActive(true);
        N.CLingBaoUtility.BeginSample("Dimension.Closet.RefreshUnitItemPart.unitItemList");
        this.unitItemList.SetElementAmount(data.showDimensionUseables.Count);
        N.CLingBaoUtility.EndSample("Dimension.Closet.RefreshUnitItemPart.unitItemList");
        if (data.showDimensionUseables.Count === 0) {
          this.SetEmptyItemTip(this.emptyUnitItemText, data.GetCurSelectMenuType());
        }
      }
    } else {
      this.outfitItemList.gameObject.CustomSetActive(false);
      this.unitItemList.gameObject.CustomSetActive(true);
      N.CLingBaoUtility.BeginSample("Dimension.Closet.RefreshUnitItemPart.unitItemList");
      this.unitItemList.SetElementAmount(data.showDimensionUseables.Count);
      N.CLingBaoUtility.EndSample("Dimension.Closet.RefreshUnitItemPart.unitItemList");
      if (data.showDimensionUseables.Count === 0) {
        this.SetEmptyItemTip(this.emptyUnitItemText, data.GetCurSelectMenuType());
      }
    }
    this.outfitSubItemList.gameObject.CustomSetActive(false);
    if (data.mainMenuType === N.enDimensionClosetMenuType.Outfit) {
      if (data.curPreviewDimensionUseable instanceof N.CDimensionOutfitUseable) {
        const outfitDimensionUseable = data.curPreviewDimensionUseable;
        if (!outfitDimensionUseable.IsSuit()) {
          if (outfitDimensionUseable.m_partIDs.Count > 1) {
            this.outfitSubItemList.gameObject.CustomSetActive(true);
            this.outfitSubItemList.SetElementAmount(outfitDimensionUseable.m_partIDs.Count);
            this.outfitSubItemList.MoveElementToScrollRectTail(0);
            this.outfitSubItemList.m_scrollRect.content.anchoredPosition = new U.Vector2(0, 0);
          }
        }
      }
    }
    N.CLingBaoUtility.EndSample("Dimension.Closet.RefreshUnitItemPart");
  }
  IsUseOutfitItemList() {
    return this.m_data.mainMenuType === N.enDimensionClosetMenuType.Outfit || (this.m_data.mainMenuType === N.enDimensionClosetMenuType.Suit);
  }
  ShowItemRefreshEffect(onlyPreview) {
    if (N.CUICommonSystem.GetCurrentDeviceIsLow()) {
      return;
    }
    const data = this.m_data;
    if (!data) {
      return;
    }
    let itemList = null;
    if (this.IsUseOutfitItemList()) {
      itemList = this.outfitItemList;
    } else {
      itemList = this.unitItemList;
    }
    if (itemList === null) {
      return;
    }
    const elementScripts = itemList.GetAllListElementScripts();
    for (let i = 0; i < elementScripts.Count; i++) {
      const tempScript = elementScripts.get_Item(i);
      if (tempScript === null) {
        continue;
      }
      if (onlyPreview) {
        if (data.curPreviewDimensionUseable === null) {
          continue;
        }
        if (data.curPreviewDimensionUseable.m_baseID.toString() === tempScript.transform.name) {
          const selectEffect = tempScript.transform.Find("itemCell/Select_Effect");
          const animations = selectEffect.GetComponentsInChildren(puerts.$typeof(N.CUIAnimationScript));
          let j = 0;
          if (!(j < animations.Length)) {
            break;
          }
          const animation = animations.get_Item(j);
          if (animation.gameObject.activeSelf) {
            animation.PlayDefaultAnimation(true);
          }
          j++;
          selectEffect = tempScript.transform.Find("itemCell/Select_Effect");
          animations = selectEffect.GetComponentsInChildren(puerts.$typeof(N.CUIAnimationScript));
          for (j = 0; j < animations.Length; j++) {
            animation = animations.get_Item(j);
            if (animation.gameObject.activeSelf) {
              animation.PlayDefaultAnimation(true);
            }
          }
        }
      } else {
        selectEffect = tempScript.transform.Find("itemCell/Select_Effect");
        animations = selectEffect.GetComponentsInChildren(puerts.$typeof(N.CUIAnimationScript));
        for (j = 0; j < animations.Length; j++) {
          animation = animations.get_Item(j);
          if (animation.gameObject.activeSelf) {
            animation.PlayDefaultAnimation(true);
          }
        }
      }
    }
  }
  SetEmptyItemTip(inputText, menuType) {
    if (!inputText) {
      return;
    }
    const textComp = inputText;
    const menuTypeName = N.CDimensionUtility.GetChineseMenuNameByMenuType(menuType);
    textComp.text = N.CTextManager.GetInstance().GetText("DimensionCloset_EmptyItemTip", menuTypeName);
  }
  LoadNestedPart(nested) {
    if (nested.CurLoadStatus === N.CUINestedWidget.LoadStatus.LoadSuccess) {
      this.InitNestedPart();
      return;
    }
    nested.OnWidgetLoaded.AddListener(function (isSuccess, _widget) {
      if (isSuccess) {
        this.InitNestedPart();
        return;
      }
      bqlog.SGameLog.warning("[Dimension] [Closet] LoadNestedPart failed, name: {0}", nested.gameObject.name);
    });
    nested.LoadWidget();
  }
  InitNestedPart() {
    if (this.bubbleTips === null) {
      if (this.switchGenderNested.CurLoadStatus === N.CUINestedWidget.LoadStatus.LoadSuccess) {
        this.bubbleTips = this.switchGenderNested.WidgetTrans.GetComponent(puerts.$typeof(N.CUIPanel)).GetWidget(enUIComponentWidgets_SwitchGenderBtn.EN_bubbleTips_0);
        this.ShowSwitchBubbleTips();
      }
    }
    if (this.revertBtn === null) {
      if (this.rightNested.CurLoadStatus === N.CUINestedWidget.LoadStatus.LoadSuccess) {
        const panel = this.rightNested.WidgetTrans.GetComponent(puerts.$typeof(N.CUIPanel));
        this.revertBtn = panel.GetWidget(enUIComponentWidgets_Right.EN_RevertBtn_0);
        if (this.m_data) {
          const isOriginOutfit = this.m_data.IsOriginOutfit();
          this.revertBtn.CustomSetActive(!isOriginOutfit);
        }
        this.inBattleBtn = panel.GetWidget(enUIComponentWidgets_Right.EN_InBattleBtn_1);
        this.inBattleBtn.CustomSetActive(false);
        this.wearGroupText = panel.GetWidgetTrans(enUIComponentWidgets_Right.EN_WearGroupText_2).GetComponent(puerts.$typeof(N.Text2));
        this.wearGroupList = panel.GetWidgetTrans(enUIComponentWidgets_Right.EN_WearGroupList_6).GetComponent(puerts.$typeof(N.CUIListScript));
        this.wearGroupList.RegisterMethodUnique(N.enListEventType.ElementEnable, this.WearGroupEnable.bind(this));
        if (this.m_data) {
          this.RefreshWearGroupPart();
        }
        this.ugcBtn = panel.GetWidget(enUIComponentWidgets_Right.EN_NoUGCData_3);
        this.ugcBtn.CustomSetActive(N.CDimensionSystem.GetInstance().CanLoadDimenisonHeroUgcAndShowEntrance);
        this.dimensionHeroUgcImg = panel.GetWidget(enUIComponentWidgets_Right.EN_DimensionHeroUgcImg_4).GetComponent(puerts.$typeof(U.UI.Image));
        if (this.m_data) {
          this.RefreshUgcImg();
        }
        this.ugcBtnTxt = panel.GetWidget(enUIComponentWidgets_Right.EN_UgcBtnTxt_5).GetComponent(puerts.$typeof(N.Text2));
        if (this.m_data) {
          this.RefreshUgcBtnText();
        }
      }
    }
  }
  RefreshWearGroupPart() {
    const data = this.m_data;
    if (!data) {
      return;
    }
    if (!this.wearGroupText || (!this.wearGroupList)) {
      return;
    }
    const curOutfitIndex = data.originPlayerDimensionData.m_choiceOutfitIndex;
    this.wearGroupText.text = (curOutfitIndex + 1).toString();
    this.wearGroupList.gameObject.CustomSetActive(data.showWearGroupList);
    if (data.showWearGroupList) {
      const allOutfitSetCount = data.originPlayerDimensionData.m_outfitSets.Count;
      this.wearGroupList.SetElementAmount(allOutfitSetCount);
    }
  }
  SetCloseBtnClick(callback) {
    this.closeBtn.RegisterMethodUnique(N.enUIEventType.Click, callback);
  }
  SetSaveBtnClick(callback) {
    this.saveBtn.RegisterMethodUnique(N.enUIEventType.Click, callback);
  }
  SetOutfitGoShopBtnClick(callback) {
  }
  SetUnitGoShopBtnClick(callback) {
  }
  SetDetailInfoBtnClick(callback) {
    this.detailInfoBtn.RegisterMethodUnique(N.enUIEventType.Click, callback);
  }
  RegistListEnableEvent() {
    this.menuList.RegisterMethodUnique(N.enListEventType.ElementEnable, this.OnMenuEnable.bind(this));
    this.outfitItemList.RegisterMethodUnique(N.enListEventType.ElementEnable, this.OnOutfitItemEnable.bind(this));
    this.unitItemList.RegisterMethodUnique(N.enListEventType.ElementEnable, this.OnUnitItemEnable.bind(this));
    this.outfitSubItemList.RegisterMethodUnique(N.enListEventType.ElementEnable, this.OnOutfitSubItemEnable.bind(this));
  }
  OnMenuEnable(uiEvent) {
    const data = this.m_data;
    if (!data) {
      return;
    }
    const elementIndex = uiEvent.m_srcWidgetIndexInBelongedList;
    if (elementIndex < 0 || (elementIndex >= data.mainMenuTypeList.length)) {
      return;
    }
    const curMenuType = data.mainMenuTypeList[elementIndex];
    if (!curMenuType) {
      return;
    }
    const listElementScript = uiEvent.m_srcWidget.GetComponent(puerts.$typeof(N.CUIListElementScript));
    const isSelect = data.mainMenuType === curMenuType;
    listElementScript.GetWidget(UIComponentWidgetsMenuItemElement.EN_Select).gameObject.CustomSetActive(isSelect);
    if (isSelect) {
      const tabNameSelected = listElementScript.GetWidget(UIComponentWidgetsMenuItemElement.EN_TabName_Selected).GetComponent(puerts.$typeof(U.UI.Text));
      tabNameSelected.text = N.CDimensionUtility.GetChineseMenuNameByMenuType(curMenuType);
    }
    const iconName = `ClosetMenuIcon_${(isSelect ? "1" : "0")}_${curMenuType}`;
    const iconTran = listElementScript.GetWidgetTrans(UIComponentWidgetsMenuItemElement.EN_icon);
    N.CUICommonSystem.SetObjImage(iconTran, `UGUI/Form/HOK/151_Dimension/Sprite/ClosetMenuIcon/${iconName}`, this.m_puertProxyView.m_belongedFormScript, false);
    let showRedDot = false;
    const recordValue = data.noRedDotMenuDict.get(curMenuType);
    if (!recordValue || (recordValue !== 1)) {
      showRedDot = N.CDimensionSystem.HasNewGetRedPointByMenuType(curMenuType, this.m_data.curDimensionOutfitSetData.m_gender, true);
      if (!showRedDot) {
        data.noRedDotMenuDict.set(curMenuType, 1);
      }
    }
    if (showRedDot) {
      N.RedDotManagerSystem.instance.TryShowRedPoint(13, listElementScript.GetWidget(UIComponentWidgetsMenuItemElement.EN_RedDot));
    } else {
      N.RedDotManagerSystem.instance.TryHideRedPoint(13, listElementScript.GetWidget(UIComponentWidgetsMenuItemElement.EN_RedDot));
    }
    const param = Utils.GetUIEventParam(N.CInteger);
    param.m_value = curMenuType;
    const itemEventScript = listElementScript.GetComponent(puerts.$typeof(N.CUIEventScript));
    itemEventScript.SetUIEvent(N.enUIEventType.Click, 579213740, param);
  }
  OnOutfitItemEnable(uiEvent) {
    const data = this.m_data;
    if (!data) {
      return;
    }
    const elementIndex = uiEvent.m_srcWidgetIndexInBelongedList;
    if (elementIndex < 0 || (elementIndex >= data.showDimensionUseables.Count)) {
      return;
    }
    const curDimensionUseable = data.showDimensionUseables.get_Item(elementIndex);
    const listElementScript = uiEvent.m_srcWidget.GetComponent(puerts.$typeof(N.CUIListElementScript));
    listElementScript.transform.name = curDimensionUseable.m_baseID.toString();
    const isPreviewItem = data.curPreviewDimensionUseable !== null && (data.curPreviewDimensionUseable.m_baseID === curDimensionUseable.m_baseID);
    const originOutfitSetData = data.originPlayerDimensionData.GetChoiceOutfitSetData();
    const isWearItem = originOutfitSetData.IsWearDimensionUseable(curDimensionUseable);
    let hasRedPoint = false;
    if (isWearItem) {
      curDimensionUseable.SetNewGetRedPoint();
    } else {
      hasRedPoint = curDimensionUseable.HasNewGetRedPoint();
    }
    N.CUICommonSystem.SetDimensionItemCell(this.m_puertProxyView.m_belongedFormScript, listElementScript, curDimensionUseable, false, true, false, isPreviewItem, isWearItem, hasRedPoint);
    N.CUICommonSystem.SetDimensionItemTimeUpEvent(listElementScript, curDimensionUseable, -1572352462);
    const itemEventScript = listElementScript.GetComponent(puerts.$typeof(N.CUIEventScript));
    itemEventScript.SetUIEvent(N.enUIEventType.Click, -1443232300, curDimensionUseable);
    const isCannotUse = curDimensionUseable.IsCannotUse();
    const cg = listElementScript.gameObject.GetComponent(puerts.$typeof(CSharp.UnityEngine.CanvasGroup));
    if (cg) {
      cg.alpha = (isCannotUse ? 0.4 : 1);
    }
  }
  OnUnitItemEnable(uiEvent) {
    const data = this.m_data;
    if (!data) {
      return;
    }
    const elementIndex = uiEvent.m_srcWidgetIndexInBelongedList;
    if (elementIndex < 0 || (elementIndex >= data.showDimensionUseables.Count)) {
      return;
    }
    const curDimensionUseable = data.showDimensionUseables.get_Item(elementIndex);
    const listElementScript = uiEvent.m_srcWidget.GetComponent(puerts.$typeof(N.CUIListElementScript));
    listElementScript.transform.name = curDimensionUseable.m_baseID.toString();
    const isPreviewItem = data.curPreviewDimensionUseable !== null && (data.curPreviewDimensionUseable.m_baseID === curDimensionUseable.m_baseID);
    const originOutfitSetData = data.originPlayerDimensionData.GetChoiceOutfitSetData();
    const isWearItem = originOutfitSetData.IsWearDimensionUseable(curDimensionUseable);
    let hasRedPoint = false;
    if (isWearItem) {
      curDimensionUseable.SetNewGetRedPoint();
    } else {
      hasRedPoint = curDimensionUseable.HasNewGetRedPoint();
    }
    N.CUICommonSystem.SetDimensionItemCell(this.m_puertProxyView.m_belongedFormScript, listElementScript, curDimensionUseable, false, false, false, isPreviewItem, isWearItem, hasRedPoint);
    N.CUICommonSystem.SetDimensionItemTimeUpEvent(listElementScript, curDimensionUseable, -1572352462);
    const itemEventScript = listElementScript.GetComponent(puerts.$typeof(N.CUIEventScript));
    itemEventScript.SetUIEvent(N.enUIEventType.Click, -1443232300, curDimensionUseable);
    const isCannotUse = curDimensionUseable.IsCannotUse();
    const cg = listElementScript.gameObject.GetComponent(puerts.$typeof(CSharp.UnityEngine.CanvasGroup));
    if (cg) {
      cg.alpha = (isCannotUse ? 0.4 : 1);
    }
  }
  OnOutfitSubItemEnable(uiEvent) {
    const data = this.m_data;
    if (!data) {
      return;
    }
    if (!(data.curPreviewDimensionUseable instanceof N.CDimensionOutfitUseable)) {
      return;
    }
    const outfitDimensionUseable = data.curPreviewDimensionUseable;
    const elementIndex = uiEvent.m_srcWidgetIndexInBelongedList;
    if (elementIndex < 0 || (elementIndex >= outfitDimensionUseable.m_partIDs.Count)) {
      return;
    }
    const unitPartID = outfitDimensionUseable.m_partIDs.get_Item(elementIndex);
    const unitUseable = N.CDimensionSystem.GetDimensionUseableByID(unitPartID, N.enDimensionContainerType.Outfit);
    if (!unitUseable) {
      return;
    }
    const listElementScript = uiEvent.m_srcWidget.GetComponent(puerts.$typeof(N.CUIListElementScript));
    const originOutfitSetData = data.originPlayerDimensionData.GetChoiceOutfitSetData();
    const isWearItem = originOutfitSetData.IsWearDimensionUseable(unitUseable);
    N.CUICommonSystem.SetDimensionItemCell(this.m_puertProxyView.m_belongedFormScript, listElementScript, unitUseable, false, false, true, false, isWearItem);
    N.CUICommonSystem.SetDimensionItemTimeUpEvent(listElementScript, unitUseable, -1572352462);
  }
  WearGroupEnable(uiEvent) {
    const data = this.m_data;
    if (!data) {
      return;
    }
    const elementIndex = uiEvent.m_srcWidgetIndexInBelongedList;
    if (elementIndex < 0 || (elementIndex >= data.originPlayerDimensionData.m_outfitSets.Count)) {
      return;
    }
    const curOutfitIndex = data.originPlayerDimensionData.m_choiceOutfitIndex;
    const listElementScript = uiEvent.m_srcWidget.GetComponent(puerts.$typeof(N.CUIListElementScript));
    listElementScript.GetWidget(UIComponentWidgetsWearGroupItem.EN_normal).gameObject.CustomSetActive(curOutfitIndex !== elementIndex);
    listElementScript.GetWidget(UIComponentWidgetsWearGroupItem.EN_Select).gameObject.CustomSetActive(curOutfitIndex === elementIndex);
    if (curOutfitIndex !== elementIndex) {
      const indexText = listElementScript.GetWidget(UIComponentWidgetsWearGroupItem.EN_NormalText).GetComponent(puerts.$typeof(U.UI.Text));
      indexText.text = (elementIndex + 1).toString();
    } else {
      indexText = listElementScript.GetWidget(UIComponentWidgetsWearGroupItem.EN_SelectText).GetComponent(puerts.$typeof(U.UI.Text));
      indexText.text = (elementIndex + 1).toString();
    }
    const itemEventScript = listElementScript.GetComponent(puerts.$typeof(N.CUIEventScript));
    const param = Utils.GetUIEventParam(N.CInteger);
    param.m_value = elementIndex;
    itemEventScript.SetUIEvent(N.enUIEventType.Click, 1305591026, param);
  }
  GetBubbleTipsSaveKey() {
    const uid = N.CRoleInfoManager.GetInstance().masterUUID;
    return "DimensionCloset_BubbleTips_".concat(uid);
  }
  ShowSwitchBubbleTips() {
    if (this.bubbleTips === null) {
      return;
    }
    const saveKey = this.GetBubbleTipsSaveKey();
    if (U.PlayerPrefs.HasKey(saveKey)) {
      this.bubbleTips.CustomSetActive(false);
      return;
    }
    this.bubbleTips.CustomSetActive(true);
    U.PlayerPrefs.SetInt(saveKey, 1);
  }
  CloseSwitchBubbleTips() {
    if (this.bubbleTips === null) {
      return;
    }
    if (this.bubbleTips.activeSelf) {
      const saveKey = this.GetBubbleTipsSaveKey();
      this.bubbleTips.CustomSetActive(false);
      U.PlayerPrefs.SetInt(saveKey, 1);
    }
  }
  RefreshUgcImg() {
    if (this.dimensionHeroUgcImg === null) {
      return;
    }
    if (!this.m_data) {
      return;
    }
    const heroId = this.m_data.heroId;
    const isUsingDimensionUGCImage = N.CDimensionUtility.IsUsingDimensionUGCImage(heroId);
    const gender = N.CDimensionSystem.GetDimensionHeroGender();
    if (isUsingDimensionUGCImage) {
      N.CDimensionUtility.SetDimensionUGCImage(this.m_puertProxyView.m_belongedFormScript, this.dimensionHeroUgcImg.gameObject, heroId, N.COM_VIRTUAL_APPEARANCE_IMAGE_TYPE.COM_VIRTUAL_APPEARANCE_IMAGE_BUST);
      return;
    }
    N.CUICommonSystem.NewSetHeroItemImg(this.dimensionHeroUgcImg, heroId, 0, this.m_puertProxyView.m_belongedFormScript, N.enHeroHeadType.enBust, false, true, false, true, true, false, 0, gender);
  }
  RefreshUgcBtnText() {
    if (this.ugcBtnTxt === null) {
      return;
    }
    if (!this.m_data) {
      return;
    }
    const heroId = this.m_data.heroId;
    const isUsingDimensionUGCImage = N.CDimensionUtility.IsUsingDimensionUGCImage(heroId);
    if (isUsingDimensionUGCImage) {
      this.ugcBtnTxt.text = N.CTextManager.GetInstance().GetText("Dimension_Closet_Ugc_Again_Edit");
      return;
    }
    this.ugcBtnTxt.text = N.CTextManager.GetInstance().GetText("Dimension_PlayerInfo_GoCustom");
  }
  ScrollToSelectedItem() {
    bqlog.SGameLog.info(`[DimensionClosetFormView] curPreviewDimensionUseable is null = ${this.m_data.curPreviewDimensionUseable === null}`);
    if (this.m_data.curPreviewDimensionUseable === null) {
      return;
    }
    let selectIndex = -1;
    for (let i = 0; i < this.m_data.showDimensionUseables.Count; i++) {
      const dimensionUseable = this.m_data.showDimensionUseables.get_Item(i);
      if (dimensionUseable.m_baseID === this.m_data.curPreviewDimensionUseable.m_baseID) {
        selectIndex = i;
        break;
      }
    }
    bqlog.SGameLog.info(`[DimensionClosetFormView] ScrollToSelectedItem ${selectIndex}`);
    if (selectIndex === -1) {
      return;
    }
    let itemList = null;
    if (this.IsUseOutfitItemList()) {
      itemList = this.outfitItemList;
    } else {
      itemList = this.unitItemList;
    }
    itemList.MoveElementToScrollRectTail(selectIndex, true);
  }
  OpenLowView() {
    this.left.CustomSetActive(true);
    this.rightBottom.CustomSetActive(true);
    this.rightNested.gameObject.CustomSetActive(true);
  }
}
DimensionClosetFormView.PART_LOADING_SHOW_DELAY_FRAME = 3;
DimensionClosetFormView.MODEL_READY_MAX_WAIT_FRAME = 30;
DimensionClosetFormView.DIMENSION_ROOT_GO_NAME = "Model";
let _default_ = DimensionClosetFormView;
export { DimensionClosetFormViewData };
export { _default_ as default };

