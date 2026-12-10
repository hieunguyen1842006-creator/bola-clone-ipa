/* ===== Module: <prebuilt-mod> ===== */
import { CPartLogic } from "gameframework";
import CRandomTalentAlbumPartView from "../View/CRandomTalentAlbumPartView.mjs";
import { CRandomTalentAlbumSelectorData } from "../View/CRandomTalentAlbumPartView.mjs";
import { CRandomTalentAlbumPartViewData } from "../View/CRandomTalentAlbumPartView.mjs";
import { enRandomTalentAlbumSeletcorType } from "../View/CRandomTalentAlbumPartView.mjs";
import { CRandomTalentAlbumData } from "../View/CRandomTalentAlbumPartView.mjs";
import { LeftTypeData } from "../View/CRandomTalentAlbumPartView.mjs";
import { appInstance } from "../../../../../MainApp.mjs";
import { bqlog } from "../../../../../Plugins/BqLog.mjs";
import RandomTalentSystem from "../../System/RandomTalentSystem.mjs";
import CRandomTalentBusinessLogic from "../../Business/CRandomTalentBusinessLogic.mjs";

class CRandomTalentAlbumPartLogic extends CPartLogic {
  constructor() {
    this.m_data = new CRandomTalentAlbumPartViewData();
    this.m_isRegistedListener = false;
    this.m_talentLibCfgDatas = [];
    this.m_factionCfgCache = new Map();
    this.m_suppressUpdateList = false;
  }
  GetCurLeftType() {
    return this.m_data.curLeftTypData?.type ?? (0);
  }
  GetCurSelectedTalentId() {
    const idx = this.m_data.curSelectedTalentIndex;
    if (idx >= 0) {
      if (idx < this.m_data.talentDatas.length) {
        return this.m_data.talentDatas[idx].id;
      }
    }
    return 0;
  }
  static GetInstance() {
    return CRandomTalentAlbumPartLogic.s_instance;
  }
  SetView(cmp) {
    return new CRandomTalentAlbumPartView(cmp);
  }
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    CRandomTalentAlbumPartLogic.s_instance = this;
    this.RegistListener();
    this.InitTalentLibCfg();
    this.InitData();
    const jumpCache = CRandomTalentBusinessLogic.ConsumeJumpCache();
    if (jumpCache) {
      bqlog.SGameLog.info(`[CRandomTalentAlbumPart] Restore jumpCache: leftType=${jumpCache.leftTypeValue}, talentId=${jumpCache.selectedTalentId}`);
      for (let i = 0; i < this.m_data.leftTypeDatas.length; i++) {
        if (this.m_data.leftTypeDatas[i].type === jumpCache.leftTypeValue) {
          this.m_data.curLeftTypData = this.m_data.leftTypeDatas[i];
          break;
        }
      }
    }
    this.m_data.talentDatas = this.GetAlbumData(this.m_data.curLeftTypData.type, this.m_data.curSelectorData.selectorType);
    this.m_data.curSelectedTalentIndex = (this.m_data.talentDatas.length > 0 ? 0 : -1);
    if (jumpCache) {
      if (jumpCache.selectedTalentId > 0) {
        for (i = 0; i < this.m_data.talentDatas.length; i++) {
          if (this.m_data.talentDatas[i].id === jumpCache.selectedTalentId) {
            this.m_data.curSelectedTalentIndex = i;
            break;
          }
        }
      }
    }
    this.m_suppressUpdateList = true;
    this.m_view.SetData(this.m_data);
    this.m_suppressUpdateList = false;
  }
  DoStop() {
    bqlog.SGameLog.info("[CRandomTalentAlbumPart] DoStop");
    if (CRandomTalentAlbumPartLogic.s_instance === this) {
      CRandomTalentAlbumPartLogic.s_instance = null;
    }
    this.UnRegistListener();
    this.UnInitTalentLibCfg();
  }
  TryShowFirstEnterGuide() {
    const roleInfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    if (roleInfo == null) {
      return;
    }
    const key = `RandomTalentAlbum_ShowGuide_${roleInfo.playerUllUID}`;
    const shown = U.PlayerPrefs.GetInt(key, 0);
    if (shown === 0) {
      N.CBattleGuideManager.GetInstance().OpenBannerDlgByBannerGuideId(122);
      U.PlayerPrefs.SetInt(key, 1);
    }
  }
  InitData() {
    const selectorDatas = [];
    selectorDatas.push(new CRandomTalentAlbumSelectorData(enRandomTalentAlbumSeletcorType.All, N.CTextManager.GetInstance().GetText("RandomTalent_Quality_Type_All"), enRandomTalentAlbumSeletcorType.All));
    selectorDatas.push(new CRandomTalentAlbumSelectorData(enRandomTalentAlbumSeletcorType.LV1, N.CTextManager.GetInstance().GetText("RandomTalent_Quality_Type_Lv1"), enRandomTalentAlbumSeletcorType.LV1));
    selectorDatas.push(new CRandomTalentAlbumSelectorData(enRandomTalentAlbumSeletcorType.LV2, N.CTextManager.GetInstance().GetText("RandomTalent_Quality_Type_Lv2"), enRandomTalentAlbumSeletcorType.LV2));
    selectorDatas.push(new CRandomTalentAlbumSelectorData(enRandomTalentAlbumSeletcorType.LV3, N.CTextManager.GetInstance().GetText("RandomTalent_Quality_Type_Lv3"), enRandomTalentAlbumSeletcorType.LV3));
    this.m_data.selectorDatas = selectorDatas;
    this.m_data.curSelectorData = selectorDatas[0];
    const typeDatas = [];
    const talentSystem = RandomTalentSystem.GetSelf();
    const newUnlockSpecIds = (talentSystem ? talentSystem.GetNewUnlockSpecIds() : new Set());
    const hasAnyNewUnlock = newUnlockSpecIds.size > 0;
    typeDatas.push(new LeftTypeData(N.CTextManager.GetInstance().GetText("RandomTalent_Quality_Type_All"), hasAnyNewUnlock, 0, "Faction0"));
    const factionSet = new Set();
    for (const cfg of this.m_talentLibCfgDatas) {
      if (!(cfg.bMainFaction > 0)) {
        continue;
      }
      if (!(!factionSet.has(cfg.bMainFaction))) {
        continue;
      }
      factionSet.add(cfg.bMainFaction);
      const factionCfg = N.CRandomTalentsHelper.GeteResTalentFactionCfg(cfg.bMainFaction);
      if (factionCfg === null) {
        const cached = { szName: factionCfg.szName, szIcon: factionCfg.szIcon };
        this.m_factionCfgCache.set(cfg.bMainFaction, cached);
        const factionHasNew = this.HasNewUnlockInFaction(factionCfg.bType, newUnlockSpecIds);
        typeDatas.push(new LeftTypeData(cached.szName, factionHasNew, factionCfg.bType, cached.szIcon));
      } else {
        this.m_factionCfgCache.set(cfg.bMainFaction, null);
      }
    }
    this.m_data.leftTypeDatas = typeDatas;
    this.m_data.curLeftTypData = typeDatas[0];
  }
  InitTalentLibCfg() {
    const res = N.CRandomTalentsHelper.GeteAllTalentLibraryCfg();
    if (this.m_talentLibCfgDatas === null) {
      bqlog.SGameLog.info("[Talent] InitTalentLibCfg res is null");
      return;
    }
    for (let i = 0; i < res.Count; i++) {
      this.m_talentLibCfgDatas.push(res.get_Item(i));
    }
  }
  UnInitTalentLibCfg() {
    this.m_talentLibCfgDatas = [];
    this.m_factionCfgCache.clear();
  }
  RegistListener() {
    if (!this.m_isRegistedListener) {
      bqlog.SGameLog.info("[CRandomTalentAlbumPart] RegistListener");
      appInstance.AddUIEventListener(926503346, this.OnTalentListSelectChged, this);
      appInstance.AddUIEventListener(1264831306, this.OnSelectorListElementClick, this);
      appInstance.AddUIEventListener(154369034, this.OnTypeListElenmentSelectChged, this);
      appInstance.AddUIEventListener(1710614843, this.RandomTalentAlbum_Talent_Buy_Click, this);
      appInstance.AddUIEventListener(1044095900, this.RandomTalentAlbum_Talent_Buy_Click_Confirm, this);
      appInstance.AddUIEventListener(2024794795, this.RandomTalentAlbum_Talent_Resource_Click, this);
      appInstance.AddEventHandler(N.EventIDNew.MASTER_CURRENCY_CHANGED, this.OnMasterCurrencyChanged, this);
      appInstance.AddEventHandler1(N.EventIDNew.RandomTalent_Refresh_Talent_BySpecId, this.RandomTalent_Refresh_Talent_BySpecId, this, CSharp.System.Int32);
      appInstance.AddEventHandler(N.EventIDNew.RandomTalent_Refresh_List, this.OnRandomTalentRefreshList, this);
      this.m_isRegistedListener = true;
    }
  }
  UnRegistListener() {
    if (this.m_isRegistedListener) {
      bqlog.SGameLog.info("[CRandomTalentAlbumPart] UnRegistListener");
      appInstance.RemoveUIEventListener(926503346, this.OnTalentListSelectChged, this);
      appInstance.RemoveUIEventListener(1264831306, this.OnSelectorListElementClick, this);
      appInstance.RemoveUIEventListener(154369034, this.OnTypeListElenmentSelectChged, this);
      appInstance.RemoveUIEventListener(1710614843, this.RandomTalentAlbum_Talent_Buy_Click, this);
      appInstance.RemoveUIEventListener(1044095900, this.RandomTalentAlbum_Talent_Buy_Click_Confirm, this);
      appInstance.RemoveUIEventListener(2024794795, this.RandomTalentAlbum_Talent_Resource_Click, this);
      appInstance.RemoveEventHandler(N.EventIDNew.MASTER_CURRENCY_CHANGED, this.OnMasterCurrencyChanged, this);
      appInstance.RemoveEventHandler1(N.EventIDNew.RandomTalent_Refresh_Talent_BySpecId, this.RandomTalent_Refresh_Talent_BySpecId, this, CSharp.System.Int32);
      appInstance.RemoveEventHandler(N.EventIDNew.RandomTalent_Refresh_List, this.OnRandomTalentRefreshList, this);
      this.m_isRegistedListener = false;
    }
  }
  GetAlbumData(type, qualityType) {
    const datas = [];
    var talentData;
    for (const cfg of this.m_talentLibCfgDatas) {
      if (qualityType !== enRandomTalentAlbumSeletcorType.All) {
        if (cfg.bQuality !== qualityType) {
          continue;
        }
      }
      if (type !== 0) {
        if (cfg.bMainFaction !== type) {
          continue;
        }
      }
      talentData = this.m_data.TryGetTalentDataByID(cfg.dwID);
      if (!talentData) {
        let factionName = "";
        let factionIconPath = "";
        if (this.m_factionCfgCache.has(cfg.bMainFaction)) {
          const cached = this.m_factionCfgCache.get(cfg.bMainFaction);
          if (cached === null) {
            if (cached !== undefined) {
              factionName = cached.szName;
              factionIconPath = cached.szIcon;
              const talentFactionCfgRef = N.CRandomTalentsHelper.GeteResTalentFactionCfg(cfg.bMainFaction);
              if (talentFactionCfgRef === null) {
                factionName = talentFactionCfgRef.szName;
                factionIconPath = talentFactionCfgRef.szIcon;
                this.m_factionCfgCache.set(cfg.bMainFaction, { szName: factionName, szIcon: factionIconPath });
              } else {
                this.m_factionCfgCache.set(cfg.bMainFaction, null);
              }
            }
          }
        } else {
          talentFactionCfgRef = N.CRandomTalentsHelper.GeteResTalentFactionCfg(cfg.bMainFaction);
          if (talentFactionCfgRef === null) {
            factionName = talentFactionCfgRef.szName;
            factionIconPath = talentFactionCfgRef.szIcon;
            this.m_factionCfgCache.set(cfg.bMainFaction, { szName: factionName, szIcon: factionIconPath });
          } else {
            this.m_factionCfgCache.set(cfg.bMainFaction, null);
          }
        }
        const talentSystem = appInstance.GetSystem(RandomTalentSystem);
        let isUnlock = false;
        if (cfg.dwNeedUnlock === 0) {
          isUnlock = true;
        } else {
          if (talentSystem === null) {
            isUnlock = talentSystem.IsTalentUnlocked(cfg.dwID);
          }
        }
        talentData = new CRandomTalentAlbumData(cfg.dwID, cfg.szName, cfg.bQuality, `${CRandomTalentAlbumPartLogic.s_RandomTalentIconPathPrefix}${cfg.szIcon}.prefab`, cfg.szBuffEffect, cfg.szDetailBuffEffect, cfg.bMainFaction, factionName, cfg.dwUnlockCostNum, cfg.dwSpecialItemID, isUnlock, factionIconPath, cfg.szSpecialFrame);
        this.m_data.AddTalentData(talentData);
      }
      datas.push(talentData);
    }
    const talentSystemForSort = appInstance.GetSystem(RandomTalentSystem);
    const getUnlockOrder = function (d) {
      if (!d.isUnlock) {
        return 2;
      }
      if (d.shopId > 0) {
        if (talentSystemForSort?.IsNewUnlock(d.shopId)) {
          return 1;
        }
      }
      return 0;
    };
    datas.sort(function (a, b) {
      const oa = getUnlockOrder(a);
      const ob = getUnlockOrder(b);
      const qualityCompare = a.quality - b.quality;
      if (oa !== ob) {
        return oa - ob;
      }
      return qualityCompare;
    });
    return datas;
  }
  OnTalentListSelectChged(_uiEvent) {
    if (this.m_suppressUpdateList) {
      return;
    }
    const index = _uiEvent.m_srcMonoScript.SelectedElementIndex;
    if (index < 0 || (index >= this.m_data.talentDatas.length)) {
      bqlog.SGameLog.info(`[CRandomTalentAlbumPartLogic] OnTalentListSelectChged index = ${index} is out of range[0,${this.m_data.talentDatas.length})`);
      return;
    }
    this.m_data.curSelectedTalentIndex = index;
    const talentData = this.m_data.talentDatas[index];
    const talentSystem = RandomTalentSystem.GetSelf();
    if (talentData) {
      if (talentData.shopId > 0) {
        if (talentSystem?.IsNewUnlock(talentData.shopId)) {
          talentSystem.RemoveNewUnlockSpecId(talentData.shopId);
          this.m_view?.RefreshSelectedListItem();
          this.RefreshLeftListRedDot();
          this.m_view?.RefreshTypeList();
        }
      }
    }
    this.m_view?.RefreshInspector();
  }
  OnSelectorListElementClick(_uiEvent) {
    bqlog.SGameLog.info("[CRandomTalentAlbumPartLogic] OnSelectorListElementClick");
    const index = _uiEvent.m_srcWidgetIndexInBelongedList;
    if (index < 0 || (index >= this.m_data.selectorDatas.length)) {
      bqlog.SGameLog.info(`[CRandomTalentAlbumPartLogic] OnSelectorListElementClick index = ${index} is out of range[0,${this.m_data.selectorDatas.length})`);
      return;
    }
    this.m_data.curSelectorData = this.m_data.selectorDatas[index];
    this.m_view?.HideSelectorList();
    this.m_view?.RefreshSelector();
    this.UpdateList();
  }
  OnTypeListElenmentSelectChged(_uiEvent) {
    bqlog.SGameLog.info(`[CRandomTalentAlbumPartLogic] OnTypeListElenmentSelectChged, suppressUpdateList=${this.m_suppressUpdateList}`);
    if (this.m_suppressUpdateList) {
      return;
    }
    const index = _uiEvent.m_srcMonoScript.SelectedElementIndex;
    if (index < 0 || (index >= this.m_data.leftTypeDatas.length)) {
      bqlog.SGameLog.info(`[CRandomTalentAlbumPartLogic] OnTypeListElenmentSelectChged index = ${index} is out of range[0,${this.m_data.leftTypeDatas.length})`);
      return;
    }
    this.m_data.curLeftTypData = this.m_data.leftTypeDatas[index];
    this.m_view?.UpdateLeftListNormalNodeVisible(index);
    this.UpdateList();
  }
  UpdateList() {
    if (this.m_data.curLeftTypData == null || (this.m_data.curSelectorData == null)) {
      bqlog.SGameLog.info("[CRandomTalentAlbumPartLogic] UpdateList data is null");
      return;
    }
    this.m_data.talentDatas = this.GetAlbumData(this.m_data.curLeftTypData.type, this.m_data.curSelectorData.selectorType);
    if (this.m_data.talentDatas.length > 0) {
      this.m_data.curSelectedTalentIndex = 0;
    } else {
      this.m_data.curSelectedTalentIndex = -1;
    }
    this.m_view?.RefreshList();
    this.m_view?.RefreshInspector();
  }
  RandomTalentAlbum_Talent_Buy_Click(_uiEvent) {
    if (this.m_data.curSelectedTalentIndex < 0 || (this.m_data.curSelectedTalentIndex >= this.m_data.talentDatas.length)) {
      bqlog.SGameLog.info("[CRandomTalentAlbumPartLogic] RandomTalentAlbum_Talent_Buy_Click curSelectedTalentIndex out of range");
      return;
    }
    const talentData = this.m_data.talentDatas[this.m_data.curSelectedTalentIndex];
    if (!talentData) {
      bqlog.SGameLog.info("[CRandomTalentAlbumPartLogic] RandomTalentAlbum_Talent_Buy_Click talentData is null");
      return;
    }
    const roleinfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    if (roleinfo == null) {
      bqlog.SGameLog.info("[CRandomTalentAlbumPartLogic] RandomTalentAlbum_Talent_Buy_Click roleinfo is null");
      return;
    }
    const coinCount = roleinfo.SeasonCoint1;
    if (coinCount < talentData.moneyCount) {
      N.CMessageBoxHelper.instance.OpenTips("SEASONCOIN1_NOT_ENOUGH", true);
      return;
    }
    appInstance.StartLogic("InGamePath:JS/GameScripts/GameSystem/RandomTalent/Logic/CBuyTalentFormLogic.mjs", talentData);
  }
  RandomTalentAlbum_Talent_Buy_Click_Confirm(_uiEvent) {
    if (this.m_data.curSelectedTalentIndex < 0 || (this.m_data.curSelectedTalentIndex >= this.m_data.talentDatas.length)) {
      bqlog.SGameLog.info("[CRandomTalentAlbumPartLogic] RandomTalentAlbum_Talent_Buy_Click_Confirm curSelectedTalentIndex out of range");
      return;
    }
    const talentData = this.m_data.talentDatas[this.m_data.curSelectedTalentIndex];
    if (!talentData) {
      bqlog.SGameLog.info("[CRandomTalentAlbumPartLogic] RandomTalentAlbum_Talent_Buy_Click_Confirm talentData is null");
      return;
    }
    const talentSystem = RandomTalentSystem.GetSelf();
    if (talentSystem) {
      talentSystem.SendBuyTalentReq(talentData.shopId);
    }
  }
  RandomTalentAlbum_Talent_Resource_Click(_uiEvent) {
    appInstance.DispatchUIEvent(61, null);
    appInstance.StartLogic("InGamePath:JS/GameScripts/GameSystem/RandomTalent/Logic/CRandomTalentResourceGetWayFormLogic.mjs");
  }
  OnMasterCurrencyChanged() {
    this.m_view?.UpdateSeasonCoin1();
  }
  RandomTalent_Refresh_Talent_BySpecId(specId) {
    const talentData = this.m_data.TryGetTalentDataBySpecId(specId);
    if (talentData) {
      talentData.isUnlock = true;
      this.RefreshLeftListRedDot();
      this.m_view?.RefreshTypeList();
      this.m_view?.RefreshSelectedListItem();
      this.m_view?.RefreshInspector();
      this.m_view?.PlayUnlockEffect();
    }
  }
  OnRandomTalentRefreshList() {
    bqlog.SGameLog.info("[CRandomTalentAlbumPart] OnRandomTalentRefreshList");
    const talentSystem = RandomTalentSystem.GetSelf();
    if (!talentSystem) {
      return;
    }
    this.m_data.ForEachTalentData(function (talentData) {
      if (talentData.shopId !== 0) {
        talentData.isUnlock = talentSystem.IsTalentUnlocked(talentData.id);
      }
    });
    this.RefreshLeftListRedDot();
    this.m_view?.RefreshTypeList();
    this.m_view?.RefreshList();
    this.m_view?.RefreshInspector();
  }
  HasNewUnlockInFaction(factionType, newUnlockSpecIds) {
    if (newUnlockSpecIds.size === 0) {
      return false;
    }
    for (const cfg of this.m_talentLibCfgDatas) {
      if (factionType !== 0) {
        if (cfg.bMainFaction !== factionType) {
          continue;
        }
      }
      if (!(newUnlockSpecIds.has(cfg.dwSpecialItemID))) {
        continue;
      }
      return true;
    }
    return false;
  }
  RefreshLeftListRedDot() {
    const talentSystem = RandomTalentSystem.GetSelf();
    const newUnlockSpecIds = (talentSystem ? talentSystem.GetNewUnlockSpecIds() : new Set());
    for (const typeData of this.m_data.leftTypeDatas) {
      if (typeData.type === 0) {
        typeData.redDot = newUnlockSpecIds.size > 0;
      } else {
        typeData.redDot = this.HasNewUnlockInFaction(typeData.type, newUnlockSpecIds);
      }
    }
  }
}
CRandomTalentAlbumPartLogic.s_RandomTalentIconPathPrefix = "UGUI/Form/HOK/205_RandomTalent/HeroSkillIcon/Sprite/Skill/";
CRandomTalentAlbumPartLogic.s_TypetIconPathPrefix = "UGUI/Form/HOK/205_RandomTalent/Sprite/Faction/";
CRandomTalentAlbumPartLogic.s_instance = null;
let _default_ = CRandomTalentAlbumPartLogic;
export { _default_ as default };

