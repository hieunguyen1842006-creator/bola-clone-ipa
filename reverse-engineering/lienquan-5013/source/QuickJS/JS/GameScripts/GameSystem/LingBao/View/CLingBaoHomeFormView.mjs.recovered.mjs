/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import CLingBaoCatchphraseFormLogic from "../Logic/CLingBaoCatchphraseFormLogic.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CLingBaoHomeFormViewData {
  constructor() {
    this.IsWardrobeHasNew = false;
    this.ISMiniGameHasNew = false;
    this.IsMiniGameHasGift = false;
    this.miniGameTimeDesc = "";
    this.IsMiniGameReady = false;
    this.IsMiniGameOnline = true;
    this.szCatchphraseName = "";
    this.dwLastChgNameTime = 0;
  }
}
class CLingBaoHomeFormView extends CBusinessViewController {
  constructor() {
    this.wardrobe = N.UI_BINDING;
    this.wardrobeBlueDot = N.UI_BINDING;
    this.wardrobeDesc = N.UI_BINDING;
    this.miniGameDesc = N.UI_BINDING;
    this.miniGameBlueDot = N.UI_BINDING;
    this.time = N.UI_BINDING;
    this.btnLingBaoGame = N.UI_BINDING;
    this.btnLingBaoGameFake = N.UI_BINDING;
    this.catchphraseName = N.UI_BINDING;
    this.btnChange = N.UI_BINDING;
    this.guide = N.UI_BINDING;
  }
  RefreshUI() {
    N.CUICommonSystem.SetObjActive(this.guide, false);
    this.time.text = this.m_data.miniGameTimeDesc;
    if (this.m_data.IsMiniGameReady) {
      if (this.m_data.IsMiniGameOnline) {
        N.CUICommonSystem.SetObjActive(this.btnLingBaoGame.gameObject, true);
        N.CUICommonSystem.SetObjActive(this.btnLingBaoGameFake.gameObject, false);
      }
    } else {
      if (!this.m_data.IsMiniGameReady) {
        if (this.m_data.IsMiniGameOnline) {
          N.CUICommonSystem.SetObjActive(this.btnLingBaoGame.gameObject, false);
          N.CUICommonSystem.SetObjActive(this.btnLingBaoGameFake.gameObject, false);
        }
      } else {
        if (!this.m_data.IsMiniGameOnline) {
          N.CUICommonSystem.SetObjActive(this.btnLingBaoGame.gameObject, false);
          N.CUICommonSystem.SetObjActive(this.btnLingBaoGameFake.gameObject, true);
        }
      }
    }
    if (N.CSacredAnimalSystem.instance.CanShowLingBaoWardrobeGuide()) {
      N.CUICommonSystem.SetObjActive(this.guide, true);
    }
    N.CUICommonSystem.SetObjActive(this.btnLingBaoGame.gameObject, this.m_data.IsMiniGameReady && (this.m_data.IsMiniGameOnline));
    this.RefreshCatchphraseUI();
    if (this.m_data.IsWardrobeHasNew) {
      N.RedDotManagerSystem.instance.TryShowRedPoint(40, this.wardrobeBlueDot.gameObject);
      return;
    }
    N.RedDotManagerSystem.instance.TryHideRedPoint(40, this.wardrobeBlueDot.gameObject);
  }
  DoBusinessInit() {
    this.btnChange.onClick.AddListener(function () {
      const isEquipOpen = N.CSacredAnimalSystem.CheckCanUseLingbaoName();
      if (!isEquipOpen) {
        const txtTips = N.CTextManager.GetInstance().GetText("TEXT_LINGBAO_CATCHPHRASE_NOT_OPEN_TIPS");
        N.OLDSYS_CUIManager.GetInstance().OpenTips(txtTips);
        return;
      }
      appInstance.StartLogic(CLingBaoCatchphraseFormLogic.formLogicPath, this.m_data);
    });
    const isOpen = N.GameDataMgr.GetSrvGlobeValue(1348, 0) !== 0;
    this.catchphraseName.gameObject.SetActive(isOpen);
  }
  DoBusinessUninit() {
    bqlog.SGameLog.info("[LingBao] CLingBaoHomeFormView DoBusinessUninit");
    this.btnChange.onClick.RemoveAllListeners();
  }
  DoBusinessOpen() {
  }
  DoBusinessClose() {
  }
  RefreshCatchphraseUI() {
    this.m_data.szCatchphraseName = N.Utility.UTF8Convert(N.CSacredAnimalSystem.GetInstance().curSacredAnimalData.szName);
    this.m_data.dwLastChgNameTime = N.CSacredAnimalSystem.GetInstance().curSacredAnimalData.dwLastChgNameTime;
    if (this.m_data.szCatchphraseName !== "") {
      this.catchphraseName.text = this.m_data.szCatchphraseName;
      CSharp.bqlog.SGameLog.info(`szCatchphraseName=${this.m_data.szCatchphraseName}`);
    }
    const isEquipOpen = N.CSacredAnimalSystem.CheckCanUseLingbaoName();
    if (isEquipOpen) {
      this.catchphraseName.transform.Find("Placeholder").GetComponent(puerts.$typeof(N.Text2)).text = N.CTextManager.GetInstance().GetText("TEXT_LINGBAO_DEFAULT");
      return;
    }
    this.catchphraseName.transform.Find("Placeholder").GetComponent(puerts.$typeof(N.Text2)).text = N.CTextManager.GetInstance().GetText("TEXT_LINGBAO_CATCHPHRASE_NOT_OPEN");
  }
}
export { CLingBaoHomeFormViewData };
export { CLingBaoHomeFormView as default };

