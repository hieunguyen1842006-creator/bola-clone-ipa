/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { appInstance } from "../../../../../MainApp.mjs";
import { bqlog } from "../../../../../Plugins/BqLog.mjs";
import CRandomTalentAlbumPartLogic from "../Logic/CRandomTalentAlbumPartLogic.mjs";
import { Utils } from "../../../../Util/Util.mjs";
import RandomTalentSystem from "../../System/RandomTalentSystem.mjs";

var enRandomTalentAlbumSeletcorType;
var enCRandomTalentAlbumSelector_ListElement;
var enCRandomTalentAlbum_ListElement;
var enUIComponentWidgets_TypeListElement;
(function (enRandomTalentAlbumSeletcorType) {
  enRandomTalentAlbumSeletcorType.All = 0;
  enRandomTalentAlbumSeletcorType[0] = "All";
  enRandomTalentAlbumSeletcorType.LV1 = 1;
  enRandomTalentAlbumSeletcorType[1] = "LV1";
  enRandomTalentAlbumSeletcorType.LV2 = 2;
  enRandomTalentAlbumSeletcorType[2] = "LV2";
  enRandomTalentAlbumSeletcorType.LV3 = 3;
  enRandomTalentAlbumSeletcorType[3] = "LV3";
})(enRandomTalentAlbumSeletcorType || (enRandomTalentAlbumSeletcorType = {}));
(function (enCRandomTalentAlbumSelector_ListElement) {
  enCRandomTalentAlbumSelector_ListElement.EN_QualityText_0 = 0;
  enCRandomTalentAlbumSelector_ListElement[0] = "EN_QualityText_0";
  enCRandomTalentAlbumSelector_ListElement.EN_QualityText_Selected_1 = 1;
  enCRandomTalentAlbumSelector_ListElement[1] = "EN_QualityText_Selected_1";
})(enCRandomTalentAlbumSelector_ListElement || (enCRandomTalentAlbumSelector_ListElement = {}));
(function (enCRandomTalentAlbum_ListElement) {
  enCRandomTalentAlbum_ListElement.EN_Icon_0 = 0;
  enCRandomTalentAlbum_ListElement[0] = "EN_Icon_0";
  enCRandomTalentAlbum_ListElement.EN_Name_1 = 1;
  enCRandomTalentAlbum_ListElement[1] = "EN_Name_1";
  enCRandomTalentAlbum_ListElement.EN_Quality_2 = 2;
  enCRandomTalentAlbum_ListElement[2] = "EN_Quality_2";
  enCRandomTalentAlbum_ListElement.EN_Lock_3 = 3;
  enCRandomTalentAlbum_ListElement[3] = "EN_Lock_3";
  enCRandomTalentAlbum_ListElement.EN_NewLock_4 = 4;
  enCRandomTalentAlbum_ListElement[4] = "EN_NewLock_4";
})(enCRandomTalentAlbum_ListElement || (enCRandomTalentAlbum_ListElement = {}));
(function (enUIComponentWidgets_TypeListElement) {
  enUIComponentWidgets_TypeListElement.EN_Image_0 = 0;
  enUIComponentWidgets_TypeListElement[0] = "EN_Image_0";
  enUIComponentWidgets_TypeListElement.EN_Text_1 = 1;
  enUIComponentWidgets_TypeListElement[1] = "EN_Text_1";
  enUIComponentWidgets_TypeListElement.EN_SelectImage_2 = 2;
  enUIComponentWidgets_TypeListElement[2] = "EN_SelectImage_2";
  enUIComponentWidgets_TypeListElement.EN_SelectText_3 = 3;
  enUIComponentWidgets_TypeListElement[3] = "EN_SelectText_3";
})(enUIComponentWidgets_TypeListElement || (enUIComponentWidgets_TypeListElement = {}));
class CRandomTalentAlbumSelectorData {
  constructor(id, name, selectorType) {
    this.id = 0;
    this.name = "";
    this.selectorType = enRandomTalentAlbumSeletcorType.All;
    this.id = id;
    this.name = name;
    this.selectorType = selectorType;
  }
}
class CRandomTalentAlbumData {
  constructor(id, name, quality, iconPath, desc, detailDesc, mainFaction, factionName, moneyCount, shopId, isUnlock, factionIconPath, speccialFramePath) {
    this.id = 0;
    this.name = "";
    this.quality = 0;
    this.iconPath = "";
    this.desc = "";
    this.detailDesc = "";
    this.mainFaction = 0;
    this.factionName = "";
    this.moneyCount = 0;
    this.shopId = 0;
    this.isUnlock = false;
    this.factionIconPath = "";
    this.speccialFramePath = "";
    this.id = id;
    this.name = name;
    this.quality = quality;
    this.iconPath = iconPath;
    this.desc = desc;
    this.detailDesc = detailDesc;
    this.mainFaction = mainFaction;
    this.factionName = factionName;
    this.moneyCount = moneyCount;
    this.shopId = shopId;
    this.isUnlock = isUnlock;
    this.factionIconPath = factionIconPath;
    this.speccialFramePath = speccialFramePath;
  }
}
class LeftTypeData {
  constructor(name, redDot, type, iconPath) {
    this.name = "";
    this.redDot = false;
    this.type = 0;
    this.iconPath = "";
    this.name = name;
    this.redDot = redDot;
    this.type = type;
    this.iconPath = iconPath;
  }
}
class CRandomTalentAlbumPartViewData {
  constructor() {
    this.talentDatas = [];
    this.curSelectedTalentIndex = 0;
    this.m_TalentDataMap = new Map();
    this.selectorDatas = [];
    this.curSelectorData = undefined;
    this.leftTypeDatas = [];
    this.curLeftTypData = undefined;
  }
  TryGetTalentDataByID(id) {
    return this.m_TalentDataMap.get(id);
  }
  TryGetTalentDataBySpecId(specId) {
    for (const [, data] of this.m_TalentDataMap) {
      if (!(data.shopId === specId)) {
        continue;
      }
      return data;
    }
  }
  AddTalentData(data) {
    this.m_TalentDataMap.set(data.id, data);
  }
  ClearTalentDataCache() {
    this.m_TalentDataMap.clear();
  }
  ForEachTalentData(callback) {
    for (const [, data] of this.m_TalentDataMap) {
      callback(data);
    }
  }
}
class CRandomTalentAlbumPartView extends CBusinessViewController {
  constructor() {
    this.gridList = N.UI_BINDING;
    this.inspector = N.UI_BINDING;
    this.selector = N.UI_BINDING;
    this.qualityDesc = N.UI_BINDING;
    this.selectorList = N.UI_BINDING;
    this.checkCardIcon = N.UI_BINDING;
    this.checkCardTalentName = N.UI_BINDING;
    this.checkCardDesc = N.UI_BINDING;
    this.title = N.UI_BINDING;
    this.cardNameBg1 = N.UI_BINDING;
    this.cardNameBg2 = N.UI_BINDING;
    this.cardNameBg3 = N.UI_BINDING;
    this.background = N.UI_BINDING;
    this.simpleTypeImage = N.UI_BINDING;
    this.simpleTypeName = N.UI_BINDING;
    this.leftList = N.UI_BINDING;
    this.seasonCoin1 = N.UI_BINDING;
    this.seasonCoin1Icon = N.UI_BINDING;
    this.seasonCoin1Num = N.UI_BINDING;
    this.talentCheckCard = N.UI_BINDING;
    this.detailInfoCard = N.UI_BINDING;
    this.buyButton = N.UI_BINDING;
    this.detailCardIcon = N.UI_BINDING;
    this.typeImage = N.UI_BINDING;
    this.typeName = N.UI_BINDING;
    this.talentName = N.UI_BINDING;
    this.desc = N.UI_BINDING;
    this.moneyCount = N.UI_BINDING;
    this.unLockEffecttNode = N.UI_BINDING;
    this.ShowDetail = false;
  }
  DoBusinessOpen() {
    bqlog.SGameLog.info("[CRandomTalentAlbumPart] DoBusinessOpen");
    appInstance.AddUIEventListener(-1681962170, this.OnSelectorClick, this);
    appInstance.AddUIEventListener(613931009, this.OnSelectorListElementEnable, this);
    appInstance.AddUIEventListener(1019851646, this.OnTypeListElementEnable, this);
    appInstance.AddUIEventListener(-1253080242, this.OnAlbumListElementEnable, this);
    appInstance.AddUIEventListener(1220399839, this.OnRandomTalentAlbumOnTipsClick, this);
    appInstance.AddUIEventListener(1120117004, this.OnDescSwitchClick, this);
    this.InitSeasonCoin1();
  }
  DoBusinessClose() {
    bqlog.SGameLog.info("[CRandomTalentAlbumPart] DoBusinessClose");
    appInstance.RemoveUIEventListener(-1681962170, this.OnSelectorClick, this);
    appInstance.RemoveUIEventListener(613931009, this.OnSelectorListElementEnable, this);
    appInstance.RemoveUIEventListener(1019851646, this.OnTypeListElementEnable, this);
    appInstance.RemoveUIEventListener(-1253080242, this.OnAlbumListElementEnable, this);
    appInstance.RemoveUIEventListener(1220399839, this.OnRandomTalentAlbumOnTipsClick, this);
    appInstance.RemoveUIEventListener(1120117004, this.OnDescSwitchClick, this);
  }
  DoBusinessInit() {
    bqlog.SGameLog.info("[CRandomTalentAlbumPart] DoBusinessInit");
  }
  DoBusinessUninit() {
    bqlog.SGameLog.info("[CRandomTalentAlbumPart] DoBusinessUninit");
  }
  RefreshUI() {
    N.CUICommonSystem.SetObjActive(this.selectorList?.gameObject, false);
    N.CUICommonSystem.SetTextContent(this.qualityDesc.gameObject, (this.m_data.curSelectorData ? this.m_data.curSelectorData.name : ""));
    N.CUICommonSystem.SetTextContent(this.title.gameObject, N.CTextManager.instance.GetText("RandomTalent_Album_Title"));
    this.selectorList.SetElementAmount(this.m_data.selectorDatas.length);
    for (let i = 0; i < this.m_data.selectorDatas.length; i++) {
      if (this.m_data.curSelectorData) {
        if (this.m_data.curSelectorData.id === this.m_data.selectorDatas[i].id) {
          this.selectorList.SelectElement(i);
          break;
        }
      }
    }
    this.leftList.SetElementAmount(this.m_data.leftTypeDatas.length);
    for (i = 0; i < this.m_data.leftTypeDatas.length; i++) {
      if (this.m_data.curLeftTypData) {
        if (this.m_data.curLeftTypData.type === this.m_data.leftTypeDatas[i].type) {
          this.leftList.SelectElement(i);
          break;
        }
      }
    }
    this.gridList.SetElementAmount(this.m_data.talentDatas.length);
    this.gridList.SelectElement(this.m_data.curSelectedTalentIndex);
    this.RefreshInspector();
  }
  OnSelectorClick(_uiEvent) {
    N.CUICommonSystem.SetObjActive(this.selectorList?.gameObject, !this.selectorList?.IsActive());
  }
  HideSelectorList() {
    N.CUICommonSystem.SetObjActive(this.selectorList?.gameObject, false);
  }
  RefreshSelector() {
    N.CUICommonSystem.SetTextContent(this.qualityDesc.gameObject, (this.m_data.curSelectorData ? this.m_data.curSelectorData.name : ""));
    this.selectorList.SetElementAmount(this.m_data.selectorDatas.length);
    for (let i = 0; i < this.m_data.selectorDatas.length; i++) {
      if (this.m_data.curSelectorData) {
        if (this.m_data.curSelectorData.id === this.m_data.selectorDatas[i].id) {
          this.selectorList.SelectElement(i);
          return;
        }
      }
    }
  }
  RefreshTypeList() {
    this.leftList.SetElementAmount(this.m_data.leftTypeDatas.length);
    for (let i = 0; i < this.m_data.leftTypeDatas.length; i++) {
      if (this.m_data.curLeftTypData) {
        if (this.m_data.curLeftTypData.type === this.m_data.leftTypeDatas[i].type) {
          this.leftList.SelectElement(i);
          return;
        }
      }
    }
  }
  UpdateLeftListNormalNodeVisible(selectedIndex) {
    if (!this.leftList) {
      return;
    }
    for (let i = 0; i < this.leftList.GetElementAmount(); i++) {
      const listElement = this.leftList.GetElemenet(i);
      if (!listElement) {
        continue;
      }
      const normalText = listElement.GetWidget(1);
      const visible = i !== selectedIndex;
      N.CUICommonSystem.SetObjActive(normalText, visible);
    }
  }
  RefreshList() {
    this.gridList.SetElementAmount(this.m_data.talentDatas.length);
    this.gridList.SelectElement(this.m_data.curSelectedTalentIndex);
  }
  RefreshSelectedListItem() {
    if (this.m_data.curSelectedTalentIndex < 0 || (this.m_data.curSelectedTalentIndex >= this.m_data.talentDatas.length)) {
      return;
    }
    const talentData = this.m_data.talentDatas[this.m_data.curSelectedTalentIndex];
    if (!talentData) {
      return;
    }
    const listElement = this.gridList.GetElemenet(this.m_data.curSelectedTalentIndex);
    if (!listElement) {
      return;
    }
    this.RefreshListItem(listElement, talentData);
  }
  OnSelectorListElementEnable(_uiEvent) {
    const cuiListEleScr = _uiEvent.m_srcWidgetScript;
    if (!cuiListEleScr) {
      return;
    }
    const index = _uiEvent.m_srcWidgetIndexInBelongedList;
    if (index < 0 || (index >= this.m_data.selectorDatas.length)) {
      bqlog.SGameLog.info(`[CRandomTalentAlbumPart] OnSelectorListElementEnable index = ${index} out of range [0,${this.m_data.selectorDatas.length})`);
      return;
    }
    const textGameobj = cuiListEleScr.GetWidget(enCRandomTalentAlbumSelector_ListElement.EN_QualityText_0);
    const textGameobjSeletedObj = cuiListEleScr.GetWidget(enCRandomTalentAlbumSelector_ListElement.EN_QualityText_Selected_1);
    N.CUICommonSystem.SetTextContent(textGameobj, this.m_data.selectorDatas[index].name);
    N.CUICommonSystem.SetTextContent(textGameobjSeletedObj, this.m_data.selectorDatas[index].name);
  }
  OnAlbumListElementEnable(_uiEvent) {
    const cuiListEleScr = _uiEvent.m_srcWidgetScript;
    if (!cuiListEleScr) {
      return;
    }
    const index = _uiEvent.m_srcWidgetIndexInBelongedList;
    if (index < 0 || (index >= this.m_data.talentDatas.length)) {
      bqlog.SGameLog.info(`[CRandomTalentAlbumPart] OnAlbumListElementEnable index = ${index} out of range [0,${this.m_data.talentDatas.length})`);
      return;
    }
    const talentData = this.m_data.talentDatas[index];
    if (!talentData) {
      bqlog.SGameLog.info("[CRandomTalentAlbumPart] OnAlbumListElementEnable talent data is not exist)");
      return;
    }
    this.RefreshListItem(cuiListEleScr, talentData);
  }
  RefreshListItem(item, data) {
    const qualityGameObj = item.GetWidget(enCRandomTalentAlbum_ListElement.EN_Quality_2);
    const skin = data.quality - 1;
    const qualityGameObjSkinCom = qualityGameObj.GetComponent(puerts.$typeof(N.SkinComponent));
    qualityGameObjSkinCom.SetSkin(skin);
    const iconGameObj = item.GetWidget(enCRandomTalentAlbum_ListElement.EN_Icon_0);
    N.CUICommonSystem.SetObjImage(iconGameObj, data.iconPath, item.m_belongedFormScript);
    const nameGameObj = item.GetWidget(enCRandomTalentAlbum_ListElement.EN_Name_1);
    N.CUICommonSystem.SetTextContent(nameGameObj, N.CTextManager.GetInstance().GetText(data.name));
    bqlog.SGameLog.info("[CRandomTalentAlbumPart] data.name{})", data.name);
    const lockGameObj = item.GetWidget(enCRandomTalentAlbum_ListElement.EN_Lock_3);
    N.CUICommonSystem.SetObjActive(lockGameObj, !data.isUnlock);
    const newlockGameObj = item.GetWidget(enCRandomTalentAlbum_ListElement.EN_NewLock_4);
    const talentSystem = RandomTalentSystem.GetSelf();
    if (talentSystem) {
      if (data.shopId > 0) {
        if (talentSystem.IsNewUnlock(data.shopId)) {
          N.CUIRedDotSystem.AddRedDot(item.gameObject, N.enRedDotPos.enTopRight);
          N.CUICommonSystem.SetObjActive(newlockGameObj, true);
          return;
        }
      }
    }
    N.CUIRedDotSystem.DelRedDot(item.gameObject);
    N.CUICommonSystem.SetObjActive(newlockGameObj, false);
  }
  OnTypeListElementEnable(_uiEvent) {
    const cuiListEleScr = _uiEvent.m_srcWidgetScript;
    if (!cuiListEleScr) {
      return;
    }
    const index = _uiEvent.m_srcWidgetIndexInBelongedList;
    if (index < 0 || (index >= this.m_data.leftTypeDatas.length)) {
      bqlog.SGameLog.info(`[CRandomTalentAlbumPart] OnTypeListElementEnable index = ${index} out of range [0,${this.m_data.leftTypeDatas.length})`);
      return;
    }
    const typeData = this.m_data.leftTypeDatas[index];
    if (!typeData) {
      bqlog.SGameLog.info("[CRandomTalentAlbumPart] OnTypeListElementEnable type data is not exist)");
      return;
    }
    const iconGameObj = _uiEvent.m_srcWidgetScript.GetWidget(enUIComponentWidgets_TypeListElement.EN_Image_0);
    const textGameObj = _uiEvent.m_srcWidgetScript.GetWidget(enUIComponentWidgets_TypeListElement.EN_Text_1);
    N.CUICommonSystem.SetTextContent(textGameObj, N.CTextManager.GetInstance().GetText(typeData.name));
    const iconSelectGameObj = _uiEvent.m_srcWidgetScript.GetWidget(enUIComponentWidgets_TypeListElement.EN_SelectImage_2);
    const textSelectGameObj = _uiEvent.m_srcWidgetScript.GetWidget(enUIComponentWidgets_TypeListElement.EN_SelectText_3);
    N.CUICommonSystem.SetTextContent(textSelectGameObj, N.CTextManager.GetInstance().GetText(typeData.name));
    if (typeData.iconPath !== "") {
      N.CUICommonSystem.SetObjActive(iconGameObj, true);
      N.CUICommonSystem.SetObjImage(iconGameObj, CRandomTalentAlbumPartLogic.s_TypetIconPathPrefix + typeData.iconPath, _uiEvent.m_srcFormScript);
      N.CUICommonSystem.SetObjActive(iconSelectGameObj, true);
      N.CUICommonSystem.SetObjImage(iconSelectGameObj, CRandomTalentAlbumPartLogic.s_TypetIconPathPrefix + typeData.iconPath, _uiEvent.m_srcFormScript);
    } else {
      N.CUICommonSystem.SetObjActive(iconGameObj, false);
      N.CUICommonSystem.SetObjActive(iconSelectGameObj, false);
    }
    if (typeData.redDot) {
      N.CUIRedDotSystem.AddRedDot(_uiEvent.m_srcWidgetScript.gameObject, N.enRedDotPos.enTopRight);
      return;
    }
    N.CUIRedDotSystem.DelRedDot(_uiEvent.m_srcWidgetScript.gameObject);
  }
  RefreshInspector() {
    if (this.m_data.curSelectedTalentIndex < 0 || (this.m_data.curSelectedTalentIndex >= this.m_data.talentDatas.length)) {
      N.CUICommonSystem.SetObjActive(this.inspector.gameObject, false);
      return;
    }
    const talentData = this.m_data.talentDatas[this.m_data.curSelectedTalentIndex];
    if (!talentData) {
      N.CUICommonSystem.SetObjActive(this.inspector.gameObject, false);
      return;
    }
    bqlog.SGameLog.info("[CRandomTalentAlbumPart] RefreshInspector curSelectedId = {}", talentData.id);
    N.CUICommonSystem.SetObjActive(this.talentCheckCard.gameObject, !this.ShowDetail);
    N.CUICommonSystem.SetObjActive(this.detailInfoCard.gameObject, this.ShowDetail);
    if (talentData.factionIconPath !== "") {
      N.CUICommonSystem.SetObjActive(this.simpleTypeImage.gameObject, true);
      N.CUICommonSystem.SetObjImage(this.simpleTypeImage.gameObject, CRandomTalentAlbumPartLogic.s_TypetIconPathPrefix + talentData.factionIconPath, this.m_puertProxyView.m_belongedFormScript);
    } else {
      N.CUICommonSystem.SetObjActive(this.simpleTypeImage.gameObject, false);
    }
    N.CUICommonSystem.SetTextContent(this.simpleTypeName.gameObject, talentData.factionName);
    N.CUICommonSystem.SetObjActive(this.inspector.gameObject, true);
    N.CUICommonSystem.SetObjImage(this.checkCardIcon.gameObject, talentData.iconPath, this.m_puertProxyView.m_belongedFormScript);
    N.CUICommonSystem.SetTextContent(this.checkCardTalentName.gameObject, N.CTextManager.instance.GetText(talentData.name));
    N.CUICommonSystem.SetTextContent(this.checkCardDesc.gameObject, N.CTextManager.instance.GetText(talentData.desc));
    N.CUICommonSystem.SetObjActive(this.cardNameBg1.gameObject, talentData.quality === enRandomTalentAlbumSeletcorType.LV1);
    N.CUICommonSystem.SetObjActive(this.cardNameBg2.gameObject, talentData.quality === enRandomTalentAlbumSeletcorType.LV2);
    N.CUICommonSystem.SetObjActive(this.cardNameBg3.gameObject, talentData.quality === enRandomTalentAlbumSeletcorType.LV3);
    const backgroundGameObjSkinCom = this.background.GetComponent(puerts.$typeof(N.SkinComponent));
    if (talentData.speccialFramePath === "") {
      backgroundGameObjSkinCom.SetSkin(talentData.quality - 1);
    } else {
      N.CUICommonSystem.SetObjImage(backgroundGameObjSkinCom.transform, talentData.speccialFramePath, this.m_puertProxyView.m_belongedFormScript);
    }
    N.CUICommonSystem.SetObjImage(this.detailCardIcon.gameObject, talentData.iconPath, this.m_puertProxyView.m_belongedFormScript);
    if (talentData.factionIconPath !== "") {
      N.CUICommonSystem.SetObjActive(this.typeImage.gameObject, true);
      N.CUICommonSystem.SetObjImage(this.typeImage.gameObject, CRandomTalentAlbumPartLogic.s_TypetIconPathPrefix + talentData.factionIconPath, this.m_puertProxyView.m_belongedFormScript);
    } else {
      N.CUICommonSystem.SetObjActive(this.typeImage.gameObject, false);
    }
    N.CUICommonSystem.SetTextContent(this.typeName.gameObject, N.CTextManager.instance.GetText(talentData.factionName));
    N.CUICommonSystem.SetTextContent(this.talentName.gameObject, N.CTextManager.instance.GetText(talentData.name));
    N.CUICommonSystem.SetTextContent(this.desc.gameObject, N.CTextManager.instance.GetText(talentData.detailDesc));
    if (!talentData.isUnlock) {
      N.CUICommonSystem.SetObjActive(this.buyButton.gameObject, true);
      N.CUICommonSystem.SetTextContent(this.moneyCount.gameObject, N.CTextManager.instance.IntegerToStringWithSplit(talentData.moneyCount));
    } else {
      N.CUICommonSystem.SetObjActive(this.buyButton.gameObject, false);
    }
    this.UpdateSeasonCoin1();
  }
  OnRandomTalentAlbumOnTipsClick(_uiEvent) {
    const matchingSys = N.CMatchingSystem.GetInstance();
    let isBossRush = false;
    if (matchingSys != null) {
      isBossRush = matchingSys.IsBossRush();
    }
    const tipsPre = (isBossRush ? "BossRushTalentTips" : "RandomTalentTips");
    bqlog.SGameLog.info(`[CRandomTalentAlbumPart] OnTipsClick isBossRush=${isBossRush}, tipsPre=${tipsPre}`);
    const title = N.CTextManager.instance.GetText(`${tipsPre}_Title`);
    const description = N.CTextManager.instance.GetText(`${tipsPre}_Description`);
    N.OLDSYS_CUIManager.instance.OpenInfoForm(title, description);
  }
  OnDescSwitchClick(_uiEvent) {
    this.ShowDetail = !this.ShowDetail;
    N.CUICommonSystem.SetObjActive(this.talentCheckCard.gameObject, !this.ShowDetail);
    N.CUICommonSystem.SetObjActive(this.detailInfoCard.gameObject, this.ShowDetail);
  }
  InitSeasonCoin1() {
    let uiEventScript = this.seasonCoin1.gameObject.GetComponent(puerts.$typeof(N.CUIEventScript));
    if (uiEventScript == null) {
      uiEventScript = this.seasonCoin1.gameObject.AddComponent(puerts.$typeof(N.CUIEventScript));
    }
    if (uiEventScript.m_belongedFormScript == this.m_puertProxyView.m_belongedFormScript) {
      this.m_puertProxyView.m_belongedFormScript.ReleaseUIComponent(uiEventScript);
    }
    this.m_puertProxyView.m_belongedFormScript.AppendUIComponent(uiEventScript);
    let coinCount = 0;
    const roleinfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    if (roleinfo != null) {
      coinCount = roleinfo.SeasonCoint1;
    }
    const coinCUseable = N.CUseableManager.CreateCoinUseable(17, coinCount);
    const param = Utils.GetUIEventParam(N.UIEventParamDefineNumbersWithObject);
    const useableInfo = new N.CUseableInfo(coinCUseable);
    param.commonObject = useableInfo;
    uiEventScript.SetUIEvent(N.enUIEventType.Click, 2024794795, param);
    this.UpdateSeasonCoin1();
  }
  UpdateSeasonCoin1() {
    const roleinfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    if (roleinfo === null) {
      this.seasonCoin1Num.text = N.CTextManager.instance.IntegerToStringWithSplit(roleinfo.SeasonCoint1);
    }
  }
  PlayUnlockEffect() {
    bqlog.SGameLog.info("[CRandomTalentAlbumPart] PlayUnlockEffect");
    N.CUICommonSystem.SetObjActive(this.unLockEffecttNode, false);
    N.CUICommonSystem.SetObjActive(this.unLockEffecttNode, true);
  }
}
export { enRandomTalentAlbumSeletcorType };
export { CRandomTalentAlbumSelectorData };
export { CRandomTalentAlbumData };
export { LeftTypeData };
export { CRandomTalentAlbumPartViewData };
export { CRandomTalentAlbumPartView as default };

