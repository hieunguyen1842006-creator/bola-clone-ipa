/* ===== Module: <prebuilt-mod> ===== */
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class RandomTalentSystem {
  constructor() {
    this.m_talentLibCfgDatas = [];
    this.m_unlockTalentList = [];
    this.m_needRefreshSpecialId = -1;
    this.m_willBuyTalentId = -1;
    this.m_newUnlockSpecIds = new Set();
  }
  GetUnlockListPrefsKey() {
    const roleInfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    if (roleInfo == null) {
      return null;
    }
    return "RandomTalent_UnlockList_".concat(roleInfo.playerUllUIDStr);
  }
  LoadUnlockTalentList() {
    const key = this.GetUnlockListPrefsKey();
    if (key == null) {
      return;
    }
    const raw = U.PlayerPrefs.GetString(key, "");
    if (raw === "") {
      return;
    }
    this.m_unlockTalentList.length = 0;
    const parts = raw.split(",");
    for (const p of parts) {
      const id = parseInt(p, 10);
      if (!(!isNaN(id))) {
        continue;
      }
      if (!(id > 0)) {
        continue;
      }
      this.m_unlockTalentList.push(id);
    }
    bqlog.SGameLog.info("[RandomTalentSystem] LoadUnlockTalentList key: {} count: {}", key, this.m_unlockTalentList.length);
  }
  SaveUnlockTalentList() {
    const key = this.GetUnlockListPrefsKey();
    if (key == null) {
      return;
    }
    if (this.m_unlockTalentList.length === 0) {
      U.PlayerPrefs.SetString(key, "");
    } else {
      U.PlayerPrefs.SetString(key, this.m_unlockTalentList.join(","));
    }
    bqlog.SGameLog.info("[RandomTalentSystem] SaveUnlockTalentList key: {} count: {}", key, this.m_unlockTalentList.length);
  }
  static GetSelf() {
    return appInstance.GetSystem(RandomTalentSystem);
  }
  Init() {
    this.RefreshTalentList();
    this.LoadNewUnlockList();
    this.LoadUnlockTalentList();
    appInstance.AddEventHandler(N.EventIDNew.RandomTalent_NotifyDataComplete, this.RandomTalent_NotifyDataComplete, this);
    appInstance.AddEventHandler(N.EventIDNew.ReserveNew_OnOpenTeamForm, this.OnOpenTeamOrRoom, this);
    appInstance.AddEventHandler1(N.EventIDNew.RandomTalent_GetTalentInfo_Rsp, this.RandomTalent_GetTalentInfo_Rsp, this, N.SCPKG_RAND_TALENT_REFRESH_NTF);
    appInstance.AddEventHandler1(N.EventIDNew.GetBuyTalentRsp, this.GetBuyTalentRsp, this, CSharp.System.UInt32);
    this.RequestRandomUnlockTalentList();
  }
  UnInit() {
    appInstance.RemoveEventHandler(N.EventIDNew.RandomTalent_NotifyDataComplete, this.RandomTalent_NotifyDataComplete, this);
    appInstance.RemoveEventHandler(N.EventIDNew.ReserveNew_OnOpenTeamForm, this.OnOpenTeamOrRoom, this);
    appInstance.RemoveEventHandler1(N.EventIDNew.RandomTalent_GetTalentInfo_Rsp, this.RandomTalent_GetTalentInfo_Rsp, this, N.SCPKG_RAND_TALENT_REFRESH_NTF);
    appInstance.RemoveEventHandler1(N.EventIDNew.GetBuyTalentRsp, this.GetBuyTalentRsp, this, CSharp.System.UInt32);
  }
  RandomTalent_NotifyDataComplete() {
    bqlog.SGameLog.info("[RandomTalentSystem] RandomTalent_NotifyDataComplete");
    this.RefreshTalentList();
  }
  RefreshTalentList() {
    this.m_talentLibCfgDatas.length = 0;
    const res = N.CRandomTalentsHelper.GeteAllTalentLibraryCfg();
    if (res === null) {
      bqlog.SGameLog.info("[RandomTalentSystem] RefreshTalentList res is null");
      return;
    }
    for (let i = 0; i < res.Count; i++) {
      this.m_talentLibCfgDatas.push(res.get_Item(i));
    }
    bqlog.SGameLog.info("[RandomTalentSystem] RefreshTalentList {}", this.m_talentLibCfgDatas.length);
  }
  OnOpenTeamOrRoom() {
    this.RequestRandomUnlockTalentList();
  }
  RandomTalent_GetTalentInfo_Rsp(msg) {
    this.m_unlockTalentList.length = 0;
    const talentUnlockInfo = msg.stRandTalentInfo.stRandTalentUnlock;
    bqlog.SGameLog.info("[RandomTalentSystem] RandomTalent_GetTalentInfo_Rsp, unlock count: {}", talentUnlockInfo.dwRandTalentCnt);
    for (let i = 0; i < talentUnlockInfo.dwRandTalentCnt; i++) {
      const unlock = talentUnlockInfo.astRandTalentList.get_Item(i);
      if (unlock === null) {
        continue;
      }
      this.m_unlockTalentList.push(unlock.dwRandTalentID);
    }
    this.SaveUnlockTalentList();
    this.PruneStaleNewUnlockSpecIds();
    let needBlue = false;
    for (const cfg of this.m_talentLibCfgDatas) {
      if (!(cfg.dwNeedUnlock)) {
        continue;
      }
      if (!(cfg.dwSpecialItemID != 0)) {
        continue;
      }
      if (!(!this.IsTalentUnlocked(cfg.dwID))) {
        continue;
      }
      const roleinfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
      if (!(roleinfo != null)) {
        continue;
      }
      const coinCount = roleinfo.SeasonCoint1;
      if (!(coinCount >= cfg.dwUnlockCostNum)) {
        continue;
      }
      needBlue = true;
      break;
    }
    appInstance.BroadCastEvent1(N.EventIDNew.RandomTalent_NotifyBlueState, CSharp.System.Boolean, needBlue);
    appInstance.BroadCastEvent(N.EventIDNew.RandomTalent_Refresh_List);
  }
  PruneStaleNewUnlockSpecIds() {
    if (this.m_newUnlockSpecIds.size === 0) {
      this.SaveNewUnlockList();
      return;
    }
    const validSpecIds = new Set();
    for (const cfg of this.m_talentLibCfgDatas) {
      if (!(cfg.dwSpecialItemID > 0)) {
        continue;
      }
      if (!(this.IsTalentUnlocked(cfg.dwID))) {
        continue;
      }
      validSpecIds.add(cfg.dwSpecialItemID);
    }
    const stale = [];
    this.m_newUnlockSpecIds.forEach(function (specId) {
      if (!validSpecIds.has(specId)) {
        stale.push(specId);
      }
    });
    if (stale.length > 0) {
      for (const specId of stale) {
        this.m_newUnlockSpecIds.delete(specId);
      }
      this.SaveNewUnlockList();
      bqlog.SGameLog.info("[RandomTalentSystem] PruneStaleNewUnlockSpecIds removed: {} remaining: {}", stale.join(","), this.m_newUnlockSpecIds.size);
    }
  }
  IsTalentUnlocked(talentId) {
    for (const unlockId of this.m_unlockTalentList) {
      if (!(unlockId === talentId)) {
        continue;
      }
      return true;
    }
    return false;
  }
  RequestRandomUnlockTalentList() {
    bqlog.SGameLog.info("[RandomTalentSystem] RequestRandomUnlockTalentList");
    const reqMsg = N.NetworkModule.CreateDefaultCSPKG(1511);
    N.NetworkModule.GetInstance().SendLobbyMsg(puerts.$ref(reqMsg));
  }
  SendBuyTalentReq(shopId) {
    bqlog.SGameLog.info("[RandomTalentSystem] SendBuyTalentReq, shopId: {}", shopId);
    this.m_willBuyTalentId = shopId;
    const reqMsg = N.NetworkModule.CreateDefaultCSPKG(1153);
    const buyPkg = reqMsg.stPkgData.stSpecSaleBuyReq;
    buyPkg.stSpecSaleBuyInfo.dwId = shopId;
    buyPkg.stSpecSaleBuyInfo.dwNum = 1;
    N.NetworkModule.GetInstance().SendLobbyMsg(puerts.$ref(reqMsg));
  }
  GetBuyTalentRsp(SpecialId) {
    if (this.m_willBuyTalentId !== SpecialId) {
      bqlog.SGameLog.info("[RandomTalentSystem] GetBuyTalentRsp ignored, recv specId={} but willBuyId={}", SpecialId, this.m_willBuyTalentId);
      return;
    }
    this.m_willBuyTalentId = -1;
    this.m_needRefreshSpecialId = SpecialId;
    bqlog.SGameLog.info("[RandomTalentSystem] Buy talent success, specId: {}", SpecialId);
    this.AddNewUnlockSpecId(SpecialId);
    if (this.m_needRefreshSpecialId > 0) {
      appInstance.BroadCastEvent1(N.EventIDNew.RandomTalent_Refresh_Talent_BySpecId, CSharp.System.Int32, this.m_needRefreshSpecialId);
      this.m_needRefreshSpecialId = -1;
    }
  }
  GetNewUnlockPrefsKey() {
    const roleInfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    if (roleInfo == null) {
      return null;
    }
    return "RandomTalent_NewUnlock_".concat(roleInfo.playerUllUIDStr);
  }
  LoadNewUnlockList() {
    this.m_newUnlockSpecIds.clear();
    const key = this.GetNewUnlockPrefsKey();
    if (key == null) {
      return;
    }
    const raw = U.PlayerPrefs.GetString(key, "");
    if (raw === "") {
      return;
    }
    const parts = raw.split(",");
    for (const p of parts) {
      const id = parseInt(p, 10);
      if (!(!isNaN(id))) {
        continue;
      }
      if (!(id > 0)) {
        continue;
      }
      this.m_newUnlockSpecIds.add(id);
    }
    bqlog.SGameLog.info("[RandomTalentSystem] LoadNewUnlockList key: {} count: {}", key, this.m_newUnlockSpecIds.size);
  }
  SaveNewUnlockList() {
    const key = this.GetNewUnlockPrefsKey();
    if (key == null) {
      return;
    }
    if (this.m_newUnlockSpecIds.size === 0) {
      U.PlayerPrefs.SetString(key, "");
      return;
    }
    const arr = [];
    this.m_newUnlockSpecIds.forEach(function (id) {
      return arr.push(id);
    });
    U.PlayerPrefs.SetString(key, arr.join(","));
  }
  AddNewUnlockSpecId(specId) {
    if (specId <= 0) {
      return;
    }
    this.m_newUnlockSpecIds.add(specId);
    this.SaveNewUnlockList();
    bqlog.SGameLog.info("[RandomTalentSystem] AddNewUnlockSpecId: {}", specId);
  }
  RemoveNewUnlockSpecId(specId) {
    const had = this.m_newUnlockSpecIds.delete(specId);
    this.SaveNewUnlockList();
    if (had) {
      bqlog.SGameLog.info("[RandomTalentSystem] RemoveNewUnlockSpecId: {}", specId);
    }
  }
  IsNewUnlock(specId) {
    return this.m_newUnlockSpecIds.has(specId);
  }
  GetNewUnlockSpecIds() {
    return this.m_newUnlockSpecIds;
  }
}
export { RandomTalentSystem as default };

