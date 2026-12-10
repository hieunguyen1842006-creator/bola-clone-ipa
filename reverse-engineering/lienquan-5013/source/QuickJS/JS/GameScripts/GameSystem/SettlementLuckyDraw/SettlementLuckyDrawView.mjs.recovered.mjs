/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../Plugins/BqLog.mjs";

var enSettlementLuckyDrawStep;
var enUIComponentWidgets_teamResultListElement;
var enUIComponentWidgets_selfRewardListElement;
var enCardSource;
(function (enSettlementLuckyDrawStep) {
  enSettlementLuckyDrawStep.none = 0;
  enSettlementLuckyDrawStep[0] = "none";
  enSettlementLuckyDrawStep.step1 = 1;
  enSettlementLuckyDrawStep[1] = "step1";
  enSettlementLuckyDrawStep.step2 = 2;
  enSettlementLuckyDrawStep[2] = "step2";
  enSettlementLuckyDrawStep.over = 3;
  enSettlementLuckyDrawStep[3] = "over";
})(enSettlementLuckyDrawStep || (enSettlementLuckyDrawStep = {}));
(function (enUIComponentWidgets_teamResultListElement) {
  enUIComponentWidgets_teamResultListElement.EN_icon_0 = 0;
  enUIComponentWidgets_teamResultListElement[0] = "EN_icon_0";
  enUIComponentWidgets_teamResultListElement.EN_name_1 = 1;
  enUIComponentWidgets_teamResultListElement[1] = "EN_name_1";
  enUIComponentWidgets_teamResultListElement.EN_flashcard_2 = 2;
  enUIComponentWidgets_teamResultListElement[2] = "EN_flashcard_2";
  enUIComponentWidgets_teamResultListElement.EN_ssr_3 = 3;
  enUIComponentWidgets_teamResultListElement[3] = "EN_ssr_3";
  enUIComponentWidgets_teamResultListElement.EN_coin_4 = 4;
  enUIComponentWidgets_teamResultListElement[4] = "EN_coin_4";
  enUIComponentWidgets_teamResultListElement.EN_CardBg1_5 = 5;
  enUIComponentWidgets_teamResultListElement[5] = "EN_CardBg1_5";
  enUIComponentWidgets_teamResultListElement.EN_CardBg2_6 = 6;
  enUIComponentWidgets_teamResultListElement[6] = "EN_CardBg2_6";
  enUIComponentWidgets_teamResultListElement.EN_CardBg3_7 = 7;
  enUIComponentWidgets_teamResultListElement[7] = "EN_CardBg3_7";
  enUIComponentWidgets_teamResultListElement.EN_coinImg_8 = 8;
  enUIComponentWidgets_teamResultListElement[8] = "EN_coinImg_8";
  enUIComponentWidgets_teamResultListElement.EN_flashIcon_9 = 9;
  enUIComponentWidgets_teamResultListElement[9] = "EN_flashIcon_9";
  enUIComponentWidgets_teamResultListElement.EN_ssrIcon_10 = 10;
  enUIComponentWidgets_teamResultListElement[10] = "EN_ssrIcon_10";
})(enUIComponentWidgets_teamResultListElement || (enUIComponentWidgets_teamResultListElement = {}));
(function (enUIComponentWidgets_selfRewardListElement) {
  enUIComponentWidgets_selfRewardListElement.EN_flashcard_0 = 0;
  enUIComponentWidgets_selfRewardListElement[0] = "EN_flashcard_0";
  enUIComponentWidgets_selfRewardListElement.EN_ssr_1 = 1;
  enUIComponentWidgets_selfRewardListElement[1] = "EN_ssr_1";
  enUIComponentWidgets_selfRewardListElement.EN_coin_2 = 2;
  enUIComponentWidgets_selfRewardListElement[2] = "EN_coin_2";
  enUIComponentWidgets_selfRewardListElement.EN_CardBg1_3 = 3;
  enUIComponentWidgets_selfRewardListElement[3] = "EN_CardBg1_3";
  enUIComponentWidgets_selfRewardListElement.EN_CardBg2_4 = 4;
  enUIComponentWidgets_selfRewardListElement[4] = "EN_CardBg2_4";
  enUIComponentWidgets_selfRewardListElement.EN_CardBg3_5 = 5;
  enUIComponentWidgets_selfRewardListElement[5] = "EN_CardBg3_5";
  enUIComponentWidgets_selfRewardListElement.EN_Bg1_6 = 6;
  enUIComponentWidgets_selfRewardListElement[6] = "EN_Bg1_6";
  enUIComponentWidgets_selfRewardListElement.EN_Bg2_7 = 7;
  enUIComponentWidgets_selfRewardListElement[7] = "EN_Bg2_7";
  enUIComponentWidgets_selfRewardListElement.EN_Bg3_8 = 8;
  enUIComponentWidgets_selfRewardListElement[8] = "EN_Bg3_8";
  enUIComponentWidgets_selfRewardListElement.EN_CardFrame1_9 = 9;
  enUIComponentWidgets_selfRewardListElement[9] = "EN_CardFrame1_9";
  enUIComponentWidgets_selfRewardListElement.EN_CardFrame2_10 = 10;
  enUIComponentWidgets_selfRewardListElement[10] = "EN_CardFrame2_10";
  enUIComponentWidgets_selfRewardListElement.EN_name_11 = 11;
  enUIComponentWidgets_selfRewardListElement[11] = "EN_name_11";
})(enUIComponentWidgets_selfRewardListElement || (enUIComponentWidgets_selfRewardListElement = {}));
(function (enCardSource) {
  enCardSource.none = 0;
  enCardSource[0] = "none";
  enCardSource.lottery = 0;
  enCardSource[0] = "lottery";
  enCardSource.copy = 1;
  enCardSource[1] = "copy";
})(enCardSource || (enCardSource = {}));
class Card {
  constructor() {
    this.source = enCardSource.none;
    this.copyPlayer = null;
    this.itemId = 0;
    this.iconKey = "";
    this.coinValue = 0;
    this.name = "";
  }
}
class LotteryData {
  constructor() {
    this.playerData = null;
    this.serverRewardData = null;
    this.isHost = false;
    this.flashcard = [];
    this.ssr = [];
    this.coinTotalNumber = 0;
    this.coinCompensateNumber = 0;
    this.coinId = 0;
  }
}
class SettlementLuckyDrawViewData {
  constructor() {
    this.lotteryDataArray = new Array();
    this.step = enSettlementLuckyDrawStep.none;
    this.isActing = false;
  }
}
class SettlementLuckyDrawView extends CBusinessViewController {
  constructor() {
    this.nextStepBtn = N.UI_BINDING;
    this.teamResultList = N.UI_BINDING;
    this.teamResult = N.UI_BINDING;
    this.selfReward = N.UI_BINDING;
    this.selfRewardList = N.UI_BINDING;
    this.share = N.UI_BINDING;
    this.lotteryDraw = N.UI_BINDING;
    this.skip = N.UI_BINDING;
    this.title1 = N.UI_BINDING;
    this.title2 = N.UI_BINDING;
    this.titleSubText = N.UI_BINDING;
    this.title1Text = N.UI_BINDING;
    this.title2Text = N.UI_BINDING;
    this.centerAni = N.UI_BINDING;
    this.baodian1 = N.UI_BINDING;
    this.baodian2 = N.UI_BINDING;
    this.mp4 = N.UI_BINDING;
    this.selfRewardAniName = null;
  }
  DoBusinessOpen() {
    this.teamResultList.RegisterMethodUnique(N.enListEventType.ElementEnable, this.OnTeamResultItemEnable.bind(this));
    this.selfRewardList.RegisterMethodUnique(N.enListEventType.ElementEnable, this.OnSelfRewardItemEnable.bind(this));
  }
  RefreshUI() {
    if (!this.m_data) {
      return;
    }
    this.share.gameObject.CustomSetActive(false);
    if (this.m_data.step === enSettlementLuckyDrawStep.step1) {
      this.lotteryDraw.gameObject.CustomSetActive(true);
      this.skip.gameObject.CustomSetActive(true);
      this.nextStepBtn.gameObject.CustomSetActive(false);
      this.selfReward.gameObject.CustomSetActive(true);
      this.centerAni.SetAnimationUIEvent(N.enAnimationEventType.AnimationEnd, 972425717);
      const selfData = this.GetSelfLotteryData();
      if (selfData) {
        this.selfRewardList.SetElementAmount(selfData.flashcard.length + selfData.ssr.length + 1);
        if ((selfData.flashcard.length + selfData.ssr.length) === 0) {
          this.baodian1.gameObject.CustomSetActive(true);
          this.baodian2.gameObject.CustomSetActive(false);
        } else {
          this.baodian1.gameObject.CustomSetActive(false);
          this.baodian2.gameObject.CustomSetActive(true);
        }
        if (N.CUICommonSystem.GetCurrentDeviceIsLow()) {
          this.ShowSkipVideoPage();
        } else {
          const settings = CSharp.System.Array.CreateInstance(puerts.$typeof(N.VideoClipPlaySetting), 1);
          const setting = new N.VideoClipPlaySetting();
          setting.m_playCount = 1;
          if ((selfData.flashcard.length + selfData.ssr.length) === 0) {
            this.selfRewardAniName = "anim_SJWF_cardShow01";
            setting.m_url = "SettlementLuckyDraw/video.mp4";
          } else {
            this.selfRewardAniName = "anim_SJWF_cardShow02";
            setting.m_url = "SettlementLuckyDraw/video1.mp4";
          }
          this.centerAni.PlayAnimation(this.selfRewardAniName, true, true);
          settings.set_Item(0, setting);
          this.mp4.SetVideoPlaySettings(settings);
          this.mp4.Play();
          this.lotteryDraw.gameObject.CustomSetActive(false);
          this.skip.gameObject.CustomSetActive(false);
          this.nextStepBtn.gameObject.CustomSetActive(true);
          this.selfReward.gameObject.CustomSetActive(false);
        }
      }
    } else {
      this.lotteryDraw.gameObject.CustomSetActive(false);
      this.skip.gameObject.CustomSetActive(false);
      this.nextStepBtn.gameObject.CustomSetActive(true);
      this.selfReward.gameObject.CustomSetActive(false);
    }
    if (this.m_data.step === enSettlementLuckyDrawStep.step2) {
      this.teamResult.gameObject.CustomSetActive(true);
      this.teamResultList.SetElementAmount(this.m_data.lotteryDataArray.length);
      if (!N.CUICommonSystem.GetCurrentDeviceIsLow()) {
        this.centerAni.PlayAnimation("Form_SettlementLuckyDraw", true);
        this.teamResult.gameObject.CustomSetActive(false);
      }
    } else {
      this.teamResult.gameObject.CustomSetActive(false);
    }
    this.UpdateTitle();
  }
  UpdateTitle() {
    this.title1.gameObject.CustomSetActive(false);
    this.title2.gameObject.CustomSetActive(false);
    this.titleSubText.gameObject.CustomSetActive(false);
    if (this.m_data.step === enSettlementLuckyDrawStep.none) {
      return;
    }
    if (this.IsShowFestivalUI()) {
      this.title2.gameObject.CustomSetActive(true);
      if (this.m_data.step === enSettlementLuckyDrawStep.step1) {
        this.titleSubText.gameObject.CustomSetActive(true);
        N.CUICommonSystem.SetTextContentByKey(this.title2Text.gameObject, "SettlementLuckyDraw_title_legendDay");
        const [lotteryNumber, copyPlayer] = this.GetSelfRewardSource(this.GetSelfLotteryData());
        if (lotteryNumber === 1) {
          if (copyPlayer.length === 0) {
            const playerNum = this.GetPlayerNumByCopySelfReward();
            if (playerNum !== 0) {
              N.CUICommonSystem.SetTextContentByKey(this.titleSubText.gameObject, "SettlementLuckyDraw_subTitle_legendDay_1", playerNum);
              return;
            }
          }
        }
        if (lotteryNumber === 0) {
          if (copyPlayer.length === 1) {
            N.CUICommonSystem.SetTextContentByKey(this.titleSubText.gameObject, "SettlementLuckyDraw_subTitle_legendDay_2", copyPlayer[0].Name);
            return;
          }
        }
        if (lotteryNumber > 1) {
          if (copyPlayer.length === 0) {
            N.CUICommonSystem.SetTextContentByKey(this.titleSubText.gameObject, "SettlementLuckyDraw_subTitle_legendDay_3", lotteryNumber.toString());
            return;
          }
        }
        if (lotteryNumber === 0) {
          if (copyPlayer.length > 1) {
            N.CUICommonSystem.SetTextContentByKey(this.titleSubText.gameObject, "SettlementLuckyDraw_subTitle_legendDay_4", this.GetPlayersName(copyPlayer));
            return;
          }
        }
        if (lotteryNumber !== 0) {
          if (copyPlayer.length !== 0) {
            N.CUICommonSystem.SetTextContentByKey(this.titleSubText.gameObject, "SettlementLuckyDraw_subTitle_legendDay_5", lotteryNumber.toString(), this.GetPlayersName(copyPlayer));
            return;
          }
        }
        N.CUICommonSystem.SetTextContent(this.titleSubText.gameObject, "");
        return;
      }
      N.CUICommonSystem.SetTextContentByKey(this.title2Text.gameObject, "SettlementLuckyDraw_title_team");
      return;
    }
    this.title1.gameObject.CustomSetActive(true);
    if (this.m_data.step === enSettlementLuckyDrawStep.step1) {
      N.CUICommonSystem.SetTextContentByKey(this.title1Text.gameObject, "SettlementLuckyDraw_title_self");
      return;
    }
    N.CUICommonSystem.SetTextContentByKey(this.title1Text.gameObject, "SettlementLuckyDraw_title_team");
  }
  OnTeamResultItemEnable(uiEvent) {
    if (!this.m_data) {
      return;
    }
    const elementIndex = uiEvent.m_srcWidgetIndexInBelongedList;
    if (elementIndex < 0 || (elementIndex >= this.m_data.lotteryDataArray.length)) {
      return;
    }
    const listData = this.m_data.lotteryDataArray[elementIndex];
    if (!listData.playerData) {
      bqlog.SGameLog.warning("[SettlementLuckyDraw] playerData is null");
      return;
    }
    const listElementScript = uiEvent.m_srcWidget.GetComponent(puerts.$typeof(N.CUIListElementScript));
    const icon = listElementScript.GetWidget(enUIComponentWidgets_teamResultListElement.EN_icon_0);
    N.HeadIconSys.SetHeadIcon(icon, listData.playerData.HeadURL);
    const name = listElementScript.GetWidget(enUIComponentWidgets_teamResultListElement.EN_name_1);
    N.CUICommonSystem.SetText2Content(name, listData.playerData.Name);
    if (listData.isHost) {
      N.CUICommonSystem.SetTextColor(name, N.CUIUtility.s_Text_Color_Self);
    } else {
      N.CUICommonSystem.SetTextColor(name, U.Color.white);
    }
    const flashcard = listElementScript.GetWidget(enUIComponentWidgets_teamResultListElement.EN_flashcard_2);
    if (listData.flashcard.length === 0) {
      flashcard.gameObject.CustomSetActive(false);
    } else {
      flashcard.gameObject.CustomSetActive(true);
      N.CUICommonSystem.SetText2Content(flashcard.transform.Find("number"), `x${listData.flashcard.length}`);
      this.SetCndImage(listElementScript.GetWidget(enUIComponentWidgets_teamResultListElement.EN_flashIcon_9).GetComponent(puerts.$typeof(U.UI.Image)), listData.flashcard[0].iconKey);
    }
    const ssr = listElementScript.GetWidget(enUIComponentWidgets_teamResultListElement.EN_ssr_3);
    if (listData.ssr.length === 0) {
      ssr.gameObject.CustomSetActive(false);
    } else {
      ssr.gameObject.CustomSetActive(true);
      N.CUICommonSystem.SetText2Content(ssr.transform.Find("number"), `x${listData.ssr.length}`);
      this.SetCndImage(listElementScript.GetWidget(enUIComponentWidgets_teamResultListElement.EN_ssrIcon_10).GetComponent(puerts.$typeof(U.UI.Image)), listData.ssr[0].iconKey);
    }
    const coin = listElementScript.GetWidget(enUIComponentWidgets_teamResultListElement.EN_coin_4);
    const coinImg = listElementScript.GetWidget(enUIComponentWidgets_teamResultListElement.EN_coinImg_8);
    coinImg.gameObject.CustomSetActive(false);
    if (listData.coinTotalNumber === 0) {
      coin.gameObject.CustomSetActive(false);
    } else {
      coin.gameObject.CustomSetActive(true);
      N.CUICommonSystem.SetText2Content(coin.transform.Find("number"), `x${listData.coinTotalNumber}`);
      this.SetCndImage(coin.transform.Find("Icon").GetComponent(puerts.$typeof(U.UI.Image)), SettlementLuckyDrawView.CoinCndKey);
      if (listData.flashcard.length === 0) {
        if (listData.ssr.length === 0) {
          coinImg.gameObject.CustomSetActive(true);
          this.SetCndImage(coinImg.GetComponent(puerts.$typeof(U.UI.Image)), SettlementLuckyDrawView.CoinCndKey);
        }
      }
    }
    listElementScript.GetWidget(enUIComponentWidgets_teamResultListElement.EN_CardBg1_5).CustomSetActive(false);
    listElementScript.GetWidget(enUIComponentWidgets_teamResultListElement.EN_CardBg2_6).CustomSetActive(false);
    listElementScript.GetWidget(enUIComponentWidgets_teamResultListElement.EN_CardBg3_7).CustomSetActive(false);
    if (listData.flashcard.length > 0) {
      listElementScript.GetWidget(enUIComponentWidgets_teamResultListElement.EN_CardBg3_7).CustomSetActive(true);
      N.CUICommonSystem.SetGameObjectState(listElementScript.gameObject, "red");
      return;
    }
    if (listData.ssr.length > 0) {
      listElementScript.GetWidget(enUIComponentWidgets_teamResultListElement.EN_CardBg2_6).CustomSetActive(true);
      N.CUICommonSystem.SetGameObjectState(listElementScript.gameObject, "orange");
      return;
    }
    if (listData.coinTotalNumber > 0) {
      listElementScript.GetWidget(enUIComponentWidgets_teamResultListElement.EN_CardBg1_5).CustomSetActive(true);
      N.CUICommonSystem.SetGameObjectState(listElementScript.gameObject, "blue");
    }
  }
  OnSelfRewardItemEnable(uiEvent) {
    if (!this.m_data) {
      return;
    }
    const elementIndex = uiEvent.m_srcWidgetIndexInBelongedList;
    if (elementIndex < 0 || (elementIndex >= this.m_data.lotteryDataArray.length)) {
      return;
    }
    const listElementScript = uiEvent.m_srcWidget.GetComponent(puerts.$typeof(N.CUIListElementScript));
    const selfData = this.GetSelfLotteryData();
    if (!selfData) {
      return;
    }
    const flashcard = listElementScript.GetWidget(enUIComponentWidgets_selfRewardListElement.EN_flashcard_0);
    const ssr = listElementScript.GetWidget(enUIComponentWidgets_selfRewardListElement.EN_ssr_1);
    const coin = listElementScript.GetWidget(enUIComponentWidgets_selfRewardListElement.EN_coin_2);
    const bgFlashcard = listElementScript.GetWidget(enUIComponentWidgets_selfRewardListElement.EN_CardBg3_5);
    const bgSSR = listElementScript.GetWidget(enUIComponentWidgets_selfRewardListElement.EN_CardBg2_4);
    const bgCoin = listElementScript.GetWidget(enUIComponentWidgets_selfRewardListElement.EN_CardBg1_3);
    const bgCoinByFlash = listElementScript.GetWidget(enUIComponentWidgets_selfRewardListElement.EN_Bg3_8);
    const bgCoinBySSR = listElementScript.GetWidget(enUIComponentWidgets_selfRewardListElement.EN_Bg2_7);
    const bgCoinByCoin = listElementScript.GetWidget(enUIComponentWidgets_selfRewardListElement.EN_Bg1_6);
    const frameFlashcard = listElementScript.GetWidget(enUIComponentWidgets_selfRewardListElement.EN_CardFrame2_10);
    const frameSSR = listElementScript.GetWidget(enUIComponentWidgets_selfRewardListElement.EN_CardFrame1_9);
    flashcard.gameObject.CustomSetActive(false);
    ssr.gameObject.CustomSetActive(false);
    coin.gameObject.CustomSetActive(false);
    bgFlashcard.gameObject.CustomSetActive(false);
    bgSSR.gameObject.CustomSetActive(false);
    bgCoin.gameObject.CustomSetActive(false);
    frameFlashcard.gameObject.CustomSetActive(false);
    frameSSR.gameObject.CustomSetActive(false);
    let name = "";
    listElementScript.GetWidget(enUIComponentWidgets_selfRewardListElement.EN_name_11).gameObject.CustomSetActive(true);
    if (elementIndex < selfData.flashcard.length) {
      flashcard.gameObject.CustomSetActive(true);
      bgFlashcard.gameObject.CustomSetActive(true);
      frameFlashcard.gameObject.CustomSetActive(true);
      const card = selfData.flashcard[elementIndex];
      this.SetCndImage(flashcard.GetComponent(puerts.$typeof(U.UI.Image)), card.iconKey);
      name = card.name;
    } else {
      if (elementIndex < (selfData.flashcard.length + selfData.ssr.length)) {
        ssr.gameObject.CustomSetActive(true);
        bgSSR.gameObject.CustomSetActive(true);
        frameSSR.gameObject.CustomSetActive(true);
        card = selfData.ssr[elementIndex - selfData.flashcard.length];
        this.SetCndImage(ssr.GetComponent(puerts.$typeof(U.UI.Image)), card.iconKey);
        name = card.name;
      } else {
        coin.gameObject.CustomSetActive(true);
        bgCoin.gameObject.CustomSetActive(true);
        bgCoinByFlash.gameObject.CustomSetActive(false);
        bgCoinBySSR.gameObject.CustomSetActive(false);
        bgCoinByCoin.gameObject.CustomSetActive(false);
        if (selfData.flashcard.length !== 0) {
          bgCoinByFlash.gameObject.CustomSetActive(true);
        } else {
          if (selfData.ssr.length !== 0) {
            bgCoinBySSR.gameObject.CustomSetActive(true);
          } else {
            bgCoinByCoin.gameObject.CustomSetActive(true);
          }
        }
        this.SetCndImage(coin.GetComponent(puerts.$typeof(U.UI.Image)), SettlementLuckyDrawView.CoinCndKey);
        let num = selfData.coinCompensateNumber;
        if (num === 0) {
          selfData.ssr.forEach(function (card) {
            num += card.coinValue;
          });
          selfData.flashcard.forEach(function (card) {
            num += card.coinValue;
          });
        }
        N.CUICommonSystem.SetText2Content(coin.transform.Find("number"), `x${num}`);
        name = "SettlementLuckyDraw_Coin";
        listElementScript.GetWidget(enUIComponentWidgets_selfRewardListElement.EN_name_11).gameObject.CustomSetActive(false);
      }
    }
    N.CUICommonSystem.SetTextContentByKey(listElementScript.GetWidget(enUIComponentWidgets_selfRewardListElement.EN_name_11).gameObject, name);
  }
  GetSelfLotteryData() {
    if (!this.m_data) {
      return null;
    }
    for (const element of this.m_data.lotteryDataArray) {
      if (!(element.isHost)) {
        continue;
      }
      return element;
    }
    return null;
  }
  GetSelfRewardSource(playerLotteryData) {
    if (!playerLotteryData) {
      return [0, []];
    }
    let lotteryNumber = 0;
    const copyPlayer = [];
    playerLotteryData.flashcard.forEach(function (card) {
      if (card.source === enCardSource.lottery) {
        lotteryNumber += 1;
        return;
      }
      if (card.source === enCardSource.copy) {
        if (card.copyPlayer) {
          copyPlayer.push(card.copyPlayer);
        }
      }
    });
    playerLotteryData.ssr.forEach(function (card) {
      if (card.source === enCardSource.lottery) {
        lotteryNumber += 1;
        return;
      }
      if (card.source === enCardSource.copy) {
        if (card.copyPlayer) {
          copyPlayer.push(card.copyPlayer);
        }
      }
    });
    return [lotteryNumber, copyPlayer];
  }
  GetPlayersName(players) {
    let name = "";
    for (let i = 0; i < players.length; i++) {
      name += players[i].Name;
      if (i !== (players.length - 1)) {
        name += ",";
      }
    }
    return name;
  }
  GetPlayerNumByCopySelfReward() {
    const selfPlayerId = this.GetSelfLotteryData()?.playerData?.PlayerId;
    if (!selfPlayerId) {
      return 0;
    }
    let num = 0;
    for (const element of this.m_data.lotteryDataArray) {
      if (!(!element.isHost)) {
        continue;
      }
      const [_lotteryNumber, copyPlayer] = this.GetSelfRewardSource(element);
      if (!(copyPlayer.length > 0)) {
        continue;
      }
      for (const player of copyPlayer) {
        if (!(player.PlayerId === selfPlayerId)) {
          continue;
        }
        num += 1;
        break;
      }
    }
    return num;
  }
  ShareUI(isHide) {
    if (isHide) {
      this.share.gameObject.CustomSetActive(false);
      this.nextStepBtn.gameObject.CustomSetActive(false);
      this.title1.gameObject.CustomSetActive(false);
      this.title2.gameObject.CustomSetActive(false);
      this.titleSubText.gameObject.CustomSetActive(false);
      return;
    }
    this.share.gameObject.CustomSetActive(true);
    this.nextStepBtn.gameObject.CustomSetActive(true);
    this.UpdateTitle();
  }
  SetCndImage(image, key) {
    const cndPath = N.CDNSystem.instance.GetRealCdn(key);
    N.CDNSystem.instance.LoadPicture(image, cndPath, N.EnmCDNType.eCustomCDN);
  }
  IsShowFestivalUI() {
    if (this.m_data === null) {
      bqlog.SGameLog.info("[SettlementLuckyDraw] m_data is null");
      return false;
    }
    let isShow = false;
    if (N.KyriosFramework.KdaMgr.statistics.teamMemberInfo.iMemberNum > 1) {
      if (this.m_data.isActing) {
        isShow = true;
      }
    }
    if (isShow) {
      const [_lotteryNumber, copyPlayer] = this.GetSelfRewardSource(this.GetSelfLotteryData());
      const otherCopyPlayerNum = this.GetPlayerNumByCopySelfReward();
      if (copyPlayer.length === 0) {
        if (otherCopyPlayerNum === 0) {
          bqlog.SGameLog.info("[SettlementLuckyDraw] 没有和自己相关的复制关系");
          isShow = false;
        }
      }
    }
    return isShow;
  }
  ShowSkipVideoPage() {
    this.lotteryDraw.gameObject.CustomSetActive(false);
    this.selfReward.gameObject.CustomSetActive(true);
    this.lotteryDraw.gameObject.CustomSetActive(false);
    const videoScript = this.lotteryDraw.transform.GetComponentInChildren(puerts.$typeof(N.CUIPandoraVideoPlayerScript));
    videoScript.Stop();
    if (this.selfRewardAniName) {
      this.centerAni.SetAnimationUIEvent(N.enAnimationEventType.AnimationEnd, 0);
      this.centerAni.GotoAnimationEnd(this.selfRewardAniName);
      this.centerAni.StopAnimation();
    }
    this.skip.gameObject.CustomSetActive(false);
    this.nextStepBtn.gameObject.CustomSetActive(true);
    this.share.gameObject.CustomSetActive(true);
  }
}
SettlementLuckyDrawView.CoinCndKey = "SettlementLuckyDraw_Coin";
let _default_ = SettlementLuckyDrawView;
export { enSettlementLuckyDrawStep };
export { enCardSource };
export { Card };
export { LotteryData };
export { SettlementLuckyDrawViewData };
export { _default_ as default };

