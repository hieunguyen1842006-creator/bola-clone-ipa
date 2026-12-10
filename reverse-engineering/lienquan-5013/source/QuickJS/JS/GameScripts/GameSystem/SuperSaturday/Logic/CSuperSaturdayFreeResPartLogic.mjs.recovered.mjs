/* ===== Module: <prebuilt-mod> ===== */
import { CPartLogic } from "gameframework";
import CSuperSaturdayFreeResPartView from "../View/CSuperSaturdayFreeResPartView.mjs";
import { CSuperSaturdayFreeResPartViewData } from "../View/CSuperSaturdayFreeResPartView.mjs";
import { CSuperSaturdayFreeResTabData } from "../View/CSuperSaturdayFreeResPartView.mjs";
import { CSuperSaturdaySkinHeroData } from "../View/CSuperSaturdayFreeResPartView.mjs";
import { enSubTabType_Hero } from "../View/CSuperSaturdayFreeResPartView.mjs";
import { enSubTabType_Skin } from "../View/CSuperSaturdayFreeResPartView.mjs";
import { enTabType } from "../View/CSuperSaturdayFreeResPartView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CSuperSaturdayFreeResPartLogic extends CPartLogic {
  constructor() {
    this.m_viewData = new CSuperSaturdayFreeResPartViewData();
  }
  SetView(cmp) {
    return new CSuperSaturdayFreeResPartView(cmp);
  }
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    super.DoStart();
    this.system = N.CSuperSaturdaySystem.instance;
    this.AddEventListener();
    this.InitView();
  }
  Restart() {
    this.InitView();
    bqlog.SGameLog.info("CSuperSaturdayFreeResPartLogic.Restart");
  }
  DoStop() {
    this.RemoveEventListener();
    super.DoStop();
  }
  InitView() {
    this.FillAndSetViewData();
    this.m_view.listTab.SelectElement(0);
    const subTab = this.m_view.listSubTab;
    if (subTab !== undefined) {
      subTab.SelectElement(0);
    }
  }
  AddEventListener() {
    appInstance.AddUIEventListener(-1973623696, this.OnTabChange, this);
    appInstance.AddUIEventListener(-640640604, this.OnSubTabChange, this);
    appInstance.AddUIEventListener(-1641423601, this.OnHeroElementSelect, this);
    appInstance.AddUIEventListener(-1402105518, this.OnSkinElementSelect, this);
    appInstance.AddUIEventListener(108973245, this.OnSuperSaturdayFreeResButtonRankClick, this);
    appInstance.AddEventHandler(N.EventIDNew.SCID_SUPERSATURDAY_INFO_NTF, this.OnSuperSaturdayInfoNtf, this);
  }
  RemoveEventListener() {
    appInstance.RemoveUIEventListener(-1973623696, this.OnTabChange, this);
    appInstance.RemoveUIEventListener(-640640604, this.OnSubTabChange, this);
    appInstance.RemoveUIEventListener(-1641423601, this.OnHeroElementSelect, this);
    appInstance.RemoveUIEventListener(-1402105518, this.OnSkinElementSelect, this);
    appInstance.RemoveUIEventListener(108973245, this.OnSuperSaturdayFreeResButtonRankClick, this);
    appInstance.RemoveEventHandler(N.EventIDNew.SCID_SUPERSATURDAY_INFO_NTF, this.OnSuperSaturdayInfoNtf, this);
  }
  OnSuperSaturdayInfoNtf() {
    this.FillAndSetViewData();
    bqlog.SGameLog.info("CSuperSaturdayFreeResPartLogic.OnSuperSaturdayInfoNtf 收到超级星期六信息");
  }
  FillAndSetViewData(curSelectTab, curSelectSubTabIndex) {
    this.m_viewData.m_curTab = curSelectTab;
    this.FillTabData();
    this.FillSubTabData(curSelectSubTabIndex);
    this.FillHeroOrSkinListData();
    this.m_viewData.m_isInOpenDuration = this.system.IsInOpenDuration();
    this.m_view.SetData(this.m_viewData);
  }
  FillTabData() {
    this.m_viewData.m_tabs = [];
    const freeHeroNum = this.system?.GetFreeHeroCount();
    const freeSkinNum = this.system?.GetFreeSkinCount();
    this.m_viewData.m_tabs.push(new CSuperSaturdayFreeResTabData(enTabType.Skin, N.StringHelper.Format(N.CTextManager.GetInstance().GetText("SuperSaturday_FreeRes_SkinTab_Title"), freeSkinNum), true, true, false));
    this.m_viewData.m_tabs.push(new CSuperSaturdayFreeResTabData(enTabType.Hero, N.StringHelper.Format(N.CTextManager.GetInstance().GetText("SuperSaturday_FreeRes_HeroTab_Title"), freeHeroNum), true, true, false));
  }
  GetSkinData(skinID) {
    let skinData = this.m_viewData.m_skinDataCacheMap.get(skinID);
    if (!skinData) {
      const skinShopCfgRef = puerts.$ref();
      if (N.GameDataMgr.TryGetSkinShopInfoCfg(skinID, skinShopCfgRef)) {
        const skinShopCfg = puerts.$unref(skinShopCfgRef);
        skinData = new CSuperSaturdaySkinHeroData(skinID, skinShopCfg.dwHeroID, skinShopCfg.szSkinName, skinShopCfg.szHeroName, skinShopCfg.dwSkinLevel, 0, 0);
        this.m_viewData.m_skinDataCacheMap.set(skinID, skinData);
      } else {
        bqlog.SGameLog.info(`[SpuerSaturday][CSuperSaturdayFreeResPartLogic].GetSkinData skinID:${skinID} not found`);
        bqlog.SGameLog.info(`[SuperSaturday][CSuperSaturdayFreeResPartLogic].FillHeroOrSkinListData skinLevel: ${skinData.skinLevel} found in cache`);
      }
    } else {
      bqlog.SGameLog.info(`[SuperSaturday][CSuperSaturdayFreeResPartLogic].FillHeroOrSkinListData skinLevel: ${skinData.skinLevel} found in cache`);
    }
    return skinData;
  }
  FillSubTabData(subTabIndex) {
    this.m_viewData.m_subTabs = [];
    switch (this.m_viewData.m_curTab) {
      case enTabType.Skin:
        const existSkinLevelSet = new Set();
        const skinList = this.system.GetFreeSkinList();
        let i = 0;
        while (i < skinList.Count) {
          const skinID = skinList.get_Item(i);
          let skinData = this.GetSkinData(skinID);
          if (skinData) {
            existSkinLevelSet.add(Number(skinData.skinLevel * 10));
          }
          i++;
        }
        existSkinLevelSet.forEach(function (element) {
          bqlog.SGameLog.info(`[SuperSaturday][CSuperSaturdayFreeResPartLogic].FillSubTabData existSkinLevelSet element: ${element}`);
        });
        this.m_viewData.m_subTabs.push(new CSuperSaturdayFreeResTabData(enSubTabType_Skin.All, N.CTextManager.GetInstance().GetText("Hero_Job_All")));
        for (const [key, value] of Object.entries(enSubTabType_Skin)) {
          if (isNaN(Number(key))) {
            continue;
          }
          if (!existSkinLevelSet.has(Number(key))) {
            continue;
          }
          if (Number(key) == 0) {
            continue;
          }
          this.m_viewData.m_subTabs.push(new CSuperSaturdayFreeResTabData(Number(key), N.CTextManager.GetInstance().GetText(`SuperSaturday_FreeRes_Skin_Label_${key}`)));
        }
        break;
      case enTabType.Hero:
        this.m_viewData.m_subTabs.push(new CSuperSaturdayFreeResTabData(enSubTabType_Hero.All, N.CTextManager.GetInstance().GetText("Hero_Job_All")));
        this.m_viewData.m_subTabs.push(new CSuperSaturdayFreeResTabData(enSubTabType_Hero.Tank, N.CTextManager.GetInstance().GetText("Hero_Job_Tank")));
        this.m_viewData.m_subTabs.push(new CSuperSaturdayFreeResTabData(enSubTabType_Hero.Soldier, N.CTextManager.GetInstance().GetText("Hero_Job_Soldier")));
        this.m_viewData.m_subTabs.push(new CSuperSaturdayFreeResTabData(enSubTabType_Hero.Assassin, N.CTextManager.GetInstance().GetText("Hero_Job_Assassin")));
        this.m_viewData.m_subTabs.push(new CSuperSaturdayFreeResTabData(enSubTabType_Hero.Mage, N.CTextManager.GetInstance().GetText("Hero_Job_Master")));
        this.m_viewData.m_subTabs.push(new CSuperSaturdayFreeResTabData(enSubTabType_Hero.Archer, N.CTextManager.GetInstance().GetText("Hero_Job_Archer")));
        this.m_viewData.m_subTabs.push(new CSuperSaturdayFreeResTabData(enSubTabType_Hero.Aid, N.CTextManager.GetInstance().GetText("Hero_Job_Aid")));
    }
    if (this.m_viewData.m_subTabs.length > 0) {
      this.m_viewData.m_curSubTabVal = this.m_viewData.m_subTabs[subTabIndex].m_type;
      return;
    }
    this.m_viewData.m_curSubTabVal = 0;
  }
  FillHeroOrSkinListData() {
    this.m_viewData.m_skinDataShowList = [];
    this.m_viewData.m_heroDataShowList = [];
    bqlog.SGameLog.info(`[SuperSaturday][CSuperSaturdayFreeResPartLogic].FillHeroOrSkinListData curTab: ${this.m_viewData.m_curTab} curSubTab: ${this.m_viewData.m_curSubTabVal}`);
    if (this.m_viewData.m_curTab === enTabType.Skin) {
      const skinList = this.system.GetFreeSkinList();
      const curSubTab = this.m_viewData.m_curSubTabVal;
      let i = 0;
      if (i < skinList.Count) {
        const skinID = skinList.get_Item(i);
        let skinData = this.GetSkinData(skinID);
        if (skinData) {
          if (curSubTab == (skinData.skinLevel * 10) || (curSubTab == enSubTabType_Skin.All)) {
            this.m_viewData.m_skinDataShowList.push(skinData);
          }
        }
        i++;
        if (this.m_viewData.m_curTab === enTabType.Hero) {
          const heroList = this.system.GetFreeHeroList();
          curSubTab = this.m_viewData.m_curSubTabVal;
          for (i = 0; i < heroList.Count; i++) {
            const heroID = heroList.get_Item(i);
            let heroData = this.m_viewData.m_heroDataCacheMap.get(heroID);
            if (heroData) {
              if (curSubTab == heroData.heroJob) {
                continue;
              }
              if (curSubTab == enSubTabType_Hero.All) {
                this.m_viewData.m_heroDataShowList.push(heroData);
                const heroCfgRef = puerts.$ref();
                if (N.GameDataMgr.heroDatabin.TryGetValue(heroID, heroCfgRef)) {
                  const heroCfg = puerts.$unref(heroCfgRef);
                  heroData = new CSuperSaturdaySkinHeroData(0, heroID, "", heroCfg.szName, 0, heroCfg.bJob, 0);
                  this.m_viewData.m_heroDataCacheMap.set(heroID, heroData);
                  if (curSubTab == heroData.heroJob) {
                    continue;
                  }
                  if (curSubTab == enSubTabType_Hero.All) {
                    this.m_viewData.m_heroDataShowList.push(heroData);
                  }
                }
              }
            } else {
              heroCfgRef = puerts.$ref();
              if (N.GameDataMgr.heroDatabin.TryGetValue(heroID, heroCfgRef)) {
                heroCfg = puerts.$unref(heroCfgRef);
                heroData = new CSuperSaturdaySkinHeroData(0, heroID, "", heroCfg.szName, 0, heroCfg.bJob, 0);
                this.m_viewData.m_heroDataCacheMap.set(heroID, heroData);
                if (curSubTab == heroData.heroJob) {
                  continue;
                }
                if (curSubTab == enSubTabType_Hero.All) {
                  this.m_viewData.m_heroDataShowList.push(heroData);
                }
              }
            }
          }
        }
      }
    }
    if (this.m_viewData.m_curTab === enTabType.Hero) {
      heroList = this.system.GetFreeHeroList();
      curSubTab = this.m_viewData.m_curSubTabVal;
      for (i = 0; i < heroList.Count; i++) {
        heroID = heroList.get_Item(i);
        heroData = this.m_viewData.m_heroDataCacheMap.get(heroID);
        if (heroData) {
          if (curSubTab == heroData.heroJob) {
            continue;
          }
          if (curSubTab == enSubTabType_Hero.All) {
            this.m_viewData.m_heroDataShowList.push(heroData);
            heroCfgRef = puerts.$ref();
            if (N.GameDataMgr.heroDatabin.TryGetValue(heroID, heroCfgRef)) {
              heroCfg = puerts.$unref(heroCfgRef);
              heroData = new CSuperSaturdaySkinHeroData(0, heroID, "", heroCfg.szName, 0, heroCfg.bJob, 0);
              this.m_viewData.m_heroDataCacheMap.set(heroID, heroData);
              if (curSubTab == heroData.heroJob) {
                continue;
              }
              if (curSubTab == enSubTabType_Hero.All) {
                this.m_viewData.m_heroDataShowList.push(heroData);
              }
            }
          }
        } else {
          heroCfgRef = puerts.$ref();
          if (N.GameDataMgr.heroDatabin.TryGetValue(heroID, heroCfgRef)) {
            heroCfg = puerts.$unref(heroCfgRef);
            heroData = new CSuperSaturdaySkinHeroData(0, heroID, "", heroCfg.szName, 0, heroCfg.bJob, 0);
            this.m_viewData.m_heroDataCacheMap.set(heroID, heroData);
            if (curSubTab == heroData.heroJob) {
              continue;
            }
            if (curSubTab == enSubTabType_Hero.All) {
              this.m_viewData.m_heroDataShowList.push(heroData);
            }
          }
        }
      }
    }
  }
  OnTabChange(_evt) {
    bqlog.SGameLog.info("[SuperSaturday][CSuperSaturdayFreeResPartLogic].OnTabChange");
    const selectTabIndex = this.m_view.listTab.SelectedElementIndex;
    this.FillAndSetViewData(this.m_viewData.m_tabs[selectTabIndex].m_type, 0);
    this.m_view.listSubTab?.SelectElement(0);
    this.m_view.listHeroSkin.MoveElementToScrollRectHead(0);
  }
  OnSubTabChange(_evt) {
    const selectSubTabIndex = this.m_view.listSubTab?.SelectedElementIndex;
    this.FillAndSetViewData(this.m_viewData.m_curTab, selectSubTabIndex);
    this.m_view.listHeroSkin.MoveElementToScrollRectHead(0);
  }
  OnHeroElementSelect(evt) {
    const heroID = evt.m_eventParams.heroId;
    const skinID = evt.m_eventParams.skinId;
    N.CMallUtil.OpenHeroSkinPreview(heroID, skinID);
  }
  OnSkinElementSelect(evt) {
    const heroID = evt.m_eventParams.heroId;
    const skinID = evt.m_eventParams.skinId;
    N.CMallUtil.OpenHeroSkinPreview(heroID, skinID);
  }
  OnSuperSaturdayFreeResButtonRankClick(_evt) {
    N.OLDSYS_CUIEventManager.GetInstance().DispatchUIEvent(3835);
  }
}
export { CSuperSaturdayFreeResPartLogic as default };

