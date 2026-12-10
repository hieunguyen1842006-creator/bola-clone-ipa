/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessLogicBase } from "gameframework";
import { appInstance } from "../../../MainApp.mjs";
import { bqlog } from "../../../Plugins/BqLog.mjs";
import { SettlementComplaintByVoiceCellViewData } from "./SettlementComplaintByVoiceCellView.mjs";
import SettlementComplaintByVoiceLogic from "./SettlementComplaintByVoiceLogic.mjs";

function getComplaintPunishConfig(score) {
  const dataMap = N.GameDataMgr.tableManager.creditComplaintInfoDatabin;
  if (dataMap != null) {
    if (dataMap.Count > 0) {
      let firstMatch = null;
      const emr = dataMap.GetEnumerator();
      L1: while (emr.MoveNext()) {
        do {
          do {
            if (!(emr.MoveNext())) {
              break L1;
            }
            const cfg = emr.Current.Value;
          } while (cfg == null);
          const cfgScore = cfg.dwScore;
        } while (cfgScore !== score);
        const currVal = cfg.szCurLostPrivilege;
        const nextVal = cfg.szNextLostPrivilege;
        if (currVal != null) {
          if (currVal.length > 0) {
            return { found: true, currValue: currVal, nextValue: nextVal };
          }
        }
        firstMatch ?? (firstMatch = { found: true, currValue: currVal, nextValue: nextVal });
      }
      if (firstMatch != null) {
        return firstMatch;
      }
    }
  }
  bqlog.SGameLog.info("[SettlementSystem] ResComplaintInfo score={0} 无配置，使用默认配置", score);
  return { found: false, currValue: "1,6", nextValue: "1,8;2,1" };
}
class SettlementComplaintByVoiceBusinessLogic extends CBusinessLogicBase {
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    bqlog.SGameLog.info("[SettlementSystem] BusinessLogic DoStart -> 注册事件监听");
    appInstance.AddUIEventListener(-2026056371, this.OpenForm, this);
    appInstance.AddUIEventListener(1900370373, this.GM_OpenForm, this);
    appInstance.AddUIEventListener(1900370374, this.GM_CloseForm, this);
  }
  DoStop() {
    bqlog.SGameLog.info("[SettlementSystem] BusinessLogic DoStop -> 移除事件监听");
    appInstance.RemoveUIEventListener(-2026056371, this.OpenForm, this);
    appInstance.RemoveUIEventListener(1900370373, this.GM_OpenForm, this);
    appInstance.RemoveUIEventListener(1900370374, this.GM_CloseForm, this);
  }
  OpenForm(uiEvent) {
    const cachedInfo = N.SettlementSystem.GetCachedViolationPunishInfo?.();
    if (cachedInfo) {
      bqlog.SGameLog.info("[SettlementSystem] OpenForm using cached COMDT_ACNT_VIOLATION_PUNISH_INFO");
      const detailNum = cachedInfo.stAcntViolationDetailInfo.iViolationNum;
      const nextDetailNum = cachedInfo.stAcntViolationDetailInfo.iNextViolationNum;
      if (detailNum <= 0) {
        if (nextDetailNum <= 0) {
          bqlog.SGameLog.info("[SettlementSystem]   no detail items (cur={0}, next={1}), skip form", detailNum, nextDetailNum);
          N.SettlementSystem.GetInstance().ExcuteNextProcessWraper();
          return;
        }
      }
      const cellData = this.buildCellDataFromProtocol(cachedInfo);
      const startParam = { isGM: false, cellData: cellData };
      appInstance.StartLogic(SettlementComplaintByVoiceBusinessLogic.formLogicPath, startParam);
      return;
    }
    const decCreditAbUses = uiEvent.m_eventParams?.commonUInt32Param1 ?? (0);
    const decCreditHangUp = uiEvent.m_eventParams?.tag2 ?? (0);
    bqlog.SGameLog.info("[SettlementSystem] BusinessLogic OpenForm -> 收到事件");
    bqlog.SGameLog.info("[SettlementSystem]   decCreditAbUses={0}, decCreditHangUp={1}", decCreditAbUses, decCreditHangUp);
    var complaintType;
    var decCredit;
    if (decCreditHangUp > decCreditAbUses) {
      complaintType = 2;
      decCredit = decCreditHangUp;
    } else {
      complaintType = 1;
      decCredit = decCreditAbUses;
    }
    const punishConfig = getComplaintPunishConfig(decCredit);
    if (!punishConfig.found) {
      bqlog.SGameLog.info("[SettlementSystem]   no config for decCredit={0}, skip", decCredit);
      N.SettlementSystem.GetInstance().ExcuteNextProcessWraper();
      return;
    }
    const showTypeRaw = (complaintType === 2 ? N.SettlementSystem.SettlementComplaintHangUpLevel : N.SettlementSystem.SettlementComplaintVoiceLevel);
    let level = 1;
    switch (showTypeRaw) {
      case 3:
        level = 1;
        break;
      case 5:
        level = 2;
        break;
      case 6:
        level = 3;
        break;
      default:
        level = 1;
    }
    cellData = new SettlementComplaintByVoiceCellViewData();
    cellData.reportUid = BigInt(N.CRoleInfoManager.GetInstance().strMasterUUID);
    cellData.complaintResult = { reasonList: [1], curScore: 80, deductedScore: punishConfig.currValue, nextDeductedScore: punishConfig.nextValue, level: level };
    bqlog.SGameLog.info("[SettlementSystem]   level={0}, deductedScore={1}, nextDeductedScore={2}", level, punishConfig.currValue, punishConfig.nextValue);
    startParam = { isGM: false, cellData: cellData };
    appInstance.StartLogic(SettlementComplaintByVoiceBusinessLogic.formLogicPath, startParam);
  }
  buildCellDataFromProtocol(protocolData) {
    const detailInfo = protocolData.stAcntViolationDetailInfo;
    const level = Math.max(1, Math.min(3, protocolData.dwViolationLevel || (1)));
    bqlog.SGameLog.info("[SettlementSystem] buildCell diag: detailInfo={0}, astAcntList={1}, astNextList={2}, astViolationInfoList={3}, curNum={4}, nextNum={5}", !!detailInfo, !!(detailInfo && (detailInfo.astAcntViolationDetailList)), !!(detailInfo && (detailInfo.astNextAcntViolationDetailList)), !!protocolData.astViolationInfoList, (detailInfo ? detailInfo.iViolationNum : -1), (detailInfo ? detailInfo.iNextViolationNum : -1));
    const violationTypes = [];
    const typeNum = protocolData.iViolationInfoNum;
    const violationInfoList = protocolData.astViolationInfoList;
    if (violationInfoList != null) {
      for (let i = 0; i < typeNum; i++) {
        const item = violationInfoList.get_Item(i);
        if (item != null) {
          violationTypes.push(item.nViolationType);
        }
      }
    }
    const curPunishList = [];
    const curNum = detailInfo.iViolationNum;
    const curDetailList = detailInfo.astAcntViolationDetailList;
    if (curDetailList != null) {
      for (i = 0; i < curNum; i++) {
        const d = curDetailList.get_Item(i);
        if (d != null) {
          curPunishList.push({ violationScore: d.dwViolationScore, banChatTime: d.dwBanChatInbattleMinutes, banGameTime: d.dwBanPvpMinutes });
        }
      }
    }
    const nextPunishList = [];
    const nextNum = detailInfo.iNextViolationNum;
    const nextDetailList = detailInfo.astNextAcntViolationDetailList;
    if (nextDetailList != null) {
      for (i = 0; i < nextNum; i++) {
        d = nextDetailList.get_Item(i);
        if (d != null) {
          nextPunishList.push({ violationScore: d.dwViolationScore, banChatTime: d.dwBanChatInbattleMinutes, banGameTime: d.dwBanPvpMinutes });
        }
      }
    }
    let deductedScore = "";
    let nextDeductedScore = "";
    if (curPunishList.length > 0) {
      const firstCurScore = curPunishList[0].violationScore;
      const curConfig = getComplaintPunishConfig(firstCurScore);
      deductedScore = curConfig.currValue || ("");
      if (nextPunishList.length > 0) {
        const firstNextScore = nextPunishList[0].violationScore;
        const nextConfig = getComplaintPunishConfig(firstNextScore);
        nextDeductedScore = nextConfig.currValue || ("");
        bqlog.SGameLog.info("[SettlementSystem] buildCell next: score={0}, found={1}, text={2}", firstNextScore, nextConfig.found, nextDeductedScore);
      } else {
        nextDeductedScore = curConfig.nextValue || ("");
      }
      bqlog.SGameLog.info("[SettlementSystem] buildCell cur: score={0}, found={1}, curText={2}, nextText={3}", firstCurScore, curConfig.found, deductedScore, nextDeductedScore);
    }
    const cellData = new SettlementComplaintByVoiceCellViewData();
    cellData.reportUid = BigInt(N.CRoleInfoManager.GetInstance().strMasterUUID);
    cellData.complaintResult = { reasonList: violationTypes, curScore: 0, deductedScore: deductedScore, nextDeductedScore: nextDeductedScore, level: level, curPunishList: curPunishList, nextPunishList: nextPunishList, violationTypes: violationTypes, violationAccumulateScore: protocolData.dwViolationAccumulateScore, recentViolationTimes: detailInfo.dwRecentViolationTimes };
    return cellData;
  }
  GM_OpenForm(uiEvent) {
    const param1 = uiEvent.m_eventParams?.commonUInt32Param1 ?? (0);
    const isDirectDecCredit = (uiEvent.m_eventParams?.tag3 ?? (0)) === 1;
    var decCredit;
    var level;
    if (isDirectDecCredit) {
      decCredit = param1;
      level = 1;
    } else {
      const levelToPair = { 0: [2, 1], 1: [2, 1], 2: [3, 2], 3: [4, 3] };
      const pair = levelToPair[param1] ?? ([2, 1]);
      decCredit = pair[0];
      level = pair[1];
    }
    bqlog.SGameLog.info("[SettlementSystem][GM] GM_OpenForm from C# event, param1={0}, decCredit={1}, level={2}", param1, decCredit, level);
    SettlementComplaintByVoiceBusinessLogic.GM_OpenByDecCredit(decCredit, 80, [1, 2, 3], undefined, level);
  }
  GM_CloseForm(_uiEvent) {
    bqlog.SGameLog.info("[SettlementSystem][GM] GM_CloseForm from C# event");
    SettlementComplaintByVoiceBusinessLogic.GM_Close();
  }
  static GM_OpenByDecCredit(decCredit, curScore, reasonList, reportUid, level) {
    const punishConfig = getComplaintPunishConfig(decCredit);
    bqlog.SGameLog.info("[SettlementSystem][GM] GM_OpenByDecCredit decCredit={0}, level={1}, curr={2}, next={3}", decCredit, level, punishConfig.currValue, punishConfig.nextValue);
    if (SettlementComplaintByVoiceLogic.activeInstance) {
      bqlog.SGameLog.info("[SettlementSystem][GM] 已有界面打开，先关闭旧的");
      SettlementComplaintByVoiceLogic.activeInstance.Stop();
    }
    const cellData = new SettlementComplaintByVoiceCellViewData();
    if (N.CRoleInfoManager.GetInstance().hasMasterUUID) {
      bqlog.SGameLog.info("[SettlementSystem][GM] hasMasterUUID");
    }
    cellData.reportUid = reportUid ?? (BigInt(N.CRoleInfoManager.GetInstance().strMasterUUID));
    cellData.complaintResult = { reasonList: reasonList, curScore: curScore, deductedScore: punishConfig.currValue, nextDeductedScore: punishConfig.nextValue, level: level };
    const gmParam = { isGM: true, cellData: cellData };
    appInstance.StartLogic(SettlementComplaintByVoiceBusinessLogic.formLogicPath, gmParam);
    bqlog.SGameLog.info("[SettlementSystem][GM] Logic started with GM param uuid {} {}", cellData.reportUid, N.CRoleInfoManager.GetInstance().masterUUID);
  }
  static GM_Close() {
    bqlog.SGameLog.info("[SettlementSystem][GM] GM_Close");
    const instance = SettlementComplaintByVoiceLogic.activeInstance;
    if (instance) {
      instance.Stop();
      bqlog.SGameLog.info("[SettlementSystem][GM] 界面已关闭");
      return;
    }
    bqlog.SGameLog.info("[SettlementSystem][GM] 当前没有打开的界面");
  }
  static GM_ShowLevel1() {
    SettlementComplaintByVoiceBusinessLogic.GM_OpenByDecCredit(2, 86, [1], undefined, 1);
  }
  static GM_ShowLevel2() {
    SettlementComplaintByVoiceBusinessLogic.GM_OpenByDecCredit(2, 80, [1, 2], undefined, 2);
  }
  static GM_ShowLevel3() {
    SettlementComplaintByVoiceBusinessLogic.GM_OpenByDecCredit(3, 60, [1, 2, 3], undefined, 3);
  }
  static GM_ShowDecCredit_1_4() {
    SettlementComplaintByVoiceBusinessLogic.GM_OpenByDecCredit(4, 90, [1], undefined, 3);
  }
  static GM_ShowDecCredit_1_5() {
    SettlementComplaintByVoiceBusinessLogic.GM_OpenByDecCredit(5, 88, [1], undefined, 3);
  }
  static GM_ShowDecCredit_1_6() {
    SettlementComplaintByVoiceBusinessLogic.GM_OpenByDecCredit(6, 86, [1], undefined, 3);
  }
}
SettlementComplaintByVoiceBusinessLogic.formLogicPath = "InGamePath:JS/GameScripts/GameSystem/SettlementComplaintByVoice/SettlementComplaintByVoiceLogic.mjs";
let _default_ = SettlementComplaintByVoiceBusinessLogic;
export { _default_ as default };

