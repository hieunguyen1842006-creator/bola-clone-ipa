/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../../Plugins/BqLog.mjs";
import CachableBinder from "../../../Util/cachableBinder.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import CLingBaoSystem from "../System/CLingBaoSystem.mjs";

class CLingBaoCatchphraseFormView extends CBusinessViewController {
  constructor() {
    this.catchphraseDlg = N.UI_BINDING;
    this.btnChange = N.UI_BINDING;
    this.btnSure = N.UI_BINDING;
    this.notState = N.UI_BINDING;
    this.inputField2 = N.UI_BINDING;
    this.btnEdit = N.UI_BINDING;
    this.timerid = 0;
    this.lingbaoNameCD = N.GameDataMgr.GetSrvGlobeValue(1349, 7);
    this.isCD = false;
  }
  RefreshUI() {
    this.RefreshCD();
    if (this.m_data.szCatchphraseName !== "") {
      this.inputField2.text = this.m_data.szCatchphraseName;
    }
  }
  RefreshCD() {
    const currentTime = Math.floor(N.CRoleInfo.GetCurrentUTCTime());
    const timeDiff = currentTime - this.m_data.dwLastChgNameTime;
    const sevenDaysInSeconds = this.lingbaoNameCD;
    if (timeDiff <= sevenDaysInSeconds) {
      N.CUICommonSystem.SetObjActive(this.notState.gameObject, true);
      this.inputField2.interactable = false;
      this.isCD = true;
      this.btnEdit.gameObject.SetActive(true);
      return;
    }
    N.CUICommonSystem.SetObjActive(this.notState.gameObject, false);
    this.inputField2.interactable = true;
    this.isCD = false;
    this.btnEdit.gameObject.SetActive(false);
  }
  cd_tips() {
    const currentTime = Math.floor(N.CRoleInfo.GetCurrentUTCTime());
    bqlog.SGameLog.info("GetCurrentUTCTime {} {} {}", N.CRoleInfo.GetCurrentUTCTime(), this.m_data.dwLastChgNameTime, this.lingbaoNameCD);
    const sevenDaysInSeconds = this.lingbaoNameCD;
    let timeDiff = sevenDaysInSeconds - (currentTime - this.m_data.dwLastChgNameTime);
    timeDiff = (timeDiff < 0 ? 0 : timeDiff);
    const day_second = 24 * 60 * 60;
    const day = Math.floor(timeDiff / day_second);
    const hour = Math.floor((timeDiff - day * day_second) / (60 * 60));
    const min = Math.floor((timeDiff - day * day_second - hour * 3600) / 60);
    const sec = Math.floor(timeDiff - day * day_second - hour * 3600 - min * 60);
    let txtTips = N.CTextManager.GetInstance().GetText("LINGBAO_CATCHPHRASE_CHANGE_FAIL");
    if (txtTips === "LINGBAO_CATCHPHRASE_CHANGE_FAIL") {
      txtTips = "{0} {1} {2} {3} LINGBAO_CATCHPHRASE_CHANGE_FAIL";
    }
    let tips = "";
    try {
      bqlog.SGameLog.info("format tips {} {} {} {}", day, hour, min, sec);
      tips = CSharp.StringHelper.Format(txtTips, day, hour, min, sec);
    } catch (e) {
      tips = CSharp.StringHelper.Format("{0} {1} {2} {3} LINGBAO_CATCHPHRASE_CHANGE_FAIL", day, hour, min, sec);
    }
    N.OLDSYS_CUIManager.GetInstance().OpenTips(tips);
    this.RefreshLingBaoHomeCatchphraseUI();
  }
  DoBusinessInit() {
    this.inputField2.characterLimit = Number(N.ccs.get_settings_value_integer("bq.lingbao_name_length", 16n));
    this.btnSure.onClick.AddListener(function () {
      if (this.isCD) {
        this.cd_tips();
        return;
      }
      this.MakeSureChange();
    });
    this.btnEdit.onClick.AddListener(function () {
      this.cd_tips();
    });
    this.timerid = N.CTimerManager.GetInstance().AddTimer(5000, -1, CachableBinder.bind(this.OnTimerUpdate, this));
  }
  MakeSureChange() {
    if (this.inputField2.text === "") {
      const txtTips = N.CTextManager.GetInstance().GetText("LINGBAO_CATCHPHRASE_CHANGE_FAIL_EMPTY");
      N.OLDSYS_CUIManager.GetInstance().OpenTips(txtTips);
      return;
    }
    const numCountLimit = Number(N.ccs.get_settings_value_integer("bq.lingbao_name_length", 16n));
    if (N.Utility.GetByteCount(this.inputField2.text) > numCountLimit) {
      txtTips = N.CTextManager.GetInstance().GetText("LINGBAO_CATCHPHRASE_CHANGE_FAIL_Long");
      N.OLDSYS_CUIManager.GetInstance().OpenTips(txtTips);
      return;
    }
    bqlog.SGameLog.info("send change text msg to server");
    const system = appInstance.GetSystem(CLingBaoSystem);
    system.SendChangeCatchphrase(this.inputField2.text, function (rep) {
      bqlog.SGameLog.info("send change text msg to server success");
      this.m_data.szCatchphraseName = rep.Name;
      this.m_data.dwLastChgNameTime = rep.LastChgNameTime;
      this.inputField2.text = this.m_data.szCatchphraseName;
      N.CSacredAnimalSystem.GetInstance().curSacredAnimalData.dwLastChgNameTime = rep.LastChgNameTime;
      const refValueRef = puerts.$ref(N.CSacredAnimalSystem.GetInstance().curSacredAnimalData.szName);
      N.StringHelper.StringToUTF8Bytes(this.m_data.szCatchphraseName, refValueRef);
      this.RefreshUI();
      this.RefreshLingBaoHomeCatchphraseUI();
    });
  }
  RefreshLingBaoHomeCatchphraseUI() {
    const logicPath = "InGamePath:JS/GameScripts/GameSystem/LingBao/Logic/CLingBaoHomeFormLogic.mjs";
    if (undefined === undefined) {
      const step2Logic = undefined.default;
    } else {
    }
    const step2LogicInstance = appInstance.GetLogic(step2Logic);
    step2LogicInstance.RefreshCatchphraseUI();
  }
  OnTimerUpdate(_seq) {
    const currentTime = Math.floor(N.CRoleInfo.GetCurrentUTCTime());
    const timeDiff = currentTime - this.m_data.dwLastChgNameTime;
    const sevenDaysInSeconds = this.lingbaoNameCD;
    if (timeDiff > sevenDaysInSeconds) {
      this.RefreshCD();
    }
  }
  DoBusinessUninit() {
    this.btnSure.onClick.RemoveAllListeners();
    N.CTimerManager.GetInstance().RemoveTimer(this.timerid);
  }
}
export { CLingBaoCatchphraseFormView as default };

