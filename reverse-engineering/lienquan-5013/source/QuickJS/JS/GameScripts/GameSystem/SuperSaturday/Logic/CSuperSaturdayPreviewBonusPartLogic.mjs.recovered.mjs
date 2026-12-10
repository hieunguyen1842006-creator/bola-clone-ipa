/* ===== Module: <prebuilt-mod> ===== */
import { CPartLogic } from "gameframework";
import CSuperSaturdayPreviewBonusPartView from "../View/CSuperSaturdayPreviewBonusPartView.mjs";
import { CSuperSaturdayPreviewBonusElementViewData } from "../View/CSuperSaturdayPreviewBonusPartView.mjs";
import { CSuperSaturdayPreviewBonusPartViewData } from "../View/CSuperSaturdayPreviewBonusPartView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CSuperSaturdayPreviewBonusPartLogic extends CPartLogic {
  constructor() {
    this.viewData = new CSuperSaturdayPreviewBonusPartViewData();
  }
  SetView(cmp) {
    return new CSuperSaturdayPreviewBonusPartView(cmp);
  }
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    super.DoStart();
    this.system = N.CSuperSaturdaySystem.instance;
    this.InitView();
    appInstance.AddUIEventListener(1955426678, this.OnPreviewBonusPanelButtonRankClick, this);
    appInstance.AddEventHandler(N.EventIDNew.SCID_SUPERSATURDAY_INFO_NTF, this.OnSuperSaturdayInfoNtf, this);
  }
  DoStop() {
    appInstance.RemoveUIEventListener(1955426678, this.OnPreviewBonusPanelButtonRankClick, this);
    appInstance.RemoveEventHandler(N.EventIDNew.SCID_SUPERSATURDAY_INFO_NTF, this.OnSuperSaturdayInfoNtf, this);
    super.DoStop();
  }
  OnSuperSaturdayInfoNtf() {
    this.FillAndSetViewData();
    bqlog.SGameLog.info("CSuperSaturdayPreviewBonusPartLogic.OnSuperSaturdayInfoNtf 收到超级星期六信息");
  }
  Restart() {
    this.InitView();
    bqlog.SGameLog.info("CSuperSaturdayPreviewBonusPartLogic.Restart");
  }
  InitView() {
    this.FillAndSetViewData();
  }
  FillAndSetViewData() {
    const dataList = this.system.GetBonusConfig();
    this.viewData.m_dataList = [];
    for (let i = 0; i < dataList.Count; i++) {
      const elementData = new CSuperSaturdayPreviewBonusElementViewData();
      elementData.entanceType = dataList.get_Item(i).dwType;
      elementData.m_title = dataList.get_Item(i).szTitleText;
      elementData.m_desc = dataList.get_Item(i).szDescText;
      elementData.m_showBattleRewardTimes = dataList.get_Item(i).bIsShowBattleRewardTimes > 0;
      elementData.m_iconPath = `UGUI/Form/HOK/178_SuperSaturday/Sprite/Bouns/${dataList.get_Item(i).szIconID}`;
      this.viewData.m_dataList.push(elementData);
    }
    this.viewData.m_battleRewardTimes = this.system.m_battleRewardTimes;
    this.viewData.m_isDuringSuperSaturday = this.system.IsInOpenDuration();
    this.m_view.SetData(this.viewData);
  }
  OnPreviewBonusPanelButtonRankClick(_evt) {
    N.OLDSYS_CUIEventManager.GetInstance().DispatchUIEvent(3835);
    bqlog.SGameLog.info("CSuperSaturdayPreviewBonusPartLogic OnPreviewBonusPanelButtonRankClick");
  }
}
export { CSuperSaturdayPreviewBonusPartLogic as default };

