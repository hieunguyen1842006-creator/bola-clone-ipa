/* ===== Module: <prebuilt-mod> ===== */
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";
import { EnCreateRoleUIState } from "./DimensionCreateRoleBaseFormLogic.mjs";
import DimensionCreateRoleBaseFormView from "./DimensionCreateRoleBaseFormView.mjs";
import { DimensionCreateRoleBaseFormViewData } from "./DimensionCreateRoleBaseFormView.mjs";

var EnCreateRoleLowUIState;
var EnSkinListElement;
var EnClosetListElement;
(function (EnCreateRoleLowUIState) {
  EnCreateRoleLowUIState.EN_None = 0;
  EnCreateRoleLowUIState[0] = "EN_None";
  EnCreateRoleLowUIState.EN_Base = 1;
  EnCreateRoleLowUIState[1] = "EN_Base";
  EnCreateRoleLowUIState.EN_Closet = 2;
  EnCreateRoleLowUIState[2] = "EN_Closet";
})(EnCreateRoleLowUIState || (EnCreateRoleLowUIState = {}));
class DimensionCreateRoleLowFormViewData extends DimensionCreateRoleBaseFormViewData {
}
(function (EnSkinListElement) {
  EnSkinListElement.EN_itemCell_0 = 0;
  EnSkinListElement[0] = "EN_itemCell_0";
  EnSkinListElement.EN_Bg_1 = 1;
  EnSkinListElement[1] = "EN_Bg_1";
  EnSkinListElement.EN_ItemIcon_2 = 2;
  EnSkinListElement[2] = "EN_ItemIcon_2";
  EnSkinListElement.EN_ImgSelect_3 = 3;
  EnSkinListElement[3] = "EN_ImgSelect_3";
})(EnSkinListElement || (EnSkinListElement = {}));
(function (EnClosetListElement) {
  EnClosetListElement.EN_itemCell_0 = 0;
  EnClosetListElement[0] = "EN_itemCell_0";
  EnClosetListElement.EN_Bg_1 = 1;
  EnClosetListElement[1] = "EN_Bg_1";
  EnClosetListElement.EN_QualityIcon_2 = 2;
  EnClosetListElement[2] = "EN_QualityIcon_2";
  EnClosetListElement.EN_ItemIcon_3 = 3;
  EnClosetListElement[3] = "EN_ItemIcon_3";
  EnClosetListElement.EN_ImgSelect_4 = 4;
  EnClosetListElement[4] = "EN_ImgSelect_4";
})(EnClosetListElement || (EnClosetListElement = {}));
class DimensionCreateRoleLowFormView extends DimensionCreateRoleBaseFormView {
  constructor() {
    this.panelGender = N.UI_BINDING;
    this.panelBase = N.UI_BINDING;
    this.panelCloset = N.UI_BINDING;
    this.panelUGC = N.UI_BINDING;
    this.nextBtn = N.UI_BINDING;
    this.createRoleBtn = N.UI_BINDING;
    this.saveOutfitBtn = N.UI_BINDING;
    this.skinList = N.UI_BINDING;
    this.closetList = N.UI_BINDING;
    this.step1Gender0 = N.UI_BINDING;
    this.step1Gender1 = N.UI_BINDING;
    this.skinColorPreview = N.UI_BINDING;
    this.formAnimationScript = N.UI_BINDING;
    this.syncGroup = N.UI_BINDING;
    this.maleImage = N.UI_BINDING;
    this.femaleImage = N.UI_BINDING;
    this.closeBtn = N.UI_BINDING;
    this.panelEnter = N.UI_BINDING;
    this.panelSuccess = N.UI_BINDING;
  }
  DoBusinessInit() {
    bqlog.SGameLog.info("DimensionCreateRoleFormView DoBusinessInit");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormView 1");
    this.skinList.RegisterMethodUnique(N.enListEventType.ElementEnable, this.OnSkinListItemEnable.bind(this));
    N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormView 1");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormView 2");
    N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormView 2");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormView 3");
    appInstance.AddUIEventListener(-442449845, this.OnCloseBtnClick, this);
    N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormView 3");
    this.BindParentComponents();
  }
  DoBusinessUninit() {
    bqlog.SGameLog.info("DimensionCreateRoleFormView DoBusinessUninit");
    this.skinList.UnregisterMethod(N.enListEventType.ElementEnable, this.OnSkinListItemEnable.bind(this));
    appInstance.RemoveUIEventListener(-442449845, this.OnCloseBtnClick, this);
  }
  BindParentComponents() {
    this._panelGender = this.panelGender;
    this._panelBase = this.panelBase;
    this._panelCloset = this.panelCloset;
    this._panelUGC = this.panelUGC;
    this._panelEnter = this.panelEnter;
    this._panelSuccess = this.panelSuccess;
    this._nextBtn = this.nextBtn;
    this._createRoleBtn = this.createRoleBtn;
    this._saveOutfitBtn = this.saveOutfitBtn;
    this._skinList = this.skinList;
    this._closetList = this.closetList;
    this._step1Gender0 = this.step1Gender0;
    this._step1Gender1 = this.step1Gender1;
    this._syncGroup = this.syncGroup;
    this._maleImage = this.maleImage;
    this._femaleImage = this.femaleImage;
    this._closeBtn = this.closeBtn;
  }
  DoBusinessOpen() {
  }
  DoBusinessClose() {
    super.DoBusinessClose();
  }
  RefreshUI() {
    super.RefreshUI();
  }
  Refresh2DPreview() {
    this.RefreshOutfitSetData();
    N.CUICommonSystem.SetObjImage(this.skinColorPreview, this.GetSkinPicPath(this.m_data.gender, this.m_data.skinColorID), this.m_puertProxyView.m_belongedFormScript);
  }
  PlayUIAnimByStep(step) {
    this.formAnimationScript.SetAnimationUIEvent(N.enAnimationEventType.AnimationEnd, 0);
    if (step === EnCreateRoleUIState.EN_PlayerCome) {
      N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormView.PlayUIAnimByStep.EN_PlayerCome");
      this.formAnimationScript.SetAnimationUIEvent(N.enAnimationEventType.AnimationEnd, 1636855171);
      this.formAnimationScript.PlayAnimation("UX_Form_DimensionCreateRoleLow_PlayerCome", true);
      N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormView.PlayUIAnimByStep.EN_PlayerCome");
    } else {
      if (step === EnCreateRoleUIState.EN_Gender) {
        N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormView.PlayUIAnimByStep.EN_Gender");
        this.formAnimationScript.PlayAnimation("UX_Form_DimensionCreateRoleLow_Gender", true);
        N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormView.PlayUIAnimByStep.EN_Gender");
      } else {
        if (step === EnCreateRoleUIState.EN_Base) {
          N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormView.PlayUIAnimByStep.EN_Base");
          this.formAnimationScript.PlayAnimation("UX_Form_DimensionCreateRoleLow_Base", true);
          N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormView.PlayUIAnimByStep.EN_Base");
        } else {
          if (step === EnCreateRoleUIState.EN_Closet) {
            N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormView.PlayUIAnimByStep.EN_Closet");
            this.formAnimationScript.PlayAnimation("UX_Form_DimensionCreateRoleLow_Closet", true);
            N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormView.PlayUIAnimByStep.EN_Closet");
          } else {
            if (step === EnCreateRoleUIState.EN_UGC) {
              N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormView.PlayUIAnimByStep.EN_UGC");
              this.formAnimationScript.PlayAnimation("UX_Form_DimensionCreateRoleLow_UGC", true);
              N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormView.PlayUIAnimByStep.EN_UGC");
            }
          }
        }
      }
    }
  }
  HandlePlayerComeState() {
    this.RefreshGender();
  }
  RefreshBase() {
    super.RefreshBase();
    this.Refresh2DPreview();
  }
  HandleGenderState() {
    this._panelGender.gameObject.CustomSetActive(true);
    this.RefreshGender();
  }
  HandleBaseState() {
    this._panelBase.gameObject.CustomSetActive(true);
    this.RefreshBase();
  }
  HandleClosetState() {
    this.RefreshCloset();
  }
  HandleUGCState() {
    this.RefreshUGC();
  }
  OnClosetListItemEnable(uiEvent) {
    super.OnClosetListItemEnable(uiEvent);
    const data = this.m_data;
    if (!data) {
      return;
    }
    const elementIndex = uiEvent.m_srcWidgetIndexInBelongedList;
    if (elementIndex < 0 || (elementIndex >= data.closetUsableList.Count)) {
      return;
    }
    const curUsable = data.closetUsableList.get_Item(elementIndex);
    const nameObj = N.Utility.FindChild(uiEvent.m_srcWidget, "itemCell/Name");
    N.CUICommonSystem.SetObjText(nameObj, curUsable.m_name);
  }
  GetSkinPicPath(gender, skinColorID) {
    const prefix = "UGUI/Form/HOK/151_Dimension/Sprite/CreateRole/SkinColor/";
    const picName = `${gender}_${skinColorID}`;
    return prefix + picName;
  }
  OnCloseBtnClick(_uiEvent) {
    appInstance.DispatchUIEvent_NoParam(-830928715);
  }
}
export { EnCreateRoleLowUIState };
export { DimensionCreateRoleLowFormViewData };
export { EnSkinListElement };
export { EnClosetListElement };
export { DimensionCreateRoleLowFormView as default };

