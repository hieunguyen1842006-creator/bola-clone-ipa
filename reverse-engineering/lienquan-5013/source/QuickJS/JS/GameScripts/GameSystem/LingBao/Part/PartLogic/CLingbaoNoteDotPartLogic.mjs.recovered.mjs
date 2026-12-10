/* ===== Module: <prebuilt-mod> ===== */
import { CPartLogic } from "gameframework";
import CLingbaoNoteDotPartView from "../PartView/CLingbaoNoteDotPartView.mjs";
import { CLingbaoNoteDotPartViewData } from "../PartView/CLingbaoNoteDotPartView.mjs";
import { appInstance } from "../../../../../MainApp.mjs";
import { CLingBaoNewlyAcquiredAssetNode } from "../../View/CLingBaoWardrobeFormView.mjs";

class CLingbaoNoteDotPartLogic extends CPartLogic {
  constructor() {
    this.m_data = new CLingbaoNoteDotPartViewData();
  }
  SetView(cmp) {
    return new CLingbaoNoteDotPartView(cmp);
  }
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    appInstance.AddEventHandler(N.EventIDNew.LINGBAO_WARDROBE_NOTEDATA_UPDATE, this.OnNodeDataUpdate, this);
    appInstance.AddUIEventListener(216665506, this.OnNodeDataClick, this);
    var paramData;
    if (this.m_startParam instanceof CLingBaoNewlyAcquiredAssetNode) {
      paramData = this.m_startParam;
      this.m_data.noteData = paramData;
    }
    this.m_view.SetData(this.m_data);
  }
  DoStop() {
    appInstance.RemoveEventHandler(N.EventIDNew.LINGBAO_WARDROBE_NOTEDATA_UPDATE, this.OnNodeDataUpdate, this);
    appInstance.RemoveUIEventListener(216665506, this.OnNodeDataClick, this);
    super.DoStop();
  }
  OnNodeDataUpdate() {
    this.m_view.SetData(this.m_data);
  }
  OnNodeDataClick(_uiEvent) {
    const paramNodeData = _uiEvent.m_customizedParams;
    if (this.m_data.noteData) {
      if (paramNodeData) {
        if (this.m_data.noteData.id === paramNodeData.id) {
          if (this.m_data.noteData.count >= 1) {
            appInstance.BroadCastEvent2(N.EventIDNew.LINGBAO_WARDROBE_NOTEDATA_CHANGED, CSharp.System.Int32, this.m_data.noteData.formType, CSharp.System.Int32, this.m_data.noteData.id);
          }
        }
      }
    }
  }
}
export { CLingbaoNoteDotPartLogic as default };

