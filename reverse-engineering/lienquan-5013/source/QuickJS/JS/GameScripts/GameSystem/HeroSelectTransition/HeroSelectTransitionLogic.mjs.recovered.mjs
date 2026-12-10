/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import HeroSelectTransitionView from "./HeroSelectTransitionView.mjs";
import { HeroSelectTransitionViewData } from "./HeroSelectTransitionView.mjs";
import { appInstance } from "../../../MainApp.mjs";
import { bqlog } from "../../../Plugins/BqLog.mjs";

class HeroSelectTransitionLogic extends CFormLogic {
  constructor() {
    this.viewData = new HeroSelectTransitionViewData();
    this.protectionTimerId = 0;
    this.isTransitioning = false;
  }
  SetView(cmp) {
    return new HeroSelectTransitionView(cmp);
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/System/HeroSelect/Form_HeroSelectTransition.prefab";
  }
  OnEnter() {
    this.protectionTimerId = N.CTimerManager.instance.AddTimer(1000 * 60 * 5, 1, this.TimerClose.bind(this));
    this.BuidData();
    if (this.viewData.resName === null) {
      bqlog.SGameLog.info("[HeroSelectTransition] 没有资源, 直接关闭");
      this.Stop();
      return;
    }
    this.m_view.stopFunc = this.TransitionEnd.bind(this);
    this.m_view.SetData(this.viewData);
    this.OnRegisterEvent();
  }
  OnLeave() {
    this.OnUnregisterEvent();
    N.CTimerManager.instance.RemoveTimer(this.protectionTimerId);
    this.protectionTimerId = 0;
  }
  OnRegisterEvent() {
    appInstance.AddUIEventListener(-1043006937, this.TransitionEnd, this);
    appInstance.AddUIEventListener(2026823294, this.OpenForm, this);
    appInstance.AddUIEventListener(-908513575, this.PreOpenForm, this);
    appInstance.AddUIEventListener(-82414791, this.ExternalClose, this);
  }
  OnUnregisterEvent() {
    appInstance.RemoveUIEventListener(-1043006937, this.TransitionEnd, this);
    appInstance.RemoveUIEventListener(2026823294, this.OpenForm, this);
    appInstance.RemoveUIEventListener(-908513575, this.PreOpenForm, this);
    appInstance.RemoveUIEventListener(-82414791, this.ExternalClose, this);
  }
  BuidData() {
    this.viewData.resName = this.m_startParam.tagStr;
  }
  PreOpenForm() {
    if (this == null || (this.m_view == null)) {
      return;
    }
    bqlog.SGameLog.info("[HeroSelectTransition] 重复打开了");
    this.Stop();
  }
  OpenForm() {
    this.m_view.PlayVideo();
    this.isTransitioning = true;
  }
  TimerClose() {
    if (this == null || (this.m_view == null)) {
      return;
    }
    bqlog.SGameLog.info("[HeroSelectTransition] 保护, 5分钟还没有结束自动关闭");
    this.Stop();
  }
  TransitionEnd() {
    if (this == null || (this.m_view == null)) {
      return;
    }
    bqlog.SGameLog.info("[HeroSelectTransition] 过渡结束");
    this.Stop();
  }
  ExternalClose() {
    if (this.isTransitioning) {
      return;
    }
    bqlog.SGameLog.info("[HeroSelectTransition] 外部关闭");
    this.Stop();
  }
}
export { HeroSelectTransitionLogic as default };

