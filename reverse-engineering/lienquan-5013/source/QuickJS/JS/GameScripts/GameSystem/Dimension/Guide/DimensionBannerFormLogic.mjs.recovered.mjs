/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import DimensionBannerFormView from "./DimensionBannerFormView.mjs";
import { DimensionBannerFormViewData } from "./DimensionBannerFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import DimensionLogic from "../DimensionLogic.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class DimensionBannerFormLogic extends CFormLogic {
  constructor() {
    this.viewData = new DimensionBannerFormViewData();
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return DimensionLogic.DimensionFormPaths.DimensionBannerPath;
  }
  SetView(cmp) {
    return new DimensionBannerFormView(cmp);
  }
  OnEnter() {
    this.OnRegisterEvent();
    this.OnBegin();
  }
  OnLeave() {
    this.OnUnregisterEvent();
    this.OnEnd();
  }
  OnRegisterEvent() {
  }
  OnUnregisterEvent() {
  }
  OnBegin() {
    if (this.m_startParam instanceof N.CUInteger) {
      const guideID = this.m_startParam.m_value;
      bqlog.SGameLog.info("OnBegin guideID : {0}", guideID);
      const guideCfg = N.GameDataMgr.ResDimensionBannerGuideConfDatabin.GetDataByKey(guideID);
      if (guideCfg) {
        bqlog.SGameLog.info("OnBegin guideCfg.stJumpForm : {0} ", guideCfg.stJumpForm);
        this.viewData.autoMoveTimeInterval = 8;
        this.viewData.jumpFormInfo = guideCfg.stJumpForm;
        this.viewData.titleStr = guideCfg.szTitleName;
        this.viewData.confirmBtnStr = guideCfg.szConfirmBtnName;
        this.viewData.cancelBtnStr = guideCfg.szCancleBtnName;
        this.viewData.bannerList = [];
        for (let i = 0; i < guideCfg.astPicInfo.Length; i++) {
          const oneData = guideCfg.astPicInfo.get_Item(i);
          bqlog.SGameLog.info("OnBegin dwCDNPath: {0} ", oneData.dwCDNPath);
          if (oneData.dwCDNPath !== 0) {
            this.viewData.bannerList.push(oneData);
          }
        }
      }
      this.m_view.SetData(this.viewData);
    }
  }
  OnEnd() {
    bqlog.SGameLog.info("DimensionBannerFormLogic end");
  }
}
export { DimensionBannerFormLogic as default };

