/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

var enUIComponentWidgets_FirstWinBonus;
var enSuperSaturdayHitType;
(function (enUIComponentWidgets_FirstWinBonus) {
  enUIComponentWidgets_FirstWinBonus.EN_TextScore_0 = 0;
  enUIComponentWidgets_FirstWinBonus[0] = "EN_TextScore_0";
  enUIComponentWidgets_FirstWinBonus.EN_UIAnimationScript = 1;
  enUIComponentWidgets_FirstWinBonus[1] = "EN_UIAnimationScript";
})(enUIComponentWidgets_FirstWinBonus || (enUIComponentWidgets_FirstWinBonus = {}));
(function (enSuperSaturdayHitType) {
  enSuperSaturdayHitType.enSuperSaturdayHitType_NULL = 0;
  enSuperSaturdayHitType[0] = "enSuperSaturdayHitType_NULL";
  enSuperSaturdayHitType.enSuperSaturdayHitType_DEFAULT = 1;
  enSuperSaturdayHitType[1] = "enSuperSaturdayHitType_DEFAULT";
  enSuperSaturdayHitType.enSuperSaturdayHitType_NORMAL = 2;
  enSuperSaturdayHitType[2] = "enSuperSaturdayHitType_NORMAL";
  enSuperSaturdayHitType.enSuperSaturdayHitType_SUPER = 3;
  enSuperSaturdayHitType[3] = "enSuperSaturdayHitType_SUPER";
})(enSuperSaturdayHitType || (enSuperSaturdayHitType = {}));
class CSuperSaturdayFirstWinViewData {
  constructor() {
    this.m_hitType = 0;
    this.m_scoreNum = 0;
    this.m_isShwoTrail = false;
    this.m_hengfuShowTime = 3.26;
    this.m_closeTime = 4.27;
  }
}
class CSuperSaturdayFirstWinView extends CBusinessViewController {
  constructor() {
    this.nodeContentNest = N.UI_BINDING;
    this.timer = N.UI_BINDING;
    this.trail = N.UI_BINDING;
    this.closTimer = N.UI_BINDING;
  }
  DoBusinessOpen() {
    N.CSoundManager.GetInstance().PostEvent("Play_B55_SuperSat_Main_tanchuang");
    appInstance.AddUIEventListener(466316164, this.OnHengfuTimeUp, this);
  }
  DoBusinessClose() {
    appInstance.RemoveUIEventListener(466316164, this.OnHengfuTimeUp, this);
  }
  RefreshUI() {
    this.closTimer?.SetTotalTime(this.m_data.m_closeTime);
    this.closTimer?.ReStartTimer();
    N.CUICommonSystem.SetObjActive(this.trail.gameObject, false);
    if (this.m_data.m_isShwoTrail) {
      const formLadderLobby = N.OLDSYS_CUIManager.GetInstance().GetForm(N.CLadderSystem.FORM_LADDER_ENTRY);
      if (formLadderLobby) {
        const targetTran = N.Utility.FindChild(formLadderLobby.transform, "TopCommon/TopRight/TopRight_Layout/Super6Btn")?.transform;
        if (targetTran) {
          const tweenAction = this.trail.GetComponent(puerts.$typeof(N.CUITweenAnimAction));
          if (tweenAction) {
            tweenAction.target = targetTran;
            bqlog.SGameLog.info(`CSuperSaturdayFirstWinView RefreshUI targetTran is ${targetTran.name}`);
            bqlog.SGameLog.info("CSuperSaturdayFirstWinView RefreshUI targetTran is null");
            bqlog.SGameLog.info("CSuperSaturdayFirstWinView RefreshUI LadderLobby is null");
          }
        } else {
          bqlog.SGameLog.info("CSuperSaturdayFirstWinView RefreshUI targetTran is null");
          bqlog.SGameLog.info("CSuperSaturdayFirstWinView RefreshUI LadderLobby is null");
        }
      } else {
        bqlog.SGameLog.info("CSuperSaturdayFirstWinView RefreshUI LadderLobby is null");
      }
    }
    var firstWinWidget;
    switch (this.m_data.m_hitType) {
      case enSuperSaturdayHitType.enSuperSaturdayHitType_NORMAL:
        firstWinWidget = this.nodeContentNest.SelectAndGetWidgetTrans(0);
        N.CUICommonSystem.SetTextContent(firstWinWidget.Find("TextScoreDesc"), N.CTextManager.instance.GetText("SuperSaturday_FirstWinBonus_Sub_ScoreTitle", this.m_data.m_scoreNum.toString()));
        break;
      case enSuperSaturdayHitType.enSuperSaturdayHitType_SUPER:
        firstWinWidget = this.nodeContentNest.SelectAndGetWidgetTrans(1);
        N.CUICommonSystem.SetTextContent(firstWinWidget.Find("TextScoreDesc"), N.CTextManager.instance.GetText("SuperSaturday_FirstWinBonus_Sub_ScoreTitle_Super", this.m_data.m_scoreNum.toString()));
        break;
      default:
        firstWinWidget = this.nodeContentNest.SelectAndGetWidgetTrans(0);
        N.CUICommonSystem.SetTextContent(firstWinWidget.Find("TextScoreDesc"), N.CTextManager.instance.GetText("SuperSaturday_FirstWinBonus_Sub_ScoreTitle", this.m_data.m_scoreNum.toString()));
    }
    this.timer?.SetTotalTime(this.m_data.m_hengfuShowTime);
    this.timer?.ReStartTimer();
  }
  OnHengfuTimeUp() {
    if (this.m_data.m_isShwoTrail) {
      N.CUICommonSystem.SetObjActive(this.trail.gameObject, true);
      N.CSoundManager.GetInstance().PostEvent("Play_B55_SuperSat_feixing");
    }
  }
}
export { enUIComponentWidgets_FirstWinBonus };
export { enSuperSaturdayHitType };
export { CSuperSaturdayFirstWinViewData };
export { CSuperSaturdayFirstWinView as default };

