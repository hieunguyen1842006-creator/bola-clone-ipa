/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../Plugins/BqLog.mjs";
import { appInstance } from "../../../MainApp.mjs";
import CachableBinder from "../../Util/cachableBinder.mjs";

export function parseDeductedScore(deductedScore) {
  const segments = [];
  const parts = deductedScore.split(";");
  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) {
      continue;
    }
    const pair = trimmed.split(",");
    if (!(pair.length >= 2)) {
      continue;
    }
    segments.push({ punishType: Number(pair[0]), punishValue: Number(pair[1]) });
  }
  if (segments.length > 0) {
    return segments;
  }
  return [{ punishType: 1, punishValue: 0 }];
}
class SettlementComplaintByVoiceCellViewData {
  constructor() {
    this.reportUid = BigInt(0);
    this.headURL = "";
    this.showHeroID = 0;
    this.reportPlayerName = "";
    this.complaintResult = null;
  }
}
class SettlementComplaintByVoiceCellView extends CBusinessViewController {
  constructor() {
    this.refHeadItemCell = N.UI_BINDING;
    this.imageHero = N.UI_BINDING;
    this.text2Name = N.UI_BINDING;
    this.successReasonList = N.UI_BINDING;
    this.text2ComplaintTipsApologize = N.UI_BINDING;
    this.text2ComplaintTipsMarkPlayer = N.UI_BINDING;
    this.slider = N.UI_BINDING;
    this.textComplaintResultTitle = N.UI_BINDING;
    this.sealShowDelayTime = N.UI_BINDING;
    this.punishListThisTimeArr = N.UI_BINDING;
    this.punishListNextTimeArr = N.UI_BINDING;
    this.text2 = N.UI_BINDING;
    this.stateResult = N.UI_BINDING;
    this.resultNextTextState = N.UI_BINDING;
    this.m_sealTimerSeq = 0;
  }
  RefreshUI() {
    if (!this.m_data) {
      return;
    }
    SettlementComplaintByVoiceCellView.activeInstance = this;
    if (!this.m_data.complaintResult) {
      const selfUid = BigInt(N.CRoleInfoManager.GetInstance().strMasterUUID);
      this.m_data.reportUid = selfUid;
      this.m_data.complaintResult = { reasonList: [1, 2], curScore: 80, deductedScore: "1,6", nextDeductedScore: "1,8;2,1", level: 1 };
      bqlog.SGameLog.info("[SettlementSystem][CellView] 使用临时测试数据, selfUid={0}, level={1}", selfUid, this.m_data.complaintResult.level);
    }
    bqlog.SGameLog.info("[SettlementSystem][CellView] begin");
    if (this.text2ComplaintTipsApologize != null) {
      this.text2ComplaintTipsApologize.gameObject.CustomSetActive(false);
    }
    if (this.text2ComplaintTipsMarkPlayer != null) {
      this.text2ComplaintTipsMarkPlayer.gameObject.CustomSetActive(false);
    }
    this.InitHeadAndHero();
    this.UpdatePunishInfo();
    this.UpdateReasonInfo();
    this.ShowSeal();
  }
  InitHeadAndHero() {
    const data = this.m_data;
    if (!data) {
      return;
    }
    const complaintResult = data.complaintResult;
    const playerKda = N.SettlementSystem.GetPlayerKDAWithPlayerUUID(data.reportUid);
    if (playerKda != null) {
      bqlog.SGameLog.info("[SettlementSystem][CellView] InitHeadAndHero playerKda != null");
      let heroId = 0;
      let playerId = 0;
      let dimensionGender = 0;
      const heroKda = playerKda.GetSelfHeroKDA();
      if (heroKda != null) {
        heroId = heroKda.HeroId;
        playerId = heroKda.PlayerId;
      }
      const player = N.KyriosFramework.playerCenter.GetPlayerByUid(data.reportUid);
      if (player != null) {
        dimensionGender = player.GetDimensionGenderType();
      }
      N.CUICommonSystem.NewSetHeroItemImg(this.imageHero, heroId, 0, this.m_puertProxyView.m_belongedFormScript, N.enHeroHeadType.enBust, false, true, false, true, true, false, 0, dimensionGender);
      bqlog.SGameLog.info("[SettlementSystem][CellView] will SetHead=");
      const targetPlayer = N.KyriosFramework.playerCenter.GetPlayerByUid(data.reportUid);
      if (targetPlayer != null) {
        bqlog.SGameLog.info("[SettlementSystem][CellView] SetHead={0}", targetPlayer.HeadURL);
      }
      if (targetPlayer != null) {
        if (this.refHeadItemCell != null) {
          this.refHeadItemCell.SetHead(targetPlayer.HeadURL, 0, 0);
        }
      }
      this.text2Name.text = playerKda.PlayerName;
    } else {
      if (data.showHeroID !== 0) {
        bqlog.SGameLog.info("[SettlementSystem][CellView] InitHeadAndHero showHeroID={0}", data.showHeroID);
        N.CUICommonSystem.NewSetHeroItemImg(this.imageHero, data.showHeroID, 0, this.m_puertProxyView.m_belongedFormScript, N.enHeroHeadType.enBust);
        if (this.refHeadItemCell != null) {
          if (data.headURL) {
            this.refHeadItemCell.SetHead(data.headURL, 0, 0);
          }
        }
        this.text2Name.text = data.reportPlayerName ?? ("");
      } else {
        bqlog.SGameLog.error("[SettlementSystem][CellView] InitHeadAndHero no data, reportUid={0}", data.reportUid);
      }
    }
    if (complaintResult) {
      const punishLevel = complaintResult.level;
      const punishStr = N.CTextManager.instance.GetText(`ComplaintResultLevel${punishLevel}`);
      this.textComplaintResultTitle.text = N.CTextManager.instance.GetText("ComplaintResultLevelTitle{0}", punishStr);
      this.slider.value = 0.33 * punishLevel;
      bqlog.SGameLog.info("[SettlementSystem][CellView] LevelTitle: punishLevel={0}, slider={1}", punishLevel, this.slider.value);
      if (this.stateResult != null) {
        const stateName = (punishLevel === 1 ? "punishLevel2" : `punishLevel${punishLevel}`);
        this.stateResult.InvokeState(stateName);
        bqlog.SGameLog.info("[SettlementSystem][CellView] stateResult.InvokeState {0} (level={1})", stateName, punishLevel);
      }
    }
  }
  static ManualBindPunishItem(tsComponent) {
    const tsView = appInstance.GetTsView(tsComponent, true);
    if (tsView == null) {
      bqlog.SGameLog.error("[SettlementSystem] ManualBindPunishItem: GetTsView returned null");
      return;
    }
    const view = tsView;
    if (view.text2Cnt != null) {
      if (view.text2Type != null) {
        return;
      }
    }
    const transform = tsComponent.gameObject.transform;
    const text2CntTf = transform.Find("Text2Cnt");
    if (text2CntTf != null) {
      view.text2Cnt = text2CntTf.GetComponent(puerts.$typeof(N.Text2));
    }
    if (view.text2Cnt == null) {
      view.text2Cnt = tsComponent.gameObject.GetComponentInChildren(puerts.$typeof(N.Text2));
      const text2CntObj = SettlementComplaintByVoiceCellView.FindChildRecursive(transform, "Text2Cnt");
      if (text2CntObj != null) {
        view.text2Cnt = text2CntObj.GetComponent(puerts.$typeof(N.Text2));
      }
    }
    const text2TypeTf = transform.Find("Text2Type");
    if (text2TypeTf != null) {
      view.text2Type = text2TypeTf.GetComponent(puerts.$typeof(N.Text2));
    }
    if (view.text2Type == null) {
      const text2TypeObj = SettlementComplaintByVoiceCellView.FindChildRecursive(transform, "Text2Type");
      if (text2TypeObj != null) {
        view.text2Type = text2TypeObj.GetComponent(puerts.$typeof(N.Text2));
      }
    }
    const iconMarkTf = transform.Find("IconMark");
    if (iconMarkTf != null) {
      view.iconMark = iconMarkTf.gameObject;
    }
    if (view.iconMark == null) {
      const iconMarkObj = SettlementComplaintByVoiceCellView.FindChildRecursive(transform, "IconMark");
      if (iconMarkObj != null) {
        view.iconMark = iconMarkObj.gameObject;
      }
    }
    bqlog.SGameLog.info("[SettlementSystem] ManualBindPunishItem: text2Cnt={0}, text2Type={1}, iconMark={2}", (view.text2Cnt != null ? "OK" : "NULL"), (view.text2Type != null ? "OK" : "NULL"), (view.iconMark != null ? "OK" : "NULL"));
  }
  static FindChildRecursive(parent, childName) {
    for (let i = 0; i < parent.childCount; i++) {
      const child = parent.GetChild(i);
      if (child.name === childName) {
        return child;
      }
      const found = SettlementComplaintByVoiceCellView.FindChildRecursive(child, childName);
      if (found != null) {
        return found;
      }
    }
    return null;
  }
  static convertToPunishSegments(list) {
    const result = [];
    for (const item of list) {
      if (item.violationScore > 0) {
        result.push({ punishType: 1, punishValue: item.violationScore });
      }
      if (item.banChatTime > 0) {
        const hours = Math.max(1, Math.floor(item.banChatTime / 60));
        result.push({ punishType: 2, punishValue: hours });
      }
      if (!(item.banGameTime > 0)) {
        continue;
      }
      hours = Math.max(1, Math.floor(item.banGameTime / 60));
      result.push({ punishType: 3, punishValue: hours });
    }
    return result;
  }
  UpdatePunishInfo() {
    const complaintResult = this.m_data?.complaintResult;
    if (!complaintResult) {
      return;
    }
    const hasStructuredData = complaintResult.curPunishList != null && (complaintResult.curPunishList.length > 0);
    const thisTimeSegments = (hasStructuredData ? SettlementComplaintByVoiceCellView.convertToPunishSegments(complaintResult.curPunishList) : parseDeductedScore(complaintResult.deductedScore));
    const nextTimeSegments = SettlementComplaintByVoiceCellView.convertToPunishSegments(complaintResult.nextPunishList);
    bqlog.SGameLog.info("[SettlementSystem][CellView] UpdatePunishInfo hasStructuredData={0}, thisTimeCount={1}, nextTimeCount={2}", hasStructuredData, thisTimeSegments.length, nextTimeSegments.length);
    if (this.punishListThisTimeArr != null) {
      for (let i = 0; i < this.punishListThisTimeArr.Length; i++) {
        const target = this.punishListThisTimeArr.get_Item(i);
        if (target != null) {
          target.CustomSetActive(false);
        }
      }
      const thisTimeCount = thisTimeSegments.length;
      if (thisTimeCount <= 0) {
        return;
      }
      const thisTimeIndex = Math.min(thisTimeCount - 1, this.punishListThisTimeArr.Length - 1);
      const targetThisTime = this.punishListThisTimeArr.get_Item(thisTimeIndex);
      if (targetThisTime != null) {
        targetThisTime.CustomSetActive(true);
        const listThisTime = targetThisTime.GetComponent(puerts.$typeof(N.OLDSYS_CUIListScript));
        if (listThisTime != null) {
          listThisTime.gameObject.CustomSetActive(true);
          listThisTime.OnUIListElementCreated = function (ele) {
            if (ele == null) {
              return;
            }
            const tsComponent = ele.GetComponent(puerts.$typeof(N.CUITsComponent));
            if (tsComponent != null) {
              SettlementComplaintByVoiceCellView.ManualBindPunishItem(tsComponent);
              const index = ele.m_index;
              const segmentData = thisTimeSegments[index];
              bqlog.SGameLog.info("[SettlementSystem][CellView] thisTime element index={0}, punishType={1}, punishValue={2}", index, segmentData?.punishType, segmentData?.punishValue);
              appInstance.SetTsViewData(tsComponent, segmentData);
            }
          };
          listThisTime.SetElementAmount(thisTimeCount);
          bqlog.SGameLog.info("[SettlementSystem][CellView] UpdatePunishInfo listThisTime SetElementAmount={0}, level={1}", thisTimeCount, complaintResult.level);
        } else {
          bqlog.SGameLog.error("[SettlementSystem][CellView] UpdatePunishInfo listThisTime is null");
        }
      }
    }
    if (this.punishListNextTimeArr != null) {
      for (i = 0; i < this.punishListNextTimeArr.Length; i++) {
        target = this.punishListNextTimeArr.get_Item(i);
        if (target != null) {
          target.CustomSetActive(false);
        }
      }
      const nextTimeCount = nextTimeSegments.length;
      if (nextTimeCount <= 0) {
        return;
      }
      const nextTimeIndex = Math.min(nextTimeCount - 1, this.punishListNextTimeArr.Length - 1);
      const targetNextTime = this.punishListNextTimeArr.get_Item(nextTimeIndex);
      if (targetNextTime != null) {
        targetNextTime.CustomSetActive(true);
        const listNextTime = targetNextTime.GetComponent(puerts.$typeof(N.OLDSYS_CUIListScript));
        if (listNextTime != null) {
          listNextTime.gameObject.CustomSetActive(true);
          listNextTime.OnUIListElementCreated = function (ele) {
            if (ele == null) {
              return;
            }
            const tsComponent = ele.GetComponent(puerts.$typeof(N.CUITsComponent));
            if (tsComponent != null) {
              SettlementComplaintByVoiceCellView.ManualBindPunishItem(tsComponent);
              const index = ele.m_index;
              const segmentData = nextTimeSegments[index];
              bqlog.SGameLog.info("[SettlementSystem][CellView] nextTime element index={0}, punishType={1}, punishValue={2}", index, segmentData?.punishType, segmentData?.punishValue);
              appInstance.SetTsViewData(tsComponent, segmentData);
            }
          };
          listNextTime.SetElementAmount(nextTimeCount);
          bqlog.SGameLog.info("[SettlementSystem][CellView] UpdatePunishInfo listNextTime SetElementAmount={0}", nextTimeCount);
        }
      }
    }
  }
  ShowSeal() {
    const complaintResult = this.m_data?.complaintResult;
    if (!complaintResult) {
      return;
    }
    const playAnimDebug = this.m_puertProxyView.GetComponent(puerts.$typeof(N.PlayAnimationDebug));
    if (playAnimDebug != null) {
      const index = (complaintResult.level > 0 ? complaintResult.level - 1 : 0);
      const animName = `Form_ComplaintByOneClick_PanelResult_Seal${index}`;
      const delayMs = this.sealShowDelayTime;
      bqlog.SGameLog.info("[SettlementSystem][CellView] ShowSeal will play after {0}ms, animName={1}", delayMs, animName);
      N.CTimerManager.GetInstance().RemoveTimer(this.m_sealTimerSeq);
      this.m_sealTimerSeq = N.CTimerManager.GetInstance().AddTimer(delayMs, 1, CachableBinder.bind(function () {
        playAnimDebug.PlayAnimation(animName);
        bqlog.SGameLog.info("[SettlementSystem][CellView] ShowSeal PlayAnimationDebug.PlayAnimation animName={0}", animName);
      }, this));
      return;
    }
    bqlog.SGameLog.error("[SettlementSystem][CellView] ShowSeal: PlayAnimationDebug component not found");
  }
  PlayExitAnimation() {
    const playAnimDebug = this.m_puertProxyView.GetComponent(puerts.$typeof(N.PlayAnimationDebug));
    if (playAnimDebug != null) {
      const animName = "Form_ComplaintByOneClick_PanelResult_Exit";
      playAnimDebug.PlayAnimation(animName);
      bqlog.SGameLog.info("[SettlementSystem][CellView] PlayExitAnimation animName={0}", animName);
      return;
    }
    bqlog.SGameLog.error("[SettlementSystem][CellView] PlayExitAnimation: PlayAnimationDebug component not found");
  }
  UpdateReasonInfo() {
    const complaintResult = this.m_data?.complaintResult;
    if (!complaintResult?.reasonList || (complaintResult.reasonList.length === 0)) {
      return;
    }
    const reasonCount = Math.min(complaintResult.reasonList.length, SettlementComplaintByVoiceCellView.MAX_REASON_COUNT);
    bqlog.SGameLog.info("[SettlementSystem][CellView] UpdateReasonInfo level={0}, reasonCount={1}", complaintResult.level, reasonCount);
    const listScript = this.successReasonList.GetComponent(puerts.$typeof(N.OLDSYS_CUIListScript));
    if (listScript == null) {
      bqlog.SGameLog.error("[SettlementSystem][CellView] successReasonList 上未找到 CUIListScript");
      return;
    }
    const successInfoNode = this.successReasonList.transform.parent;
    if (successInfoNode != null) {
      successInfoNode.gameObject.CustomSetActive(true);
      bqlog.SGameLog.info("[SettlementSystem][CellView] ComplaintSuccessInfo activated, childCount={0}", listScript.transform.childCount);
    }
    const reasonList = complaintResult.reasonList;
    listScript.gameObject.CustomSetActive(true);
    listScript.OnUIListElementCreated = function (ele) {
      if (ele == null) {
        return;
      }
      const eleTransform = ele.gameObject.transform;
      for (let ci = 0; ci < eleTransform.childCount; ci++) {
        eleTransform.GetChild(ci).gameObject.CustomSetActive(ci === 1);
      }
      const index = ele.m_index;
      const reason = reasonList[index];
      const reasonResource = SettlementComplaintByVoiceCellView.GetReasonResource(reason);
      bqlog.SGameLog.info("[SettlementSystem][CellView] reason element index={0}, reason={1}, resource={2}, icon={3}", index, reason, (reasonResource != null ? reasonResource.szText : "NULL"), (reasonResource != null ? reasonResource.szIcon : "NULL"));
      if (reasonResource) {
        const textComp = ele.gameObject.GetComponentInChildren(puerts.$typeof(N.Text2));
        if (textComp != null) {
          if (reasonResource.szText) {
            textComp.text = N.CTextManager.instance.GetText(reasonResource.szText);
          }
        }
        this.SetReasonIcon(ele, reasonResource.szIcon);
      }
    };
    listScript.SetElementAmount(reasonCount);
  }
  SetReasonIcon(ele, szIcon) {
    if (!szIcon) {
      bqlog.SGameLog.info("[SettlementSystem][CellView] SetReasonIcon skipped: szIcon empty");
      return;
    }
    const spritePath = SettlementComplaintByVoiceCellView.REASON_ICON_PATH + szIcon;
    const formScript = this.m_puertProxyView.m_belongedFormScript;
    const rootTf = ele.gameObject.transform;
    for (const nodeName of ["Icon", "TopIcon", "BottomIcon"]) {
      const iconTf = SettlementComplaintByVoiceCellView.FindChildRecursive(rootTf, nodeName);
      if (iconTf == null) {
        continue;
      }
      const iconImage = iconTf.GetComponent(puerts.$typeof(U.UI.Image));
      if (iconImage == null) {
        continue;
      }
      try {
        N.CUIUtility.SetImageSprite(iconImage, spritePath, formScript);
        if (nodeName === "Icon") {
          SettlementComplaintByVoiceCellView.FixIconRectTransform(iconTf);
        }
        bqlog.SGameLog.info("[SettlementSystem][CellView] SetReasonIcon {0} path={1}", nodeName, spritePath);
      } catch (e) {
        bqlog.SGameLog.error("[SettlementSystem][CellView] SetReasonIcon {0} failed: {1}", nodeName, String(e));
      }
    }
  }
  static FixIconRectTransform(iconTf) {
    const rectComp = iconTf.GetComponent(puerts.$typeof(U.RectTransform));
    if (rectComp == null) {
      bqlog.SGameLog.error("[SettlementSystem][CellView] FixIconRectTransform: RectTransform not found");
      return;
    }
    rectComp.anchorMin = new U.Vector2(0.5, 0.5);
    rectComp.anchorMax = new U.Vector2(0.5, 0.5);
    rectComp.localPosition = new U.Vector3(0, 0, 0);
    const height = rectComp.rect.height;
    rectComp.sizeDelta = new U.Vector2(height, height);
    bqlog.SGameLog.info("[SettlementSystem][CellView] FixIconRectTransform size={0}x{0}", height);
  }
  static GetReasonResource(reason) {
    if (!SettlementComplaintByVoiceCellView.reasonTextDicInitDone) {
      SettlementComplaintByVoiceCellView.reasonTextDicInitDone = true;
      const textDic = new Map();
      const iconDic = new Map();
      const tableMgr = N.GameDataMgr.tableManager;
      const mappingDataMap = tableMgr.violationMappingConfDatabin;
      if (mappingDataMap != null) {
        if (mappingDataMap.Count > 0) {
          const emr = mappingDataMap.GetEnumerator();
          L1: while (emr.MoveNext()) {
            do {
              if (!(emr.MoveNext())) {
                break L1;
              }
              const cfg = emr.Current.Value;
            } while (cfg == null);
            const mappingType = cfg.dwViolationMappingType;
            const showName = cfg.szViolationShowName;
            if (mappingType != null) {
              if (mappingType !== 0) {
                if (showName != null) {
                  if (showName.length > 0) {
                    textDic.set(mappingType, showName);
                  }
                } else {
                  if (showName == null) {
                    continue;
                  }
                  bqlog.SGameLog.info("[SettlementSystem][GetReasonResource] skipped type={0}, nameIsEmpty={1}", mappingType, showName.length === 0);
                }
              }
            } else {
              if (showName == null) {
                continue;
              }
              bqlog.SGameLog.info("[SettlementSystem][GetReasonResource] skipped type={0}, nameIsEmpty={1}", mappingType, showName.length === 0);
            }
            const iconName = cfg.szViolationIcon;
            if (!(mappingType != null)) {
              continue;
            }
            if (!(mappingType !== 0)) {
              continue;
            }
            if (!(iconName != null)) {
              continue;
            }
            if (!(iconName.length > 0)) {
              continue;
            }
            iconDic.set(mappingType, iconName);
          }
        }
      }
      SettlementComplaintByVoiceCellView.reasonTextDic = textDic;
      SettlementComplaintByVoiceCellView.reasonIconDic = iconDic;
      bqlog.SGameLog.info("[SettlementSystem][GetReasonResource] violationMappingConfDic built, textCount={0} iconCount={1} oldCount={2}", textDic.size, iconDic.size, mappingDataMap.Count);
    }
    showName = SettlementComplaintByVoiceCellView.reasonTextDic?.get(reason);
    if (showName == null) {
      return null;
    }
    return { dwComplaintReason: reason, szText: showName, szIcon: SettlementComplaintByVoiceCellView.reasonIconDic?.get(reason) ?? ("") };
  }
}
SettlementComplaintByVoiceCellView.activeInstance = null;
SettlementComplaintByVoiceCellView.MAX_REASON_COUNT = 4;
SettlementComplaintByVoiceCellView.reasonTextDic = null;
SettlementComplaintByVoiceCellView.reasonIconDic = null;
SettlementComplaintByVoiceCellView.reasonTextDicInitDone = false;
SettlementComplaintByVoiceCellView.REASON_ICON_PATH = "UGUI/Form/System/Player/PlayerReport/";
let _default_ = SettlementComplaintByVoiceCellView;
export { SettlementComplaintByVoiceCellViewData };
export { _default_ as default };

