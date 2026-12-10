/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

var enTabType;
var enSubTabType_Hero;
var enSubTabType_Skin;
(function (enTabType) {
  enTabType.Hero = 0;
  enTabType[0] = "Hero";
  enTabType.Skin = 1;
  enTabType[1] = "Skin";
  enTabType.Symbol = 2;
  enTabType[2] = "Symbol";
})(enTabType || (enTabType = {}));
(function (enSubTabType_Hero) {
  enSubTabType_Hero.All = 0;
  enSubTabType_Hero[0] = "All";
  enSubTabType_Hero.Tank = 1;
  enSubTabType_Hero[1] = "Tank";
  enSubTabType_Hero.Soldier = 2;
  enSubTabType_Hero[2] = "Soldier";
  enSubTabType_Hero.Assassin = 3;
  enSubTabType_Hero[3] = "Assassin";
  enSubTabType_Hero.Mage = 4;
  enSubTabType_Hero[4] = "Mage";
  enSubTabType_Hero.Archer = 5;
  enSubTabType_Hero[5] = "Archer";
  enSubTabType_Hero.Aid = 6;
  enSubTabType_Hero[6] = "Aid";
})(enSubTabType_Hero || (enSubTabType_Hero = {}));
(function (enSubTabType_Skin) {
  enSubTabType_Skin.All = 0;
  enSubTabType_Skin[0] = "All";
  enSubTabType_Skin.R5 = 10;
  enSubTabType_Skin[10] = "R5";
  enSubTabType_Skin.R4 = 15;
  enSubTabType_Skin[15] = "R4";
  enSubTabType_Skin.R3 = 20;
  enSubTabType_Skin[20] = "R3";
  enSubTabType_Skin.R2 = 25;
  enSubTabType_Skin[25] = "R2";
  enSubTabType_Skin.R1 = 30;
  enSubTabType_Skin[30] = "R1";
  enSubTabType_Skin.Sp = 35;
  enSubTabType_Skin[35] = "Sp";
  enSubTabType_Skin.S = 40;
  enSubTabType_Skin[40] = "S";
  enSubTabType_Skin.A = 50;
  enSubTabType_Skin[50] = "A";
  enSubTabType_Skin.B = 60;
  enSubTabType_Skin[60] = "B";
})(enSubTabType_Skin || (enSubTabType_Skin = {}));
class CSuperSaturdayFreeResTabData {
  constructor(type, name, showMask, showBustImage, showIcon) {
    this.m_name = "";
    this.m_type = 0;
    this.m_showMask = false;
    this.m_showBustImage = false;
    this.m_showIcon = false;
    this.m_type = type;
    this.m_name = name;
    this.m_showMask = showMask;
    this.m_showBustImage = showBustImage;
    this.m_showIcon = showIcon;
  }
}
class CSuperSaturdaySkinHeroData {
  constructor(skinID, heroId, skinName, heroName, skinLevel, heroType, skinPrivilegeType) {
    this.skinID = 0;
    this.heroID = 0;
    this.skinName = "";
    this.heroName = "";
    this.skinLevel = 0;
    this.heroJob = 0;
    this.skinPrivilegeType = 0;
    this.skinID = skinID;
    this.heroID = heroId;
    this.skinName = skinName;
    this.heroName = heroName;
    this.skinLevel = skinLevel;
    this.heroJob = heroType;
    this.skinPrivilegeType = skinPrivilegeType;
  }
}
class CSuperSaturdayFreeResPartViewData {
  constructor() {
    this.m_tabs = [];
    this.m_subTabs = [];
    this.m_skinDataShowList = [];
    this.m_heroDataShowList = [];
    this.m_skinDataCacheMap = new Map();
    this.m_heroDataCacheMap = new Map();
    this.m_curSubTabVal = 0;
    this.m_showSubTab = false;
    this.m_isInOpenDuration = false;
  }
}
class CSuperSaturdayFreeResPartView extends CBusinessViewController {
  constructor() {
    this.listTab = N.UI_BINDING;
    this.listHeroSkin = N.UI_BINDING;
    this.symbolBg = N.UI_BINDING;
    this.buttonRankRight = N.UI_BINDING;
    this.buttonRankCenter = N.UI_BINDING;
    this.listSubTab = N.UI_BINDING;
    this.resBlank = N.UI_BINDING;
  }
  RefreshUI() {
    bqlog.SGameLog.info("[SpuerSaturday][CSuperSaturdayFreeResPartView].RefreshUI");
    bqlog.SGameLog.info(`[SpuerSaturday][CSuperSaturdayFreeResPartView].RefreshUI curTab:${this.m_data.m_curTab} curSubTab:${this.m_data.m_curSubTabVal}`);
    this.RefreshTab();
    this.RefreshSubTab();
    N.CUICommonSystem.SetObjActive(this.resBlank, false);
    if (this.m_data.m_curTab === enTabType.Skin) {
      this.RefreshSkinList();
    } else {
      if (this.m_data.m_curTab === enTabType.Hero) {
        this.RefreshHeroList();
      }
    }
    N.CUICommonSystem.SetObjActive(this.buttonRankCenter, false);
    N.CUICommonSystem.SetObjActive(this.buttonRankRight, this.m_data.m_isInOpenDuration);
  }
  RefreshTab() {
    const tabsCount = this.m_data.m_tabs.length;
    this.listTab.SetElementAmount(tabsCount);
    for (let i = 0; i < tabsCount; i++) {
      const element = this.listTab.GetElemenet(i);
      if (element) {
        element.transform.Find("Title").GetComponent(puerts.$typeof(U.UI.Text)).text = this.m_data.m_tabs[i].m_name;
      }
    }
  }
  RefreshSubTab() {
    const tabsCount = this.m_data.m_subTabs.length;
    N.CUICommonSystem.SetObjActive(this.listSubTab.gameObject, tabsCount > 1);
    this.listSubTab.SetElementAmount(tabsCount);
    for (let i = 0; i < tabsCount; i++) {
      const element = this.listSubTab.GetElemenet(i);
      if (element) {
        element.transform.Find("Title").GetComponent(puerts.$typeof(U.UI.Text)).text = this.m_data.m_subTabs[i].m_name;
      }
    }
  }
  RefreshHeroList() {
    const dataCount = this.m_data.m_heroDataShowList.length;
    N.CUICommonSystem.SetObjActive(this.resBlank, dataCount == 0);
    this.listHeroSkin.SetElementAmount(dataCount);
    bqlog.SGameLog.info(`[SpuerSaturday][CSuperSaturdayFreeResPartView].RefreshHeroList dataCount:${dataCount}`);
    const oldCUIFormScript = this.m_puertProxyView.transform.GetComponent(puerts.$typeof(N.OLDSYS_CUIFormScript));
    for (let i = 0; i < dataCount; i++) {
      const heroData = this.m_data.m_heroDataShowList[i];
      const heroID = heroData.heroID;
      const element = this.listHeroSkin.GetElemenet(i);
      const skinLabel = N.Utility.FindChild(element.transform, "SkinLabelImage");
      const skinImg = N.Utility.FindChild(element.transform, "SkinBustImage")?.GetComponent(puerts.$typeof(U.UI.Image));
      const heroNameTxt = N.Utility.FindChild(element.transform, "SkinNameObj/HeroNameText");
      const skinNameTxt = N.Utility.FindChild(element.transform, "SkinNameObj/HeroSkinText");
      N.CUICommonSystem.SetObjActive(skinLabel, false);
      N.CUICommonSystem.SetObjActive(skinImg.gameObject, true);
      N.CUICommonSystem.SetObjActive(heroNameTxt, true);
      N.CUICommonSystem.SetObjActive(skinNameTxt, false);
      N.CUICommonSystem.SetHeroItemImage(oldCUIFormScript, skinImg, heroID, 0);
      N.CUICommonSystem.SetTextContentByKey(heroNameTxt, heroData.heroName);
      const param = new N.stUIEventParams();
      param.heroId = heroID;
      param.skinId = 0;
      element.GetComponent(puerts.$typeof(N.CUIEventScript)).SetUIEvent(N.enUIEventType.Click, -1641423601, param);
    }
    this.listHeroSkin.MoveElementToScrollRectHead(0);
  }
  RefreshSkinList() {
    const dataCount = this.m_data.m_skinDataShowList.length;
    this.listHeroSkin.SetElementAmount(dataCount);
    bqlog.SGameLog.info(`[SpuerSaturday][CSuperSaturdayFreeResPartView].RefreshSkinList dataCount:${dataCount}`);
    const oldCUIFormScript = this.m_puertProxyView.transform.GetComponent(puerts.$typeof(N.OLDSYS_CUIFormScript));
    N.CUICommonSystem.SetObjActive(this.resBlank, false);
    for (let i = 0; i < dataCount; i++) {
      if (!(i < dataCount)) {
        break;
      }
      const skinData = this.m_data.m_skinDataShowList[i];
      const skinShopCfgRef = puerts.$ref();
      let skinId = skinData.skinID;
      let heroID = skinData.heroID;
      let heroName = skinData.heroName;
      let skinName = skinData.skinName;
      const feature = N.AwakeSkinHelper.GetHeroSkinPicFeature(heroID, skinId);
      const element = this.listHeroSkin.GetElemenet(i);
      const skinLabel = N.Utility.FindChild(element.transform, "SkinLabelImage");
      const skinImg = N.Utility.FindChild(element.transform, "SkinBustImage")?.GetComponent(puerts.$typeof(U.UI.Image));
      const heroNameTxt = N.Utility.FindChild(element.transform, "SkinNameObj/HeroNameText");
      const skinNameTxt = N.Utility.FindChild(element.transform, "SkinNameObj/HeroSkinText");
      N.CUICommonSystem.SetObjActive(skinLabel, true);
      N.CUICommonSystem.SetObjActive(skinImg.gameObject, true);
      N.CUICommonSystem.SetObjActive(heroNameTxt, true);
      N.CUICommonSystem.SetObjActive(skinNameTxt, true);
      N.CUICommonSystem.SetHeroItemImage(skinImg, heroID, skinId, feature, oldCUIFormScript, N.enHeroHeadType.enBust, false, true, true);
      N.CUICommonSystem.SetHeroSkinLabelPic(skinLabel, heroID, skinId);
      N.CUICommonSystem.SetTextContentByKey(heroNameTxt, N.CTextManager.GetInstance().GetText(heroName));
      N.CUICommonSystem.SetTextContentByKey(skinNameTxt, skinName);
      const param = new N.stUIEventParams();
      param.heroId = heroID;
      param.skinId = skinId;
      element.GetComponent(puerts.$typeof(N.CUIEventScript)).SetUIEvent(N.enUIEventType.Click, -1402105518, param);
    }
    this.listHeroSkin.MoveElementToScrollRectHead(0);
  }
}
export { enTabType };
export { enSubTabType_Hero };
export { enSubTabType_Skin };
export { CSuperSaturdayFreeResTabData };
export { CSuperSaturdaySkinHeroData };
export { CSuperSaturdayFreeResPartViewData };
export { CSuperSaturdayFreeResPartView as default };

