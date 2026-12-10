/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import CLingBaoSystem from "../System/CLingBaoSystem.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

var enUIComponentWidgets_ListElement;
class CLingBaoSuitFeatureFormViewData {
  constructor() {
    this.suitId = 0;
  }
}
(function (enUIComponentWidgets_ListElement) {
  enUIComponentWidgets_ListElement.EN_Title_0 = 0;
  enUIComponentWidgets_ListElement[0] = "EN_Title_0";
  enUIComponentWidgets_ListElement.EN_ContentDesc_1 = 1;
  enUIComponentWidgets_ListElement[1] = "EN_ContentDesc_1";
  enUIComponentWidgets_ListElement.EN_Line_2 = 2;
  enUIComponentWidgets_ListElement[2] = "EN_Line_2";
})(enUIComponentWidgets_ListElement || (enUIComponentWidgets_ListElement = {}));
class CLingBaoSuitFeatureFormView extends CBusinessViewController {
  constructor() {
    this.suitFearureList = N.UI_BINDING;
    this.listAdapterNum = N.UI_BINDING;
    this.elementHeight = N.UI_BINDING;
    this.listTransform = N.UI_BINDING;
    this.validFeatureArray = [];
  }
  DoBusinessInit() {
    appInstance.AddUIEventListener(1203742189, this.OnListElementValite, this);
  }
  DoBusinessUninit() {
    appInstance.RemoveUIEventListener(1203742189, this.OnListElementValite, this);
  }
  OnListElementValite(event) {
    if (!event) {
      return;
    }
    const index = event.m_srcWidgetIndexInBelongedList;
    if (index < 0 || (index >= this.validFeatureArray.length)) {
      return;
    }
    const featureId = this.validFeatureArray[index];
    const featureData = N.CLingBaoUtility.GetLingBaoFeatureConf(featureId);
    const listElementGo = this.suitFearureList.GetElemenet(index);
    if (!listElementGo) {
      return;
    }
    N.CUICommonSystem.SetObjText(listElementGo.GetWidget(enUIComponentWidgets_ListElement.EN_Title_0), N.CTextManager.instance.GetText(featureData.szDetailTitle));
    N.CUICommonSystem.SetObjText(listElementGo.GetWidget(enUIComponentWidgets_ListElement.EN_ContentDesc_1), N.CTextManager.instance.GetText(featureData.szDetailDesc));
    if (index === (this.validFeatureArray.length - 1)) {
      listElementGo.GetWidget(enUIComponentWidgets_ListElement.EN_Line_2).SetActive(false);
      return;
    }
    listElementGo.GetWidget(enUIComponentWidgets_ListElement.EN_Line_2).SetActive(true);
  }
  RefreshUI() {
    if (!this.m_data) {
      return;
    }
    const lingBaoSys = appInstance.GetSystem(CLingBaoSystem);
    if (!lingBaoSys) {
      return;
    }
    const suitCfgData = lingBaoSys.suitMap.get(this.m_data.suitId);
    if (suitCfgData === null || (suitCfgData === undefined)) {
      bqlog.SGameLog.info("[LingBao] error suitCfgData is null  id:{0}", this.m_data.suitId);
      return;
    }
    const suitFeatureArray = suitCfgData.Features;
    this.validFeatureArray = [];
    for (let i = 0; i < suitFeatureArray.length; i++) {
      if (suitFeatureArray[i] > 0) {
        this.validFeatureArray.push(suitFeatureArray[i]);
      }
    }
    this.SetListHeight(this.validFeatureArray.length);
    this.suitFearureList.SetElementAmount(this.validFeatureArray.length);
  }
  SetListHeight(arraySize) {
    const realSize = (arraySize > this.listAdapterNum ? this.listAdapterNum : arraySize);
    const computeHeight = this.elementHeight * realSize;
    this.listTransform.SetSizeWithCurrentAnchors(U.RectTransform.Axis.Vertical, computeHeight);
  }
}
export { CLingBaoSuitFeatureFormViewData };
export { CLingBaoSuitFeatureFormView as default };

