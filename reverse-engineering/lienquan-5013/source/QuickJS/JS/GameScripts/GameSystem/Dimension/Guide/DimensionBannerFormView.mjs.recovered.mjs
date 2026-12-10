/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../../Plugins/BqLog.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { Utils } from "../../../Util/Util.mjs";

var EnListElement;
class DimensionBannerFormViewData {
  constructor() {
    this.autoMoveTimeInterval = 0;
    this.titleStr = "";
    this.confirmBtnStr = "";
    this.cancelBtnStr = "";
    this.bannerList = [];
  }
}
(function (EnListElement) {
  EnListElement.EN_ContentImg = 0;
  EnListElement[0] = "EN_ContentImg";
  EnListElement.EN_ContentTxt = 1;
  EnListElement[1] = "EN_ContentTxt";
})(EnListElement || (EnListElement = {}));
class DimensionBannerFormView extends CBusinessViewController {
  constructor() {
    this.contentTitle = N.UI_BINDING;
    this.bannerList = N.UI_BINDING;
    this.pickObj = N.UI_BINDING;
    this.buttonLeft = N.UI_BINDING;
    this.buttonRight = N.UI_BINDING;
    this.cancelBtn = N.UI_BINDING;
    this.confirmBtn = N.UI_BINDING;
    this.timer = N.UI_BINDING;
    this.pickIdList = [];
  }
  DoBusinessInit() {
    bqlog.SGameLog.info("DimensionBannerFormView DoBusinessInit");
    this.buttonLeft.RegisterMethodUnique(N.enUIEventType.Click, this.OnLeftBtnClick.bind(this));
    this.buttonRight.RegisterMethodUnique(N.enUIEventType.Click, this.OnRightBtnClick.bind(this));
    this.timer.RegisterMethodUnique(N.enTimerEventType.TimeUp, this.OnAutoMoveTimerUp.bind(this));
    appInstance.AddUIEventListener(1534659304, this.OnSelectChange, this);
    appInstance.AddUIEventListener(1494754773, this.OnConfirmClick, this);
    appInstance.AddUIEventListener(-230847903, this.OnCancelClick, this);
  }
  DoBusinessUninit() {
    bqlog.SGameLog.info("DimensionBannerFormView DoBusinessUninit");
    this.buttonLeft.UnregisterMethod(N.enUIEventType.Click, this.OnLeftBtnClick.bind(this));
    this.buttonRight.UnregisterMethod(N.enUIEventType.Click, this.OnRightBtnClick.bind(this));
    this.timer.UnregisterMethod(N.enTimerEventType.TimeUp, this.OnAutoMoveTimerUp.bind(this));
    appInstance.RemoveUIEventListener(1534659304, this.OnSelectChange, this);
    appInstance.RemoveUIEventListener(1494754773, this.OnConfirmClick, this);
    appInstance.RemoveUIEventListener(-230847903, this.OnCancelClick, this);
  }
  RefreshUI() {
    if (this.m_data.autoMoveTimeInterval > 0) {
      if (this.timer === null) {
        this.timer.SetTotalTime(this.m_data.autoMoveTimeInterval);
        this.timer.ReStartTimer();
      }
    }
    N.CUICommonSystem.SetTextContent(this.contentTitle, this.m_data.titleStr);
    this.bannerList.SetElementAmount(this.m_data.bannerList.length);
    this.bannerList.m_alwaysDispatchSelectedChangeEvent = true;
    this.bannerList.SelectElement(0);
    this.bannerList.m_alwaysDispatchSelectedChangeEvent = false;
    this.InitBannerList();
    this.InitPickObjElement();
    this.RefreshUIElemState();
    N.CUICommonSystem.SetObjActive(this.confirmBtn, true);
    const confirmBtnTxt = N.Utility.FindChild(this.confirmBtn, "Text");
    N.CUICommonSystem.SetTextContent(confirmBtnTxt, this.m_data.confirmBtnStr);
    N.CUICommonSystem.SetObjActive(this.cancelBtn, false);
    if (!Utils.IsStringNullOrEmpty(this.m_data.cancelBtnStr)) {
      N.CUICommonSystem.SetObjActive(this.cancelBtn, true);
      const cancelBtnTxt = N.Utility.FindChild(this.cancelBtn, "Text");
      N.CUICommonSystem.SetTextContent(cancelBtnTxt, this.m_data.cancelBtnStr);
    }
  }
  InitBannerList() {
    for (let i = 0; i < this.m_data.bannerList.length; i++) {
      const oneData = this.m_data.bannerList[i];
      const elem = this.bannerList.GetElemenet(i);
      if (elem === null) {
        continue;
      }
      const httpImg = elem.GetWidget(EnListElement.EN_ContentImg).GetComponent(puerts.$typeof(N.CUIHttpImageScript));
      const content = elem.GetWidget(EnListElement.EN_ContentTxt);
      const path = `${N.CDimensionUtility.GetDiemsionBannerCDNPath()}/${oneData.dwCDNPath}.jpg`;
      N.CUICommonSystem.SetTextContent(content, oneData.szContent);
      if (httpImg === null) {
        continue;
      }
      httpImg.enabled = true;
      bqlog.SGameLog.info("DimensionBannerFormView httpImg.SetImageUrl  path : {0}", path);
      httpImg.SetImageUrl(path);
    }
  }
  InitPickObjElement() {
    this.pickIdList = [];
    const lenght = this.m_data.bannerList.length;
    if (lenght > 1) {
      this.pickObj.gameObject.CustomSetActive(true);
      this.pickObj.RecycleAllElement();
      let i = 0;
      if (i < lenght) {
        this.pickIdList[i] = this.pickObj.GetElement();
        const obj = this.pickObj.GetElement(this.pickIdList[i]);
        if (obj === null) {
          obj.transform.SetAsLastSibling();
        }
        i++;
        this.pickObj.gameObject.CustomSetActive(false);
      }
    }
    this.pickObj.gameObject.CustomSetActive(false);
  }
  RefreshUIElemState() {
    for (let i = 0; i < this.pickIdList.length; i++) {
      if (i === this.bannerList.GetSelectedIndex()) {
        const go = this.pickObj.GetElement(this.pickIdList[i]);
        if (go) {
          const pointerImageTransform = go.transform.Find("Image_Pointer");
          if (pointerImageTransform === null) {
            continue;
          }
          pointerImageTransform.gameObject.CustomSetActive(true);
          go = this.pickObj.GetElement(this.pickIdList[i]);
          if (go) {
            pointerImageTransform = go.transform.Find("Image_Pointer");
            if (pointerImageTransform === null) {
              continue;
            }
            pointerImageTransform.gameObject.CustomSetActive(false);
          }
        }
      } else {
        go = this.pickObj.GetElement(this.pickIdList[i]);
        if (go) {
          pointerImageTransform = go.transform.Find("Image_Pointer");
          if (pointerImageTransform === null) {
            continue;
          }
          pointerImageTransform.gameObject.CustomSetActive(false);
        }
      }
    }
    const selectedIndex = this.bannerList.GetSelectedIndex();
    const elemAmout = this.bannerList.GetElementAmount();
    N.CUICommonSystem.SetObjActive(this.buttonLeft.gameObject, selectedIndex !== 0 && (elemAmout > 1));
    N.CUICommonSystem.SetObjActive(this.buttonRight.gameObject, selectedIndex !== (elemAmout - 1) && (elemAmout > 1));
  }
  OnLeftBtnClick(_uiEvent) {
    this.MoveToPrePage();
  }
  OnRightBtnClick(_uiEvent) {
    this.MoveToNextPage();
  }
  OnAutoMoveTimerUp(_uiEvent) {
    this.MoveToNextPage();
    if (this.timer === null) {
      this.timer.ReStartTimer();
    }
  }
  OnSelectChange(_uiEvent) {
    this.RefreshUIElemState();
  }
  OnConfirmClick(_uiEvent) {
  }
  OnCancelClick(_uiEvent) {
  }
  MoveToPrePage() {
    const selectedIndex = this.bannerList.GetSelectedIndex();
    if (selectedIndex > 0) {
      this.bannerList.SelectElement(selectedIndex - 1);
    }
  }
  MoveToNextPage() {
    const selectedIndex = this.bannerList.GetSelectedIndex();
    if (selectedIndex < (this.bannerList.GetElementAmount() - 1)) {
      this.bannerList.SelectElement(selectedIndex + 1);
    }
  }
}
export { DimensionBannerFormViewData };
export { EnListElement };
export { DimensionBannerFormView as default };

