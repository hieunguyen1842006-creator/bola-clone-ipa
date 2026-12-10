/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { EnCreateRoleUIState } from "./DimensionCreateRoleBaseFormLogic.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";
import { Utils } from "../../../Util/Util.mjs";
import CachableBinder from "../../../Util/cachableBinder.mjs";

class DimensionCreateRoleBaseFormViewData {
  constructor() {
    this.gender = 1;
    this.skinColorID = 0;
    this.uiState = EnCreateRoleUIState.EN_Gender;
  }
}
class DimensionCreateRoleBaseFormView extends CBusinessViewController {
  constructor() {
    this._panelGender = N.UI_BINDING;
    this._panelBase = N.UI_BINDING;
    this._panelCloset = N.UI_BINDING;
    this._panelUGC = N.UI_BINDING;
    this._panelVideo = N.UI_BINDING;
    this._nextBtn = N.UI_BINDING;
    this._createRoleBtn = N.UI_BINDING;
    this._saveOutfitBtn = N.UI_BINDING;
    this._skinList = N.UI_BINDING;
    this._closetList = N.UI_BINDING;
    this._step1Gender0 = N.UI_BINDING;
    this._step1Gender1 = N.UI_BINDING;
    this._step2Gender0 = N.UI_BINDING;
    this._step2Gender1 = N.UI_BINDING;
    this._syncGroup = N.UI_BINDING;
    this._maleImage = N.UI_BINDING;
    this._femaleImage = N.UI_BINDING;
    this._closeBtn = N.UI_BINDING;
    this._panelEnter = N.UI_BINDING;
    this._panelSuccess = N.UI_BINDING;
    this.m_closeBtnTimeSeq = 0;
    this.m_delayShowCloseBtnTime = 20000;
  }
  DoBusinessClose() {
    bqlog.SGameLog.info(" DoBusinessClose  RemoveTimer ");
    N.CTimerManager.GetInstance().RemoveTimer(this.m_closeBtnTimeSeq);
  }
  SetStep1FemaleToggleListener(callback) {
    this._step1Gender0.onValueChanged.RemoveAllListeners();
    this._step1Gender1.onValueChanged.AddListener(callback);
  }
  SetStep1ToggleCanClick(state) {
    this._step1Gender0.enabled = state;
    this._step1Gender1.enabled = state;
  }
  SetSkinColorListListener(callback) {
    this._skinList.RegisterMethodUnique(N.enListEventType.SelectChanged, callback);
  }
  SetClosetListListener(callback) {
  }
  RefreshUI() {
    const data = this.m_data;
    if (!data) {
      return;
    }
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleBaseFormViewOnBegin1");
    this.ResetAllPanels();
    N.CLingBaoUtility.EndSample("DimensionCreateRoleBaseFormViewOnBegin1");
    if (data.uiState === EnCreateRoleUIState.EN_FullScreenEffect) {
      N.CLingBaoUtility.BeginSample("DimensionCreateRoleBaseFormViewOnBegin2");
      this.HandleFullScreenEffectState();
      N.CLingBaoUtility.EndSample("DimensionCreateRoleBaseFormViewOnBegin2");
    } else {
      if (data.uiState === EnCreateRoleUIState.EN_PlayerCome) {
        N.CLingBaoUtility.BeginSample("DimensionCreateRoleBaseFormViewOnBegin3");
        this.HandlePlayerComeState();
        N.CLingBaoUtility.EndSample("DimensionCreateRoleBaseFormViewOnBegin3");
      } else {
        if (data.uiState === EnCreateRoleUIState.EN_Gender) {
          N.CLingBaoUtility.BeginSample("DimensionCreateRoleBaseFormViewOnBegin4");
          this.HandleGenderState();
          N.CLingBaoUtility.EndSample("DimensionCreateRoleBaseFormViewOnBegin4");
        } else {
          if (data.uiState === EnCreateRoleUIState.EN_Base) {
            N.CLingBaoUtility.BeginSample("DimensionCreateRoleBaseFormViewOnBegin5");
            this.HandleBaseState();
            N.CLingBaoUtility.EndSample("DimensionCreateRoleBaseFormViewOnBegin5");
          } else {
            if (data.uiState === EnCreateRoleUIState.EN_Closet) {
              N.CLingBaoUtility.BeginSample("DimensionCreateRoleBaseFormViewOnBegin6");
              this.HandleClosetState();
              N.CLingBaoUtility.EndSample("DimensionCreateRoleBaseFormViewOnBegin6");
            } else {
              if (data.uiState === EnCreateRoleUIState.EN_UGC) {
                N.CLingBaoUtility.BeginSample("DimensionCreateRoleBaseFormViewOnBegin7");
                this.HandleUGCState();
                N.CLingBaoUtility.EndSample("DimensionCreateRoleBaseFormViewOnBegin7");
              }
            }
          }
        }
      }
    }
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleBaseFormViewOnBegin8");
    this.SetCloseBtnTimer();
    N.CLingBaoUtility.EndSample("DimensionCreateRoleBaseFormViewOnBegin8");
  }
  ResetAllPanels() {
    this._panelGender.gameObject.CustomSetActive(false);
    this._panelBase.gameObject.CustomSetActive(false);
    this._panelUGC.gameObject.CustomSetActive(false);
    this._panelVideo?.gameObject.CustomSetActive(false);
    this._panelEnter.gameObject.CustomSetActive(false);
    this._panelSuccess.gameObject.CustomSetActive(false);
  }
  HandleFullScreenEffectState() {
  }
  HandlePlayerComeState() {
  }
  HandleGenderState() {
  }
  HandleBaseState() {
  }
  HandleClosetState() {
  }
  HandleUGCState() {
  }
  SetCloseBtnTimer() {
    this._closeBtn.gameObject.CustomSetActive(false);
    bqlog.SGameLog.info(` SetCloseBtnTimer clearTimeout this.m_data.uiState :  ${this.m_data.uiState}`);
    N.CTimerManager.GetInstance().RemoveTimer(this.m_closeBtnTimeSeq);
    if (this.m_data.uiState > EnCreateRoleUIState.EN_PlayerCome) {
      bqlog.SGameLog.info(" SetCloseBtnTimer this.m_closeBtnTimeSeq = setTimeout ");
      this.m_closeBtnTimeSeq = N.CTimerManager.GetInstance().AddTimer(this.m_delayShowCloseBtnTime, 1, CachableBinder.bind(function () {
        bqlog.SGameLog.info(" SetCloseBtnTimer _closeBtn.gameObject.CustomSetActive(true) 1 ");
        if (this._closeBtn != null) {
          this._closeBtn.gameObject.CustomSetActive(true);
        }
        bqlog.SGameLog.info(" SetCloseBtnTimer _closeBtn.gameObject.CustomSetActive(true) 2");
      }, this));
    }
  }
  RefreshGender() {
    const data = this.m_data;
    if (!data) {
      return;
    }
    const isFemaleOn = data.gender === 2;
    this.RefreshGenderList(this._step1Gender0, this._step1Gender1, isFemaleOn);
  }
  RefreshBase() {
    const data = this.m_data;
    if (!data) {
      return;
    }
    this.RefreshSkinColorList(this._skinList, this.m_data.skinColorList, this.m_data.skinColorID);
    bqlog.SGameLog.info(` RefreshBase this.m_data.skinColorList.length :  ${this.m_data.skinColorList.length}`);
    this.RefreshSyncBtn();
  }
  RefreshSyncBtn() {
    const isDiff = this.IsUGCBaseDataDiff();
    this._syncGroup.gameObject.CustomSetActive(isDiff);
  }
  RefreshCloset() {
    const data = this.m_data;
    if (!data) {
      return;
    }
  }
  RefreshUGC() {
    this._maleImage.gameObject.CustomSetActive(this.m_data.gender !== 2);
    this._femaleImage.gameObject.CustomSetActive(this.m_data.gender === 2);
    const ugcBtn = this._panelUGC.transform.Find("NoUGCData");
    const heroId = Utils.GetMultiAreaGlobalInfoValue(1027);
    if (ugcBtn != null) {
      ugcBtn.gameObject.CustomSetActive(N.CDimensionSystem.GetInstance().CanLoadDimenisonHeroUgcAndShowEntrance);
      const ugcBtnEvent = ugcBtn.GetComponent(puerts.$typeof(N.CUIEventScript));
      if (ugcBtnEvent != null) {
        ugcBtnEvent.RegisterMethodUnique(N.enUIEventType.Click, function () {
          if (!N.CDimensionSystem.IsHaveCurHero(heroId, true)) {
            return;
          }
          const heroJob = N.CDimensionUtility.GetHeroJobByDimensionHeroID(heroId);
          bqlog.SGameLog.info(` RefreshUGC heroJob :  ${heroJob}`);
          N.CDimensionSystem.JumpToDimensionUGCCampWithTs(heroJob);
          N.CDimensionSystem.DimensionReportCustomEvent(5050, 0, "Dimensiom_Ugc_CreateHero_CreateUgc_Click");
        });
      }
    }
  }
  RefreshGenderList(gender0, gender1, isFemale) {
    const isFemaleOn = isFemale;
    const isMaleOn = !isFemale;
    if (gender0.isOn !== isMaleOn) {
      gender0.isOn = isMaleOn;
    }
    if (gender1.isOn !== isFemaleOn) {
      gender1.isOn = isFemaleOn;
    }
  }
  RefreshSkinColorList(skinList, skinColorList, curSkinColorID) {
    skinList.SetElementAmount(skinColorList.length);
    let skinColorIndex = 0;
    for (let i = 0; i < skinColorList.length; i++) {
      if (skinColorList[i].bID === curSkinColorID) {
        skinColorIndex = i;
      }
    }
    skinList.SelectElement(skinColorIndex, false);
  }
  RefreshClosetList(closetList, outfitUsableList, curOutfitUsable) {
    closetList.SetElementAmount(outfitUsableList.Count);
    let usableIndex = 0;
    for (let i = 0; i < outfitUsableList.Count; i++) {
      if (outfitUsableList.get_Item(i).m_baseID === curOutfitUsable.m_baseID) {
        usableIndex = i;
      }
    }
    closetList.SelectElement(usableIndex, false);
  }
  OnSkinListItemEnable(uiEvent) {
    const data = this.m_data;
    if (!data) {
      return;
    }
    const elementIndex = uiEvent.m_srcWidgetIndexInBelongedList;
    if (elementIndex < 0 || (elementIndex >= data.skinColorList.length)) {
      return;
    }
    const listElementScript = uiEvent.m_srcWidget.GetComponent(puerts.$typeof(N.CUIListElementScript));
    const image = listElementScript.m_iconSprite;
    image.color = N.CUICommonSystem.HexToColor(data.skinColorList[elementIndex].szSkinColor);
  }
  OnClosetListItemEnable(uiEvent) {
    const data = this.m_data;
    if (!data) {
      return;
    }
    const elementIndex = uiEvent.m_srcWidgetIndexInBelongedList;
    if (elementIndex < 0 || (elementIndex >= data.closetUsableList.Count)) {
      return;
    }
    const listElementScript = uiEvent.m_srcWidget.GetComponent(puerts.$typeof(N.CUIListElementScript));
    N.CUICommonSystem.SetDimensionItemCell(this.m_puertProxyView.m_belongedFormScript, listElementScript, data.closetUsableList.get_Item(elementIndex), false, false, false, false, false, false);
  }
  IsUGCBaseDataDiff() {
    if (this.IsUGCBaseDataValid()) {
      return this.m_data.ugcBaseData?.Gender !== this.m_data.gender || (this.m_data.ugcBaseData?.SkinColorID !== this.m_data.skinColorID);
    }
    return false;
  }
  IsUGCBaseDataValid() {
    return this.IsUGCBaseDataValid1(this.m_data.ugcBaseData);
  }
  IsUGCBaseDataValid1(ugcBaseData) {
    if (ugcBaseData === null) {
      if (ugcBaseData !== undefined) {
        if (ugcBaseData.Gender !== 0) {
          if (ugcBaseData.SkinColorID !== 0) {
            return true;
          }
        }
      }
    }
    return false;
  }
  RefreshActorDisplay() {
  }
  RefreshOutfitSetData() {
    const outfitSetData = new N.CDimensionOutfitSetData(this.m_data.gender, this.m_data.skinColorID);
    outfitSetData.TakeOnDimensionUseable(this.m_data.closetSelectUsable, false);
    this.m_data.outfitSetData = outfitSetData;
  }
  UpdateUgc() {
  }
  SetCloseBtnGray(isGray) {
  }
}
export { DimensionCreateRoleBaseFormViewData };
export { DimensionCreateRoleBaseFormView as default };

