/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import SettlementLuckyDrawView from "./SettlementLuckyDrawView.mjs";
import { Card } from "./SettlementLuckyDrawView.mjs";
import { enCardSource } from "./SettlementLuckyDrawView.mjs";
import { enSettlementLuckyDrawStep } from "./SettlementLuckyDrawView.mjs";
import { LotteryData } from "./SettlementLuckyDrawView.mjs";
import { SettlementLuckyDrawViewData } from "./SettlementLuckyDrawView.mjs";
import { appInstance } from "../../../MainApp.mjs";
import { bqlog } from "../../../Plugins/BqLog.mjs";

class SettlementLuckyDrawLogic extends CFormLogic {
  constructor() {
    this.viewData = new SettlementLuckyDrawViewData();
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/System/SettlementLuckyDraw/Form_SettlementLuckyDraw.prefab";
  }
  SetView(cmp) {
    return new SettlementLuckyDrawView(cmp);
  }
  OnEnter() {
    try {
      this.BuildData();
    } catch (e) {
      bqlog.SGameLog.error("[SettlementLuckyDraw] BuildData error: {0}", e);
      N.SettlementSystem.GetInstance().ExcuteNextProcessWraper();
      this.Stop();
    }
    this.m_view.SetData(this.viewData);
    this.OnRegisterEvent();
    N.CSoundManager.GetInstance().PostUIEvent("Play_B54_SJWF_DuoBao_out_Reward_nomal_Loop");
  }
  OnLeave() {
    N.CSoundManager.GetInstance().PostUIEvent("Stop_B54_SJWF_DuoBao_out_Reward_nomal_Loop");
    this.OnUnregisterEvent();
  }
  OnRegisterEvent() {
    appInstance.AddUIEventListener(1132666913, this.OnNextStepClick, this);
    appInstance.AddUIEventListener(1101133838, this.OnShareClick, this);
    appInstance.AddUIEventListener(957017568, this.OnSkipVideoClick, this);
    appInstance.AddUIEventListener(972425717, this.OnStep1AniEnd, this);
    appInstance.AddUIEventListener(1371187919, this.OnGm, this);
  }
  OnUnregisterEvent() {
    appInstance.RemoveUIEventListener(1132666913, this.OnNextStepClick, this);
    appInstance.RemoveUIEventListener(1101133838, this.OnShareClick, this);
    appInstance.RemoveUIEventListener(957017568, this.OnSkipVideoClick, this);
    appInstance.RemoveUIEventListener(1371187919, this.OnGm, this);
  }
  BuildData() {
    const selfTeamPlayers = this.GetSelfTeamPlayers();
    let hostPlayerIndex = -1;
    for (let i = 0; i < selfTeamPlayers.length; i++) {
      const player = selfTeamPlayers[i];
      if (player.PlayerId === N.SettlementSystem.instance.CacheHostPlayerId) {
        hostPlayerIndex = i;
      }
      this.viewData.lotteryDataArray.push(this.ToPlayerData(player, i, selfTeamPlayers));
    }
    if (hostPlayerIndex !== -1) {
      const hostPlayer = this.viewData.lotteryDataArray.splice(hostPlayerIndex, 1)[0];
      const midIndex = Math.floor(selfTeamPlayers.length / 2);
      this.viewData.lotteryDataArray.splice(midIndex, 0, hostPlayer);
    } else {
      bqlog.SGameLog.warning("[SettlementLuckyDraw] hostPlayer is null");
    }
    this.viewData.step = enSettlementLuckyDrawStep.step1;
    this.viewData.isActing = N.KyriosFramework.KdaMgr.statistics.treasureHuntLottery.bIsActing !== 0;
  }
  GetSelfTeamPlayers() {
    const hostCamp = N.SettlementSystem.instance.CacheHostCamp;
    const selfTeamPlayers = N.KyriosFramework.playerCenter.GetAllCampPlayers(hostCamp);
    const selfTeamPlayersArray = [];
    for (let i = 0; i < selfTeamPlayers.Count; i++) {
      selfTeamPlayersArray.push(selfTeamPlayers.get_Item(i));
    }
    return selfTeamPlayersArray;
  }
  ToPlayerData(playerData, index, teamPlayer) {
    const lotteryData = new LotteryData();
    lotteryData.playerData = playerData;
    lotteryData.isHost = playerData.PlayerId === N.SettlementSystem.instance.CacheHostPlayerId;
    const {treasureHuntLottery} = N.KyriosFramework.KdaMgr.statistics;
    for (let i = 0; i < treasureHuntLottery.iAcntNum; i++) {
      if (!(i < treasureHuntLottery.astAcntLotteryInfo.Length)) {
        break;
      }
      const acntLotteryInfo = treasureHuntLottery.astAcntLotteryInfo.get_Item(i);
      if (acntLotteryInfo.stAcntUniq.ullUid === playerData.PlayerUId) {
        lotteryData.serverRewardData = acntLotteryInfo.stRewardData;
        break;
      }
    }
    if (lotteryData.serverRewardData === null) {
      bqlog.SGameLog.error("[SettlementLuckyDraw] 没有找到玩家奖励数据: uid = {0}", playerData.PlayerUId);
      return lotteryData;
    }
    lotteryData.coinCompensateNumber = lotteryData.serverRewardData.dwCompensateToken;
    lotteryData.coinTotalNumber = lotteryData.serverRewardData.dwTokenCnt + lotteryData.coinCompensateNumber;
    lotteryData.coinId = lotteryData.serverRewardData.dwTokenID;
    for (i = 0; i < lotteryData.serverRewardData.bChestNum; i++) {
      const reward = lotteryData.serverRewardData.astChestReward.get_Item(i);
      lotteryData.coinTotalNumber = lotteryData.coinTotalNumber + reward.dwTokenValue;
      const card = new Card();
      card.coinValue = reward.dwTokenValue;
      if (reward.bIsFromCopy === 1) {
        card.source = enCardSource.copy;
        teamPlayer.forEach(function (player) {
          if (player.PlayerId === reward.dwSourceObjId) {
            card.copyPlayer = player;
            return;
          }
        });
      } else {
        card.source = enCardSource.lottery;
      }
      card.itemId = reward.dwItemID;
      const config = this.GetConfig(card.itemId);
      if (config === null) {
        continue;
      }
      card.iconKey = config.szIconID;
      card.name = config.szName;
      if (reward.dwDropType === N.ResDataMacros.RES_TREASURE_RANDOM_TYPE_SP_CHEST) {
        lotteryData.flashcard.push(card);
      } else {
        lotteryData.ssr.push(card);
      }
    }
    return lotteryData;
  }
  GetConfig(itemId) {
    const emr = N.GameDataMgr.ResTreasureRandomConfigDatabin.GetEnumerator();
    if (emr.MoveNext()) {
      return emr.Current.Value;
    }
    return null;
  }
  OnNextStepClick(_uiEvent) {
    this.NextStep();
  }
  OnSkipVideoClick(_uiEvent) {
    this.m_view.ShowSkipVideoPage();
  }
  OnStep1AniEnd(_uiEvent) {
    this.m_view.ShowSkipVideoPage();
  }
  NextStep() {
    this.viewData.step = this.viewData.step + 1;
    if (this.viewData.step >= enSettlementLuckyDrawStep.over) {
      N.SettlementSystem.GetInstance().ExcuteNextProcessWraper();
      this.Stop();
      return;
    }
    this.m_view.SetData(this.viewData);
  }
  OnShareClick(_uiEvent) {
    this.m_view.ShareUI(true);
    N.ShareSys.instance.BeginImageCaptureByTexture2D(this.m_view.m_puertProxyView.transform.Find("Center").gameObject, function (filename) {
      this.m_view.ShareUI(false);
      const content = CSharp.System.Array.CreateInstance(puerts.$typeof(CSharp.System.String), 2);
      if (this.m_view.IsShowFestivalUI()) {
        content.set_Item(0, N.CTextManager.instance.GetText("SettlementLuckyDraw_ShareContent_Acting1"));
        const selfData = this.m_view.GetSelfLotteryData();
        if (selfData) {
          if (selfData.flashcard.length > 0) {
            content.set_Item(1, N.CTextManager.instance.GetText("SettlementLuckyDraw_ShareContent_Acting2", N.CTextManager.instance.GetText("SettlementLuckyDraw_Flashcard")));
          } else {
            if (selfData.ssr.length > 0) {
              content.set_Item(1, N.CTextManager.instance.GetText("SettlementLuckyDraw_ShareContent_Acting2", N.CTextManager.instance.GetText("SettlementLuckyDraw_SSR")));
            } else {
              if (selfData.coinTotalNumber > 0) {
                content.set_Item(1, N.CTextManager.instance.GetText("SettlementLuckyDraw_ShareContent_Acting2", N.CTextManager.instance.GetText("SettlementLuckyDraw_Coin")));
                content.set_Item(0, N.CTextManager.instance.GetText("SettlementLuckyDraw_ShareContent1"));
                selfData = this.m_view.GetSelfLotteryData();
                if (selfData) {
                  if (selfData.flashcard.length > 0) {
                    content.set_Item(1, N.CTextManager.instance.GetText("SettlementLuckyDraw_ShareContent2", N.CTextManager.instance.GetText("SettlementLuckyDraw_Flashcard")));
                  } else {
                    if (selfData.ssr.length > 0) {
                      content.set_Item(1, N.CTextManager.instance.GetText("SettlementLuckyDraw_ShareContent2", N.CTextManager.instance.GetText("SettlementLuckyDraw_SSR")));
                    } else {
                      if (selfData.coinTotalNumber > 0) {
                        content.set_Item(1, N.CTextManager.instance.GetText("SettlementLuckyDraw_ShareContent2", N.CTextManager.instance.GetText("SettlementLuckyDraw_Coin")));
                      }
                    }
                  }
                }
              }
            }
          }
        }
      } else {
        content.set_Item(0, N.CTextManager.instance.GetText("SettlementLuckyDraw_ShareContent1"));
        selfData = this.m_view.GetSelfLotteryData();
        if (selfData) {
          if (selfData.flashcard.length > 0) {
            content.set_Item(1, N.CTextManager.instance.GetText("SettlementLuckyDraw_ShareContent2", N.CTextManager.instance.GetText("SettlementLuckyDraw_Flashcard")));
          } else {
            if (selfData.ssr.length > 0) {
              content.set_Item(1, N.CTextManager.instance.GetText("SettlementLuckyDraw_ShareContent2", N.CTextManager.instance.GetText("SettlementLuckyDraw_SSR")));
            } else {
              if (selfData.coinTotalNumber > 0) {
                content.set_Item(1, N.CTextManager.instance.GetText("SettlementLuckyDraw_ShareContent2", N.CTextManager.instance.GetText("SettlementLuckyDraw_Coin")));
              }
            }
          }
        }
      }
      N.ShareSys.instance.OpenShareSettlementLuckyDrawForm(filename, content);
    });
  }
  OnGm(uiEvent) {
    const param = uiEvent.m_eventParams.tag;
    if (param === 1) {
      this.viewData.lotteryDataArray.forEach(function (data) {
        data.isHost = false;
        if ((data.flashcard.length + data.ssr.length) > 0) {
          data.isHost = true;
        }
      });
      this.viewData.step = enSettlementLuckyDrawStep.step1;
      this.m_view.SetData(this.viewData);
      return;
    }
    if (param === 2) {
      this.viewData.lotteryDataArray.forEach(function (data) {
        data.isHost = false;
        if ((data.flashcard.length + data.ssr.length) === 0) {
          data.isHost = true;
        }
      });
      this.viewData.step = enSettlementLuckyDrawStep.step1;
      this.m_view.SetData(this.viewData);
    }
  }
}
export { SettlementLuckyDrawLogic as default };

