/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import CLingBaoWardrobeFormView from "../View/CLingBaoWardrobeFormView.mjs";
import { CLingBaoAssetType } from "../View/CLingBaoWardrobeFormView.mjs";
import { CLingBaoClothes } from "../View/CLingBaoWardrobeFormView.mjs";
import { CLingBaoWardrobeFormViewData } from "../View/CLingBaoWardrobeFormView.mjs";
import { enCLingBaoNewlyAcquiredAssetNodeTag } from "../View/CLingBaoWardrobeFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import CLingBaoSystem from "../System/CLingBaoSystem.mjs";
import CLingbaoNoteDotPartLogic from "../Part/PartLogic/CLingbaoNoteDotPartLogic.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";
import CLingBaoWardrobeDetailInfoFormLogic from "./CLingBaoWardrobeDetailInfoFormLogic.mjs";
import ClingBaoWardrobeDisplayTipFormLogic from "./ClingBaoWardrobeDisplayTipFormLogic.mjs";
import CLingBaoSuitFeatureFormLogic from "./CLingBaoSuitFeatureFormLogic.mjs";

class CLingBaoWardrobeFormLogic extends CFormLogic {
  constructor() {
    this.m_data = new CLingBaoWardrobeFormViewData();
    this.m_sacredAnimalSysytem = undefined;
    this.m_lingBaoSys = undefined;
    this.m_curShapeType = 1;
    this.m_curSelectedTypeIndex = 0;
    this.m_typeUnlockNumberMap = new Map();
    this.m_allTypeUnlockNumber = 0;
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/164_LingBao/LingBaoHome/Form/Form_LingBaoWardrobe.prefab";
  }
  SetView(cmp) {
    return new CLingBaoWardrobeFormView(cmp);
  }
  OnEnter() {
    N.CSoundManager.GetInstance().PostEvent("Play_V103_Sanrio_Exchange");
    bqlog.SGameLog.info("[LingBao] OnEnter 灵宝衣橱界面 v3.0");
    this.m_lingBaoSys = appInstance.GetSystem(CLingBaoSystem);
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.DisPlay.LoadData");
    this.m_lingBaoSys?.LoadDatacfg();
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.DisPlay.LoadData");
    bqlog.SGameLog.info("[LingBao] 加载数据档完成");
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.DisPlay.InitData");
    this.m_sacredAnimalSysytem = N.CSacredAnimalSystem.GetInstance();
    bqlog.SGameLog.info("[LingBao] 获取系统实例");
    bqlog.SGameLog.info(`sacredAnimalSysytem:${(this.m_sacredAnimalSysytem ? "not null" : "null")}`);
    this.RegistListener();
    bqlog.SGameLog.info("[LingBao] 注册监听器完成");
    this.InitData();
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.DisPlay.InitData");
    bqlog.SGameLog.info("[LingBao] 初始化数据完成");
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.DisPlay.SetData");
    bqlog.SGameLog.info(`[LingBao] 设置数据到View ,m_data: ${this.m_data}`);
    try {
      this.m_view.SetData(this.m_data);
    } catch (e) {
      error = e;
      bqlog.SGameLog.error(`[LingBao] SetData 异常: ${error?.stack ?? (e)}`);
    }
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.DisPlay.SetData");
    N.TLogReportMgr.instance.ReportCustomEvent(4854);
    N.CSacredAnimalSystem.instance.OnLingBaoWardrobeGuideFinish();
    bqlog.SGameLog.info("[LingBao] OnEnter End 灵宝衣橱界面");
  }
  OnLeave() {
    this.m_allTypeUnlockNumber = 0;
    this.m_typeUnlockNumberMap.clear();
    this.LogoutListener();
    this.m_lingBaoSys?.ClearDatacfg();
    N.OLDSYS_CUIManager.GetInstance().CloseMessageBox();
    this.CloseDetailAndTipForms();
    N.CSoundManager.GetInstance().PostEvent("Play_V103_Sanrio_Cancel");
  }
  RegistListener() {
    bqlog.SGameLog.info("[LingBao] RegistListener UI");
    appInstance.AddUIEventListener(1569080483, this.OnSaveClick, this);
    appInstance.AddUIEventListener(33120694, this.OnTypeElementSelectChanged, this);
    appInstance.AddUIEventListener(1676104907, this.OnSkinElementClick, this);
    appInstance.AddUIEventListener(2128663359, this.OnColorElementClick, this);
    appInstance.AddUIEventListener(-119449182, this.OnClothesTipsClick, this);
    appInstance.AddUIEventListener(1703845290, this.OnLingBaoFormSwitchClick, this);
    appInstance.AddUIEventListener(1286068637, this.OnTypeEelmentEnable, this);
    appInstance.AddUIEventListener(478510752, this.OnSkinElementEnable, this);
    appInstance.AddUIEventListener(1622920876, this.OnColorElementEnable, this);
    appInstance.AddUIEventListener(258229170, this.OnLingBaoChangeShapeWithoutSave, this);
    appInstance.AddUIEventListener(1450217749, this.OnLingbaoSaveAndChangeShape, this);
    appInstance.AddUIEventListener(-636786054, this.OnReturnClick, this);
    appInstance.AddUIEventListener(114169916, this.OnSaveAndExit, this);
    appInstance.AddUIEventListener(646995851, this.OnExit, this);
    appInstance.AddUIEventListener(18585626, this.OnExit, this);
    bqlog.SGameLog.info("[LingBao] RegistListener UI End");
    appInstance.AddEventHandler2(N.EventIDNew.LINGBAO_WARDROBE_NOTEDATA_CHANGED, this.OnNoteDataChanged, this, CSharp.System.Int32, CSharp.System.Int32);
    bqlog.SGameLog.info("[LingBao] RegistListener Event 1 End");
    appInstance.AddEventHandler1(N.EventIDNew.LINGBAO_SET_CUSTOM_OUTFIT_RESPONED, this.OnGetSaveResult, this, CSharp.System.Int32);
    bqlog.SGameLog.info("[LingBao] RegistListener Event 2 End");
    appInstance.AddEventHandler1(N.EventIDNew.LINGBAO_CHANGE_SHAPE_RESPONED, this.OnLingBaoFormChangedSuccess, this, CSharp.System.UInt32);
    bqlog.SGameLog.info("[LingBao] RegistListener Event 3 End");
  }
  LogoutListener() {
    appInstance.RemoveUIEventListener(1569080483, this.OnSaveClick, this);
    appInstance.RemoveUIEventListener(33120694, this.OnTypeElementSelectChanged, this);
    appInstance.RemoveUIEventListener(1676104907, this.OnSkinElementClick, this);
    appInstance.RemoveUIEventListener(2128663359, this.OnColorElementClick, this);
    appInstance.RemoveUIEventListener(-119449182, this.OnClothesTipsClick, this);
    appInstance.RemoveUIEventListener(1703845290, this.OnLingBaoFormSwitchClick, this);
    appInstance.RemoveUIEventListener(1286068637, this.OnTypeEelmentEnable, this);
    appInstance.RemoveUIEventListener(478510752, this.OnSkinElementEnable, this);
    appInstance.RemoveUIEventListener(1622920876, this.OnColorElementEnable, this);
    appInstance.RemoveUIEventListener(258229170, this.OnLingBaoChangeShapeWithoutSave, this);
    appInstance.RemoveUIEventListener(1450217749, this.OnLingbaoSaveAndChangeShape, this);
    appInstance.RemoveUIEventListener(-636786054, this.OnReturnClick, this);
    appInstance.RemoveUIEventListener(114169916, this.OnSaveAndExit, this);
    appInstance.RemoveUIEventListener(646995851, this.OnExit, this);
    appInstance.RemoveUIEventListener(18585626, this.OnExit, this);
    appInstance.RemoveEventHandler2(N.EventIDNew.LINGBAO_WARDROBE_NOTEDATA_CHANGED, this.OnNoteDataChanged, this, CSharp.System.Int32, CSharp.System.Int32);
    appInstance.RemoveEventHandler1(N.EventIDNew.LINGBAO_SET_CUSTOM_OUTFIT_RESPONED, this.OnGetSaveResult, this, CSharp.System.Int32);
    appInstance.RemoveEventHandler1(N.EventIDNew.LINGBAO_CHANGE_SHAPE_RESPONED, this.OnLingBaoFormChangedSuccess, this, CSharp.System.UInt32);
  }
  InitData() {
    if (!this.m_lingBaoSys || (!this.m_sacredAnimalSysytem)) {
      bqlog.SGameLog.info("InitData: m_lingBaoSys or m_sacredAnimalSysytem is null");
      return;
    }
    this.m_allTypeUnlockNumber = 0;
    this.m_typeUnlockNumberMap.clear();
    let isSuit = false;
    const showData = this.m_sacredAnimalSysytem.GetSelfLingBaoShowData().GetClone();
    this.m_data.OriginalModelShowData = showData;
    this.m_data.IsExistDiff = this.m_lingBaoSys.IsWearDiff(showData.GetPartIDsForLoad(), this.m_data.OriginalModelShowData.GetPartIDsForLoad());
    this.m_curShapeType = showData.m_shape;
    this.m_data.m_curShapeType = this.m_curShapeType;
    const curClothesUsingList = [];
    let curClothesUsing = this.m_data.GetClothesAndCreateCache(showData.m_suitID, true);
    if (curClothesUsing) {
      curClothesUsingList.push(curClothesUsing);
    }
    const suitPartIDs = showData.GetPartIDsForLoad();
    for (let i = 0; i < suitPartIDs.Length; i++) {
      curClothesUsing = this.m_data.GetClothesAndCreateCache(suitPartIDs.get_Item(i), false);
      if (curClothesUsing) {
        curClothesUsingList.push(curClothesUsing);
      }
    }
    this.m_data.CurUsingClothes = curClothesUsingList;
    const assetTypeListData = [];
    for (const assetType of this.m_lingBaoSys.assetTypeList) {
      if (!(assetType.FormType === this.m_curShapeType)) {
        continue;
      }
      if (!(assetType.IsShow !== 0)) {
        continue;
      }
      const assetTypeData = new CLingBaoAssetType(assetType);
      assetTypeListData.push(assetTypeData);
    }
    this.m_data.AssetTypeData = assetTypeListData;
    this.m_curSelectedTypeIndex = 0;
    this.m_data.curSelectedAssetType = this.m_data.AssetTypeData[this.m_curSelectedTypeIndex];
    if (this.m_data.curSelectedAssetType) {
      isSuit = this.m_data.curSelectedAssetType.isSuit;
      this.m_data.WardrobeData = this.GetClothesListData(this.m_curShapeType, this.m_data.curSelectedAssetType.type, isSuit);
      let unlockNumber = 0;
      for (const clothes of this.m_data.WardrobeData) {
        if (clothes.unlock) {
          unlockNumber += 1;
        }
        for (const colorPlan of clothes.GetColorPlanList()) {
          if (!(colorPlan.unlock)) {
            continue;
          }
          if (!(colorPlan.suitOrPartId !== clothes.id)) {
            continue;
          }
          unlockNumber += 1;
        }
      }
      this.m_typeUnlockNumberMap.set(this.m_data.curSelectedAssetType.id, unlockNumber);
      this.m_allTypeUnlockNumber = this.m_allTypeUnlockNumber + unlockNumber;
      if (this.m_data.curSelectedClothes) {
        const clothes = this.m_data.curSelectedClothes;
        this.m_data.ColorPlanData = clothes.GetColorPlanList();
      } else {
        this.m_data.ColorPlanData = [];
      }
    }
    for (const typeData of this.m_data.AssetTypeData) {
      if (this.m_data.curSelectedAssetType) {
        if (typeData.id === this.m_data.curSelectedAssetType.id) {
          continue;
        }
      }
      const typeClothesList = this.GetClothesListData(this.m_curShapeType, typeData.type, typeData.isSuit, false);
      let typeUnlockNumber = 0;
      for (const clothes of typeClothesList) {
        if (clothes.unlock) {
          typeUnlockNumber += 1;
        }
        for (const colorPlan of clothes.GetColorPlanList()) {
          if (!(colorPlan.unlock)) {
            continue;
          }
          if (!(colorPlan.suitOrPartId !== clothes.id)) {
            continue;
          }
          typeUnlockNumber += 1;
        }
      }
      this.m_typeUnlockNumberMap.set(typeData.id, typeUnlockNumber);
      this.m_allTypeUnlockNumber = this.m_allTypeUnlockNumber + typeUnlockNumber;
    }
    bqlog.SGameLog.info(`[LingBao] InitData m_allTypeUnlockNumber:${this.m_allTypeUnlockNumber}`);
    for (const [key, value] of this.m_typeUnlockNumberMap.entries()) {
      bqlog.SGameLog.info(`[LingBao] InitData m_typeUnlockNumberMap:${key}:${value}`);
    }
    for (const typeData of this.m_data.AssetTypeData) {
      typeData.unlock = this.IsAssetTypeUnlocked(this.m_curShapeType, typeData.id);
    }
    for (const id of this.m_lingBaoSys.newlyAcquiredSuitIDs) {
      const newClothes = this.m_data.GetClothesAndCreateCache(id, true);
      if (!(newClothes)) {
        continue;
      }
      this.m_data.AddNewGetClothes(newClothes);
    }
    for (const id of this.m_lingBaoSys.newlyAcquiredSuitPartIDs) {
      newClothes = this.m_data.GetClothesAndCreateCache(id, false);
      if (!(newClothes)) {
        continue;
      }
      this.m_data.AddNewGetClothes(newClothes);
    }
  }
  OnExit(_uiEvent) {
    this.m_view.CloseModelView();
    this.Stop();
    N.CUIManager.instance.CloseForm(CLingBaoSuitFeatureFormLogic.formPrefabPath);
  }
  OnSaveAndExit(_uiEvent) {
    if (this.save()) {
      this.m_view.CloseModelView();
      this.Stop();
    }
  }
  save() {
    if (!this.m_data.IsExistDiff) {
      bqlog.SGameLog.info("[LingBao] 当前没有任何修改，无法保存");
      return false;
    }
    if (this.m_data.ModelShowData) {
      const lockClosthes = this.GetLockClothesListOnWearing();
      if (lockClosthes.length === 0) {
        bqlog.SGameLog.info("[LingBao] 保存方案");
        this.m_sacredAnimalSysytem?.SaveCurCustomOutfitSet(this.m_data.ModelShowData);
        this.ClickToReportOnSave(this.m_data.ModelShowData);
        return true;
      }
      this.OpenDisPlayTipForm(lockClosthes);
      return false;
    }
    return false;
  }
  GetLockClothesListOnWearing() {
    const lockClosthes = [];
    if (this.m_data.ModelShowData) {
      const suitID = this.m_data.ModelShowData.m_suitID;
      const suitPartIDsForLoad = this.m_data.ModelShowData.GetPartIDsForLoad();
      if (suitID !== 0) {
        if (!this.m_sacredAnimalSysytem?.IsOwnLingBaoBySuitID(suitID)) {
          const suitClothes = this.m_data.GetClothesAndCreateCache(suitID, true);
          if (suitClothes) {
            lockClosthes.push(suitClothes);
          }
        }
      }
      for (let i = 0; i < suitPartIDsForLoad.Length; i++) {
        if (suitPartIDsForLoad.get_Item(i) !== 0) {
          if (this.m_sacredAnimalSysytem?.GetSuitIDByPartID(suitPartIDsForLoad.get_Item(i)) === 0) {
            if (!this.m_sacredAnimalSysytem?.IsOwnLingBaoByUnitID(suitPartIDsForLoad.get_Item(i))) {
              lockClosthes.push(this.m_data.GetClothesAndCreateCache(suitPartIDsForLoad.get_Item(i), false));
            }
          }
        }
      }
    }
    return lockClosthes;
  }
  OnSaveClick(_uiEvent) {
    this.save();
  }
  OnReturnClick(_uiEvent) {
    if (!this.m_data.OriginalModelShowData?.IsSameSetData(this.m_data.ModelShowData)) {
      if (this.GetLockClothesListOnWearing().length === 0) {
        N.CMessageBoxHelper.GetInstance().OpenMessageBoxWithCancel(N.CTextManager.GetInstance().GetText("LingBao_Wardrobe_Leave_With_Modify"), 114169916, 646995851);
        return;
      }
      this.m_view.CloseModelView();
      this.Stop();
      return;
    }
    this.m_view.CloseModelView();
    this.Stop();
  }
  OnGetSaveResult(res) {
    bqlog.SGameLog.info(`[LingBao] OnGetSaveResult: res: ${res}`);
    if (res === 0) {
      bqlog.SGameLog.info("[LingBao] OnGetSaveResult: save success");
      this.m_data.OriginalModelShowData = this.m_data.ModelShowData.GetClone();
      const showData = this.m_data.OriginalModelShowData;
      const curClothesUsingList = [];
      let curClothesUsing = this.m_data.GetClothesAndCreateCache(showData.m_suitID, true);
      if (curClothesUsing) {
        curClothesUsingList.push(curClothesUsing);
      }
      const suitPartIDs = showData.GetPartIDsForLoad();
      for (let i = 0; i < suitPartIDs.Length; i++) {
        curClothesUsing = this.m_data.GetClothesAndCreateCache(suitPartIDs.get_Item(i), false);
        if (curClothesUsing) {
          curClothesUsingList.push(curClothesUsing);
        }
      }
      this.m_data.CurUsingClothes = curClothesUsingList;
    }
    this.m_data.IsExistDiff = this.m_lingBaoSys.IsWearDiff(this.m_data.ModelShowData.GetPartIDsForLoad(), this.m_data.OriginalModelShowData.GetPartIDsForLoad());
    this.m_view.RefreshUI();
  }
  OnClothesTipsClick(_uiEvent) {
    const clothes = this.m_data.curSelectedClothes;
    if (clothes) {
      appInstance.DispatchUIEvent(-311503186, clothes);
    }
  }
  ChangeLingbaoShapeReq(targetShape) {
    bqlog.SGameLog.info(`[LingBao] ChangeLingbaoShapeReq targetShape:${targetShape}`);
    const reqMsg = N.NetworkModule.CreateDefaultCSPKG(22555);
    reqMsg.stPkgData.stLingBaoChangeShapeReq.dwTargetShapeType = targetShape;
    N.NetworkModule.GetInstance().SendLobbyMsg(puerts.$ref(reqMsg));
  }
  OnLingbaoSaveAndChangeShape(_uiEvent) {
    this.save();
    let targetShape = 0;
    if (this.m_curShapeType === 1) {
      targetShape = 2;
    } else {
      if (this.m_curShapeType === 2) {
        targetShape = 1;
      }
    }
    this.ChangeLingbaoShapeReq(targetShape);
  }
  OnLingBaoChangeShapeWithoutSave(_uiEvent) {
    let targetShape = 0;
    if (this.m_curShapeType === 1) {
      targetShape = 2;
    } else {
      if (this.m_curShapeType === 2) {
        targetShape = 1;
      }
    }
    this.ChangeLingbaoShapeReq(targetShape);
  }
  OnLingBaoFormSwitchClick(_uiEvent) {
    bqlog.SGameLog.info("[LingBao] OnLingBaoFormSwitchClick");
    let targetShape = 0;
    if (this.m_curShapeType === 1) {
      targetShape = 2;
    } else {
      if (this.m_curShapeType === 2) {
        targetShape = 1;
      }
    }
    if (!this.m_data.OriginalModelShowData?.IsSameSetData(this.m_data.ModelShowData)) {
      if (this.GetLockClothesListOnWearing().length === 0) {
        N.CMessageBoxHelper.GetInstance().OpenMessageBoxWithCancel(N.CTextManager.GetInstance().GetText("LingBao_Wardrobe_Shape_Change_Exist_Modify"), 1450217749, 258229170);
        return;
      }
      this.ChangeLingbaoShapeReq(targetShape);
      return;
    }
    this.ChangeLingbaoShapeReq(targetShape);
  }
  OnLingBaoFormChangedSuccess(shapType) {
    bqlog.SGameLog.info(`[LingBao] OnLingBaoFormChangedSuccess shapType:${shapType}`);
    this.CloseDetailAndTipForms();
    this.m_curShapeType = shapType;
    this.m_data.m_curShapeType = shapType;
    this.m_data.Reset();
    this.InitData();
    this.m_view.SetData(this.m_data);
    N.TLogReportMgr.instance.ReportCustomEvent(4858, shapType);
  }
  OnTypeElementSelectChanged(_uiEvent) {
    bqlog.SGameLog.info("[LingBao] OnTypeElementSelectChanged");
    N.CSoundManager.GetInstance().PostEvent("Play_V103_Sanrio_Button");
    if (!this.m_lingBaoSys) {
      return;
    }
    const typeList = _uiEvent.m_srcMonoScript;
    const index = typeList.SelectedElementIndex;
    const selectedAssetType = this.m_data.AssetTypeData[index];
    if (selectedAssetType) {
      if (!selectedAssetType.unlock) {
        N.OLDSYS_CUIManager.GetInstance().OpenMessageBoxWithTitle(N.CTextManager.GetInstance().GetText(selectedAssetType.unlockPromptTextKey), N.CTextManager.GetInstance().GetText("Common_MsgBox_Title"));
        typeList.SelectElement(this.m_curSelectedTypeIndex, false);
        return;
      }
    }
    this.m_curSelectedTypeIndex = index;
    this.m_data.curSelectedClothes = undefined;
    if (index < 0 || (index >= this.m_data.AssetTypeData.length)) {
      return;
    }
    this.m_data.curSelectedAssetType = selectedAssetType;
    if (!this.m_data.curSelectedAssetType) {
      return;
    }
    N.CLingBaoUtility.BeginSample("OnTypeEelmentSelectChanged");
    const issSuit = this.m_data.curSelectedAssetType.isSuit;
    this.m_data.WardrobeData = this.GetClothesListData(this.m_curShapeType, this.m_data.curSelectedAssetType.type, issSuit);
    this.m_data.ColorPlanData = [];
    this.m_data.curSelectedClothes = undefined;
    N.CLingBaoUtility.EndSample("OnTypeEelmentSelectChanged");
    appInstance.BroadCastEvent(N.EventIDNew.LINGBAO_WARDROBE_ASSETTYPE_ONVALCHANGED);
  }
  OnSkinElementClick(_uiEvent) {
    if (!this.m_lingBaoSys) {
      return;
    }
    bqlog.SGameLog.info("[LingBao] OnSkinElementClick");
    const index = _uiEvent.m_srcWidgetBelongedListScript.GetSelectedIndex();
    const lastIndex = _uiEvent.m_srcWidgetBelongedListScript.GetLastSelectedIndex();
    if (index < 0 || (index >= this.m_data.WardrobeData.length)) {
      return;
    }
    let shouldWearID = 0;
    const selectedClothes = this.m_data.WardrobeData[index];
    this.m_data.curSelectedClothes = selectedClothes;
    shouldWearID = this.m_data.curSelectedClothes.id;
    if (this.m_data.curSelectedClothes) {
      this.m_data.ColorPlanData = this.m_data.curSelectedClothes.GetColorPlanList();
      if (this.m_data.ColorPlanData.length > 0) {
        if (!this.m_data.curSelectedClothes.unlock) {
          this.m_data.curSelectedClothes = this.m_data.GetClothesAndCreateCache(this.m_data.ColorPlanData[0].suitOrPartId, this.m_data.ColorPlanData[0].isSuit);
          shouldWearID = this.m_data.curSelectedClothes.id;
        }
        if (index !== lastIndex) {
          if (selectedClothes.id !== this.m_data.curSelectedClothes.id) {
            const noteData = this.m_data.GetNewGetNode(this.m_curShapeType, enCLingBaoNewlyAcquiredAssetNodeTag.colorPlan, this.m_data.ColorPlanData[0].suitOrPartId, this.m_data.ColorPlanData[0].isSuit);
            if (noteData) {
              this.OnNoteDataChanged(noteData.formType, noteData.id);
            }
          }
        }
      }
    }
    bqlog.SGameLog.info(`[LingBao] [lingbaowardrobe] click skinElement id = ${shouldWearID}`);
    appInstance.BroadCastEvent3(N.EventIDNew.LINGBAO_WARDROBE_CLOTHES_ONVALCHANGED, CSharp.System.Int32, index, CSharp.System.Int32, shouldWearID, CSharp.System.Int32, lastIndex);
  }
  OnColorElementClick(_uiEvent) {
    if (!this.m_lingBaoSys) {
      return;
    }
    bqlog.SGameLog.info("[LingBao] OnColorElementClick");
    const index = _uiEvent.m_srcWidgetBelongedListScript.GetSelectedIndex();
    const lastIndex = _uiEvent.m_srcWidgetBelongedListScript.GetLastSelectedIndex();
    if (index < 0 || (index >= this.m_data.ColorPlanData.length)) {
      return;
    }
    const colorPlan = this.m_data.ColorPlanData[index];
    this.m_data.curSelectedClothes = this.m_data.GetClothesAndCreateCache(colorPlan.suitOrPartId, colorPlan.isSuit);
    bqlog.SGameLog.info("[LingBao] [lingbaowardrobe] click colorElement id = {0}", colorPlan.suitOrPartId);
    appInstance.BroadCastEvent2(N.EventIDNew.LINGBAO_WARDROBE_COLORPLAN_ONVALCHANGED, CSharp.System.Int32, index, CSharp.System.Int32, lastIndex);
  }
  GetClothesListData(shapType, type, isSuit, needsort) {
    const dataList = [];
    if (!this.m_lingBaoSys) {
      return [];
    }
    N.CLingBaoUtility.BeginSample("GetClothesListData");
    if (isSuit) {
      for (const dataCfg of this.m_lingBaoSys.suitList) {
        if (!(dataCfg.FormType === shapType || (dataCfg.FormType === 0))) {
          continue;
        }
        if (!(dataCfg.IsShow === 1)) {
          continue;
        }
        if (!(dataCfg.ParentID === 0)) {
          continue;
        }
        let clothes = this.m_data.GetClothes(dataCfg.ID, isSuit);
        if (clothes?.isOnSale) {
          dataList.push(clothes);
        } else {
          clothes = new CLingBaoClothes(dataCfg);
          this.m_data.SetClothes(clothes);
          if (clothes.isOnSale) {
            dataList.push(clothes);
          }
        }
        clothes.type = type;
      }
    } else {
      if (type === 13) {
        this.ProcessFacePartClothes(dataList);
      } else {
        for (const dataCfg of this.m_lingBaoSys.suitPartInfoList) {
          if (!(dataCfg.Type === type)) {
            continue;
          }
          if (!(dataCfg.FormType === shapType || (dataCfg.FormType === 0))) {
            continue;
          }
          if (!(dataCfg.IsDisplay === 1)) {
            continue;
          }
          if (!(dataCfg.ParentID === 0)) {
            continue;
          }
          clothes = this.m_data.GetClothes(dataCfg.ID, isSuit);
          if (clothes?.isOnSale) {
            dataList.push(clothes);
          } else {
            clothes = new CLingBaoClothes(dataCfg);
            this.m_data.SetClothes(clothes);
            if (!(clothes.isOnSale)) {
              continue;
            }
            dataList.push(clothes);
          }
        }
      }
    }
    N.CLingBaoUtility.EndSample("GetClothesListData");
    N.CLingBaoUtility.BeginSample("GetClothesListData1");
    dataList.forEach(function (clothes) {
      clothes.unlock = this.GetClothesUnlockStatus(clothes);
    });
    N.CLingBaoUtility.EndSample("GetClothesListData1");
    if (!needsort) {
      return dataList;
    }
    dataList.sort(function (a, b) {
      const a_existUnlockPlan = this.IsExistUnLockColorPlan(a);
      const b_existUnlockPlan = this.IsExistUnLockColorPlan(b);
      if (!a.unlock) {
        if (b.unlock) {
          if (a_existUnlockPlan) {
            return 0;
          }
          return 1;
        }
      }
      if (a.unlock) {
        if (!b.unlock) {
          if (b_existUnlockPlan) {
            return 0;
          }
          return -1;
        }
      }
      if (!a.unlock) {
        if (!b.unlock) {
          if (!a_existUnlockPlan) {
            if (b_existUnlockPlan) {
              return 1;
            }
          }
          if (a_existUnlockPlan) {
            if (!b_existUnlockPlan) {
              return -1;
            }
          }
        }
      }
      return 0;
    });
    return dataList;
  }
  GetClothesUnlockStatus(clothes) {
    if (!clothes) {
      return false;
    }
    if (clothes.type === 13) {
      const facePartClothes = N.TdrData.ResLingBaoFacePartDatabin.get(clothes.resLingBaoFaceID);
      if (facePartClothes !== undefined) {
        const part1 = N.TdrData.ResSacredAnimalPartInfoDatabin.get(facePartClothes.FacePartID);
        const part2 = N.TdrData.ResSacredAnimalPartInfoDatabin.get(facePartClothes.EmotionPartID);
        if (part1 !== undefined) {
          if (part2 !== undefined) {
            return (this.m_sacredAnimalSysytem?.IsOwnLingBaoByUnitID(part1.ID) ?? (false)) && (this.m_sacredAnimalSysytem?.IsOwnLingBaoByUnitID(part2.ID) ?? (false));
          }
        }
      }
    }
    if (clothes.isSuit) {
      return this.m_sacredAnimalSysytem?.IsOwnLingBaoBySuitID(clothes.id) ?? (false);
    }
    return this.m_sacredAnimalSysytem?.IsOwnLingBaoByUnitID(clothes.id) ?? (false);
  }
  ProcessFacePartClothes(dataList) {
    const keys = N.TdrData.ResLingBaoFacePartDatabin.keys();
    for (const key of keys) {
      bqlog.SGameLog.info(`[LingBao] ProcessFacePartClothes key = ${key}`);
      const facePartCfg = N.TdrData.ResLingBaoFacePartDatabin.get(key);
      if (!(facePartCfg !== undefined)) {
        continue;
      }
      const part1 = N.TdrData.ResSacredAnimalPartInfoDatabin.get(facePartCfg.FacePartID);
      const part2 = N.TdrData.ResSacredAnimalPartInfoDatabin.get(facePartCfg.EmotionPartID);
      if (!(part1 !== undefined)) {
        continue;
      }
      if (!(part2 !== undefined)) {
        continue;
      }
      if (!(part1.ParentID === 0)) {
        continue;
      }
      if (!(part2.ParentID === 0)) {
        continue;
      }
      if (!(part1.IsDisplay === 1)) {
        continue;
      }
      if (!(part2.IsDisplay === 1)) {
        continue;
      }
      if (!(N.CLingBaoUtility.IsCanShowLingBaoCloth(part1.ID, false))) {
        continue;
      }
      if (!(N.CLingBaoUtility.IsCanShowLingBaoCloth(part2.ID, false))) {
        continue;
      }
      const sacredAnimalPart = N.TdrData.ResSacredAnimalPartInfoDatabin.get(facePartCfg.FacePartID);
      if (!(sacredAnimalPart !== undefined)) {
        continue;
      }
      const clothes = new CLingBaoClothes(sacredAnimalPart);
      clothes.resLingBaoFaceID = facePartCfg.ID;
      clothes.type = 13;
      bqlog.SGameLog.info(`[LingBao] ProcessFacePartClothes reslingbaoFaceID = ${facePartCfg.ID}`);
      dataList.push(clothes);
    }
  }
  IsAssetTypeUnlocked(shapType, typeId) {
    if (!N.CLingBaoUtility.b_OpenLingBaoTypeUnlockLogic) {
      return true;
    }
    if (!this.m_lingBaoSys) {
      return false;
    }
    const assetType = N.TdrData.ResSacredAnimalAssetTypeDatabin.get(typeId);
    if (!assetType) {
      return false;
    }
    bqlog.SGameLog.info(`[LingBao] IsAssetTypeUnlocked: id: ${typeId}, length: ${assetType.ConditionList.length}`);
    if (assetType) {
      if (assetType.ConditionList.length === 0) {
        return true;
      }
    }
    let result = false;
    for (const condition of assetType.ConditionList) {
      switch (condition.ConditionType) {
        case 0:
          const unlockedNumber = this.m_typeUnlockNumberMap.get(typeId);
          if (unlockedNumber) {
            if (unlockedNumber > condition.Param1) {
              result = true;
            }
          }
          bqlog.SGameLog.info(`[LingBao] IsAssetTypeUnlocked[0]: unlockedNumber: ${unlockedNumber}`);
          break;
        case 1:
          if (this.m_allTypeUnlockNumber > condition.Param1) {
            result = true;
          }
          bqlog.SGameLog.info(`[LingBao] IsAssetTypeUnlocked[1]: unlockedNumber: ${this.m_allTypeUnlockNumber}`);
          break;
        default:
          bqlog.SGameLog.error(`[LingBao] IsAssetTypeUnlocked: 未知的解锁条件类型: ${condition.ConditionType}`);
      }
      if (result) {
        break;
      }
    }
    return result;
  }
  IsExistUnLockColorPlan(clothes) {
    if (!clothes || (!this.m_sacredAnimalSysytem)) {
      return false;
    }
    let flag = false;
    const colorPlanIds = clothes.GetColorPlanIDList();
    for (const colorPlanId of colorPlanIds) {
      if (clothes.isSuit) {
        if (!(this.m_sacredAnimalSysytem.IsOwnLingBaoBySuitID(colorPlanId))) {
          continue;
        }
        flag = true;
        break;
      }
      if (!(this.m_sacredAnimalSysytem.IsOwnLingBaoByUnitID(colorPlanId))) {
        continue;
      }
      flag = true;
      break;
    }
    return flag;
  }
  OnTypeEelmentEnable(_uiEvent) {
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.RefreshUI.OnTypeEelmentEnable1");
    const elemTrans = _uiEvent.m_srcWidget;
    const index = _uiEvent.m_srcWidgetIndexInBelongedList;
    const assetTypeData = this.m_data.AssetTypeData[index];
    const nodeData = this.m_data.GetNewGetNode(this.m_curShapeType, enCLingBaoNewlyAcquiredAssetNodeTag.assetType, assetTypeData.type, false);
    if (nodeData) {
      if (!assetTypeData.unlock) {
        nodeData.allowRedDotDisplay = false;
        const clothesList = this.GetClothesListData(this.m_curShapeType, assetTypeData.type, assetTypeData.isSuit, false);
        for (const clothes of clothesList) {
          const childNode = this.m_data.GetNewGetNode(this.m_curShapeType, enCLingBaoNewlyAcquiredAssetNodeTag.Clothes, clothes.id, clothes.isSuit);
          if (childNode) {
            childNode.count = 0;
            this.m_lingBaoSys?.RemoveNewlyRequiredAndSave(childNode.isSuit, childNode.tagID);
          }
          const colorPlanIds = clothes.GetColorPlanIDList();
          for (const colorPlanId of colorPlanIds) {
            const colorPlanNode = this.m_data.GetNewGetNode(this.m_curShapeType, enCLingBaoNewlyAcquiredAssetNodeTag.colorPlan, colorPlanId, clothes.isSuit);
            if (!(colorPlanNode)) {
              continue;
            }
            colorPlanNode.count = 0;
            this.m_lingBaoSys?.RemoveNewlyRequiredAndSave(colorPlanNode.isSuit, colorPlanNode.tagID);
          }
        }
      }
    }
    this.StopPartLogic(_uiEvent.m_srcWidget.transform);
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.RefreshUI.OnTypeEelmentEnable1");
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.RefreshUI.OnTypeEelmentEnable");
    this.StartPartLogic(CLingbaoNoteDotPartLogic, elemTrans?.transform, nodeData, false);
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.RefreshUI.OnTypeEelmentEnable");
  }
  OnSkinElementEnable(_uiEvent) {
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.RefreshUI.OnSkinElementEnable1");
    const elemTrans = _uiEvent.m_srcWidget;
    const index = _uiEvent.m_srcWidgetIndexInBelongedList;
    const Clothes = this.m_data.WardrobeData[index];
    const nodeData = this.m_data.GetNewGetNode(this.m_curShapeType, enCLingBaoNewlyAcquiredAssetNodeTag.Clothes, Clothes.id, Clothes.isSuit);
    this.StopPartLogic(_uiEvent.m_srcWidget.transform);
    this.StartPartLogic(CLingbaoNoteDotPartLogic, elemTrans?.transform, nodeData, false);
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.RefreshUI.OnSkinElementEnable1");
  }
  OnColorElementEnable(_uiEvent) {
    const elemTrans = _uiEvent.m_srcWidget;
    const index = _uiEvent.m_srcWidgetIndexInBelongedList;
    const colorPlan = this.m_data.ColorPlanData[index];
    const nodeData = this.m_data.GetNewGetNode(this.m_curShapeType, enCLingBaoNewlyAcquiredAssetNodeTag.colorPlan, colorPlan.suitOrPartId, colorPlan.isSuit);
    this.StopPartLogic(_uiEvent.m_srcWidget.transform);
    this.StartPartLogic(CLingbaoNoteDotPartLogic, elemTrans?.transform, nodeData, false);
  }
  OpenDisPlayTipForm(clothes) {
    if (clothes.length <= 0) {
      return;
    }
    const param = new N.stUIEventParams();
    param.tagStr = N.CTextManager.GetInstance().GetText("Lingbao_Wardrobe_Save_Tips_Title");
    param.tagStr2 = N.CTextManager.GetInstance().GetText("Lingbao_Wardrobe_Save_Tips_Content");
    param.ObjParam = clothes;
    N.CUIEventManager.GetInstance().DispatchUIEvent(1939071177, param);
  }
  OnNoteDataChanged(formType, nodeId) {
    const nodeData = this.m_data.GetNewNodeByID(formType, nodeId);
    if (!nodeData) {
      return;
    }
    if (this.m_data.GetChildNodeCount(nodeData) === 0) {
      nodeData.count = 0;
      if (nodeData.tag === enCLingBaoNewlyAcquiredAssetNodeTag.Clothes || (nodeData.tag === enCLingBaoNewlyAcquiredAssetNodeTag.colorPlan)) {
        this.m_lingBaoSys?.RemoveNewlyRequiredAndSave(nodeData.isSuit, nodeData.tagID);
      }
    }
    this.m_data.UpdateNewGetNode(nodeData);
    appInstance.BroadCastEvent(N.EventIDNew.LINGBAO_WARDROBE_NOTEDATA_UPDATE);
  }
  ClickToReportOnSave(showData) {
    const suitPart = [];
    const suitPartIDs = showData.GetPartIDsForLoad();
    for (let i = 0; i < suitPartIDs.Length; i++) {
      suitPart.push(suitPartIDs.get_Item(i));
    }
    const suitData = showData.SuitID;
    const suitPartData = JSON.stringify(suitPart);
    N.TLogReportMgr.instance.ReportCustomEvent(4855, suitData, 0, 0, suitPartData);
  }
  CloseDetailAndTipForms() {
    N.CUIManager.GetInstance().CloseForm(CLingBaoWardrobeDetailInfoFormLogic.GetFormPath());
    N.CUIManager.GetInstance().CloseForm(ClingBaoWardrobeDisplayTipFormLogic.GetFormPath());
  }
}
export { CLingBaoWardrobeFormLogic as default };

