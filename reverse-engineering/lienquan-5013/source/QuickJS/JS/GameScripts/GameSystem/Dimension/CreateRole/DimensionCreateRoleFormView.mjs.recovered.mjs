/* ===== Module: <prebuilt-mod> ===== */
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";
import { Utils } from "../../../Util/Util.mjs";
import { EnCreateRoleUIState } from "./DimensionCreateRoleBaseFormLogic.mjs";
import DimensionCreateRoleBaseFormView from "./DimensionCreateRoleBaseFormView.mjs";
import { DimensionCreateRoleBaseFormViewData } from "./DimensionCreateRoleBaseFormView.mjs";

var EnSkinListElement;
var EnClosetListElement;
class DimensionCreateRoleFormViewData extends DimensionCreateRoleBaseFormViewData {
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
class DimensionCreateRoleFormView extends DimensionCreateRoleBaseFormView {
  constructor() {
    this.panelGender = N.UI_BINDING;
    this.panelBase = N.UI_BINDING;
    this.panelCloset = N.UI_BINDING;
    this.panelUGC = N.UI_BINDING;
    this.tipTxt = N.UI_BINDING;
    this.nextBtn = N.UI_BINDING;
    this.createRoleBtn = N.UI_BINDING;
    this.saveOutfitBtn = N.UI_BINDING;
    this.skinList = N.UI_BINDING;
    this.closetList = N.UI_BINDING;
    this.modelNested = N.UI_BINDING;
    this.modelNestedLod1 = N.UI_BINDING;
    this.step1Gender0 = N.UI_BINDING;
    this.step1Gender1 = N.UI_BINDING;
    this.step2Gender0 = N.UI_BINDING;
    this.step2Gender1 = N.UI_BINDING;
    this.videoNested = N.UI_BINDING;
    this.formAnimationScript = N.UI_BINDING;
    this.genderGroupAnimationScript = N.UI_BINDING;
    this.syncGroup = N.UI_BINDING;
    this.maleImage = N.UI_BINDING;
    this.femaleImage = N.UI_BINDING;
    this.closeBtn = N.UI_BINDING;
    this.panelEnter = N.UI_BINDING;
    this.panelSuccess = N.UI_BINDING;
    this.campImage = N.UI_BINDING;
    this.jobImage = N.UI_BINDING;
  }
  DoBusinessInit() {
    bqlog.SGameLog.info("DimensionCreateRoleFormView DoBusinessInit");
    this.skinList.RegisterMethodUnique(N.enListEventType.ElementEnable, this.OnSkinListItemEnable.bind(this));
    this.closetList.RegisterMethodUnique(N.enListEventType.ElementEnable, this.OnClosetListItemEnable.bind(this));
    appInstance.AddUIEventListener(-442449845, this.OnCloseBtnClick, this);
    appInstance.AddUIEventListener(888793773, this.OnVideoBegin, this);
    this.BindParentComponents();
    this.campImage.transform.parent.gameObject.CustomSetActive(false);
  }
  DoBusinessUninit() {
    bqlog.SGameLog.info("DimensionCreateRoleFormView DoBusinessUninit");
    this.skinList.UnregisterMethod(N.enListEventType.ElementEnable, this.OnSkinListItemEnable.bind(this));
    this.closetList.UnregisterMethod(N.enListEventType.ElementEnable, this.OnClosetListItemEnable.bind(this));
    appInstance.RemoveUIEventListener(-442449845, this.OnCloseBtnClick, this);
    appInstance.RemoveUIEventListener(888793773, this.OnVideoBegin, this);
  }
  BindParentComponents() {
    this._panelGender = this.panelGender;
    this._panelBase = this.panelBase;
    this._panelCloset = this.panelCloset;
    this._panelUGC = this.panelUGC;
    this._panelVideo = this.videoNested.gameObject;
    this._panelEnter = this.panelEnter;
    this._panelSuccess = this.panelSuccess;
    this._nextBtn = this.nextBtn;
    this._createRoleBtn = this.createRoleBtn;
    this._saveOutfitBtn = this.saveOutfitBtn;
    this._skinList = this.skinList;
    this._closetList = this.closetList;
    this._step1Gender0 = this.step1Gender0;
    this._step1Gender1 = this.step1Gender1;
    this._step2Gender0 = this.step2Gender0;
    this._step2Gender1 = this.step2Gender1;
    this._syncGroup = this.syncGroup;
    this._maleImage = this.maleImage;
    this._femaleImage = this.femaleImage;
    this._closeBtn = this.closeBtn;
  }
  DoBusinessOpen() {
    this.actorPartController = new N.CActorDisplayPartController();
    this.LoadModelNested();
  }
  DoBusinessClose() {
    super.DoBusinessClose();
    if (this.actorPartController) {
      this.actorPartController.Uninit();
    }
  }
  RefreshUI() {
    super.RefreshUI();
    bqlog.SGameLog.info(` DimensionCreateRoleFormView RefreshUI 111 this.m_data.uiState: ${this.m_data.uiState}`);
    if (this.m_data.uiState !== EnCreateRoleUIState.EN_FullScreenEffect) {
      if (this.m_data.uiState !== EnCreateRoleUIState.EN_PlayerCome) {
        this.RefreshActorDisplay();
      }
    }
  }
  OnCloseBtnClick(_uiEvent) {
    const messageBoxForm = N.OLDSYS_CUIManager.GetInstance().GetForm(N.CUICommonSystem.FORM_MESSAGE_BOX);
    if (messageBoxForm != null) {
      bqlog.SGameLog.info(" OnCloseBtnClick messageBoxForm != null ");
      return;
    }
    appInstance.DispatchUIEvent_NoParam(-830928715);
  }
  RefreshActorDisplay() {
    const data = this.m_data;
    bqlog.SGameLog.info(` DimensionCreateRoleFormView RefreshActorDisplay 111 !data : ${!data}  !this.actorPartController : ${!this.actorPartController}`);
    if (!data || (!this.actorPartController)) {
      return;
    }
    const actorDisplayData = this.BuildActorDisplayData();
    this.actorPartController.SetData(actorDisplayData);
  }
  BuildActorDisplayData(isLerp, resetRotation, reserveAnimState, asyncLoad) {
    let heroId = Utils.GetMultiAreaGlobalInfoValue(1027);
    if (heroId === 0) {
      heroId = 584;
    }
    bqlog.SGameLog.info(` DimensionCreateRoleFormView BuildActorDisplayData heroId : ${heroId}`);
    this.RefreshOutfitSetData();
    const displayData = new N.CActorDisplayData(heroId, this.m_data.outfitSetData, N.enDimension3DPositionType.ClosetFullBody, N.enDimensionCharacterType.CustomModel, isLerp, resetRotation, reserveAnimState);
    displayData.m_asyncLoad = asyncLoad;
    return displayData;
  }
  LoadModelNested() {
    if (N.GameSettings.DeviceLevel < N.SGameDeviceLevel.High) {
      this.modelNested.LoadWidget();
      this.actorPartController.Init(null, this.m_puertProxyView.m_belongedFormScript, this.modelNested.transform);
      return;
    }
    this.modelNestedLod1.LoadWidget();
    this.actorPartController.Init(null, this.m_puertProxyView.m_belongedFormScript, this.modelNestedLod1.transform);
  }
  ShowModelNested() {
    bqlog.SGameLog.info(" DimensionCreateRoleFormView.ShowModelNested ");
    if (N.GameSettings.DeviceLevel < N.SGameDeviceLevel.High) {
      this.modelNested.gameObject.CustomSetActive(true);
      return;
    }
    this.modelNestedLod1.gameObject.CustomSetActive(true);
  }
  GetVideoPartRoot() {
    return this.videoNested.LoadAndGetWidgetTrans();
  }
  RefreshGender() {
    super.RefreshGender();
    this.RefreshGenderSelectState();
  }
  RefreshGenderSelectState() {
    const isFemaleOn = this.m_data.gender === 2;
    this._step1Gender0.graphic.gameObject.CustomSetActive(!isFemaleOn);
    this._step1Gender1.graphic.gameObject.CustomSetActive(isFemaleOn);
  }
  RefreshBase() {
    super.RefreshBase();
    this.ShowModelNested();
    const isFemaleOn = this.m_data.gender === 2;
    this.InitGenderIcon(this._step2Gender0.transform, this._step2Gender0.transform.Find("Mask"), this._step2Gender0.transform.Find("selected"), !isFemaleOn);
    this.InitGenderIcon(this._step2Gender1.transform, this._step2Gender1.transform.Find("Mask"), this._step2Gender1.transform.Find("selected"), isFemaleOn);
    if (isFemaleOn) {
      this.step2Gender0.transform.SetSiblingIndex(0);
      return;
    }
    this.step2Gender1.transform.SetSiblingIndex(0);
  }
  InitGenderIcon(gender, mask, selected, isActive) {
    gender.transform.localScale = (isActive ? new U.Vector3(0.9, 0.9, 0.9) : new U.Vector3(0.7, 0.7, 0.7));
    mask?.gameObject.CustomSetActive(!isActive);
    selected?.gameObject.CustomSetActive(isActive);
  }
  HandleFullScreenEffectState() {
    this._panelVideo?.gameObject.CustomSetActive(true);
  }
  HandlePlayerComeState() {
    this._panelVideo?.gameObject.CustomSetActive(true);
  }
  HandleGenderState() {
    this._panelGender.gameObject.CustomSetActive(true);
    this._panelVideo?.gameObject.CustomSetActive(true);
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
  OnVideoBegin(uiEvent) {
    const step = uiEvent.m_customizedParams;
    if (step === EnCreateRoleUIState.EN_PlayerCome) {
      this.formAnimationScript.PlayAnimation("UX_Form_DimensionCreateRole_PlayerCome", true);
    }
  }
  PlayUIAnimByStep(step) {
    this.formAnimationScript.SetAnimationUIEvent(N.enAnimationEventType.AnimationEnd, 0);
    if (step === EnCreateRoleUIState.EN_FullScreenEffect) {
      this.formAnimationScript.PlayAnimation("UX_Form_DimensionCreateRole_FullScreenEffect", true);
    } else {
      if (step === EnCreateRoleUIState.EN_Gender) {
        this.formAnimationScript.PlayAnimation("UX_Form_DimensionCreateRole_Gender", true);
        this.ShowModelNested();
      } else {
        if (step === EnCreateRoleUIState.EN_Base) {
          if (N.RTL.IsRTL) {
            this.formAnimationScript.PlayAnimation("UX_Form_DimensionCreateRole_Base_rtl", true);
          } else {
            this.formAnimationScript.PlayAnimation("UX_Form_DimensionCreateRole_Base", true);
            if (step === EnCreateRoleUIState.EN_Closet) {
              this.formAnimationScript.PlayAnimation("UX_Form_DimensionCreateRole_Closet", true);
            } else {
              if (step === EnCreateRoleUIState.EN_UGC) {
                if (N.RTL.IsRTL) {
                  this.formAnimationScript.PlayAnimation("UX_Form_DimensionCreateRole_UGC_rtl", true);
                } else {
                  this.formAnimationScript.PlayAnimation("UX_Form_DimensionCreateRole_UGC", true);
                }
              }
            }
          }
        } else {
          if (step === EnCreateRoleUIState.EN_Closet) {
            this.formAnimationScript.PlayAnimation("UX_Form_DimensionCreateRole_Closet", true);
          } else {
            if (step === EnCreateRoleUIState.EN_UGC) {
              if (N.RTL.IsRTL) {
                this.formAnimationScript.PlayAnimation("UX_Form_DimensionCreateRole_UGC_rtl", true);
              } else {
                this.formAnimationScript.PlayAnimation("UX_Form_DimensionCreateRole_UGC", true);
              }
            }
          }
        }
      }
    }
  }
  PlayChangeGenderAnim(isFemale) {
    if (isFemale) {
      this.step2Gender0.transform.SetSiblingIndex(0);
      this.genderGroupAnimationScript.PlayAnimation("UX_Form_DimensionCreateRole_Base_ChangeToFemale", true);
      return;
    }
    this.step2Gender1.transform.SetSiblingIndex(0);
    this.genderGroupAnimationScript.PlayAnimation("UX_Form_DimensionCreateRole_Base_ChangeToMale", true);
  }
  SetHideUnderForm() {
    if (!this.m_puertProxyView.m_belongedFormScript.m_hideUnderForms) {
      this.m_puertProxyView.m_belongedFormScript.SetHideUnderForm(true);
    }
  }
  UpdateUgc() {
    bqlog.SGameLog.info(" DimensionCreateRoleFormView UpdateUgc 111 ");
    if (!N.CDimensionSystem.instance.CanLoadDimenisonHeroUgcAndShowEntrance) {
      return;
    }
    bqlog.SGameLog.info(" DimensionCreateRoleFormView UpdateUgc 222 ");
    this.closeBtn.transform.parent.gameObject.CustomSetActive(false);
    bqlog.SGameLog.info(" DimensionCreateRoleFormView UpdateUgc 333 ");
    this._panelUGC.transform.Find("NoUGCData").gameObject.CustomSetActive(false);
    this.campImage.gameObject.CustomSetActive(true);
    this.campImage.transform.parent.gameObject.CustomSetActive(true);
    const heroId = Utils.GetMultiAreaGlobalInfoValue(1027);
    bqlog.SGameLog.info(`DimensionCreateRoleFormView UpdateUgc 444 heroId : ${heroId}`);
    N.CDimensionUtility.SetDimensionUGCImageWithOutMaskOn(this.m_puertProxyView.m_belongedFormScript, this.campImage.gameObject, heroId, N.COM_VIRTUAL_APPEARANCE_IMAGE_TYPE.COM_VIRTUAL_APPEARANCE_IMAGE_BUST, N.CDimensionSystem.UGCInfo);
    this.modelNested.transform.GetChild(0)?.GetChild(0)?.Find("_root")?.gameObject.CustomSetActive(false);
    bqlog.SGameLog.info(" DimensionCreateRoleFormView UpdateUgc 555 ");
    this.jobImage.gameObject.CustomSetActive(true);
    const heroData = N.GameDataMgr.heroDatabin.GetDataByKey(heroId);
    if (heroData === null) {
      if (this.jobImage !== null) {
        N.CUICommonSystem.SetHeroJobForDimension2(this.jobImage.gameObject, heroData.bJob);
        bqlog.SGameLog.info(" DimensionCreateRoleFormView UpdateUgc 666 bJob: {0}", heroData.bJob);
        return;
      }
    }
    bqlog.SGameLog.info(" DimensionCreateRoleFormView UpdateUgc 666 else ");
  }
  SetCloseBtnGray(isGray) {
    const alpha = (isGray ? 0.5 : 1);
    this.closeBtn.transform.parent.GetComponent(puerts.$typeof(CSharp.UnityEngine.CanvasGroup)).alpha = alpha;
  }
}
export { DimensionCreateRoleFormViewData };
export { EnSkinListElement };
export { EnClosetListElement };
export { DimensionCreateRoleFormView as default };

