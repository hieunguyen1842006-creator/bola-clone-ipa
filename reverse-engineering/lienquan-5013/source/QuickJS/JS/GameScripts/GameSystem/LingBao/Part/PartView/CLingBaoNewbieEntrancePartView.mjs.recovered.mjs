/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import CLingBaoSystem from "../../System/CLingBaoSystem.mjs";
import { appInstance } from "../../../../../MainApp.mjs";
import { bqlog } from "../../../../../Plugins/BqLog.mjs";

class CLingBaoNewbieEntrancePartViewData {
  constructor() {
    this.defaultSuitID = 0;
  }
}
class CLingBaoNewbieEntrancePartView extends CBusinessViewController {
  constructor() {
    this.effect = N.UI_BINDING;
    this.model = N.UI_BINDING;
    this.m_SacredAnimalSystem = undefined;
    this.m_lingbaoSys = undefined;
  }
  DoBusinessOpen() {
    this.m_SacredAnimalSystem = N.CSacredAnimalSystem.GetInstance();
    this.m_lingbaoSys = appInstance.GetSystem(CLingBaoSystem);
  }
  DoBusinessClose() {
    this.m_data.ModelViewPartLogic?.Stop();
  }
  RefreshUI() {
    this.RefreshModel();
  }
  RefreshModel() {
    if (!this.m_SacredAnimalSystem) {
      this.m_SacredAnimalSystem = N.CSacredAnimalSystem.GetInstance();
    }
    if (!this.m_lingbaoSys) {
      this.m_lingbaoSys = appInstance.GetSystem(CLingBaoSystem);
    }
    if (!this.m_data.ModelViewPartLogic) {
      this.m_data.ModelShowData = new N.CLingBaoOutfitSetData(1);
      this.m_data.ModelShowData.TakeOnLingBaoSuit(this.m_data.defaultSuitID);
      this.m_data.ModelViewPartLogic = new N.CSacredAnimalInteractPartLogic(0, this.m_data.ModelShowData);
      this.m_data.ModelViewPartLogic.SetRootTrans(this.model.WidgetTrans);
      this.m_data.ModelViewPartLogic.Start();
      this.m_data.ModelViewPartLogic.SetCanDragRotate(false);
      this.m_data.ModelViewPartLogic.SetCameraSizeByConfig(3);
      const animatorParam = new N.CLingBaoAnimatorInitialPram();
      animatorParam.m_BanTriggerAction = true;
      this.m_data.ModelViewPartLogic.m_sacredAnimalDisplayLogic.SetLingBaoAnimatorInitialParam(animatorParam);
      this.m_data.ModelViewPartLogic.TriggerWardrobeNoteNode(false);
      this.m_data.ModelViewPartLogic.TriggerMiniGameNoteNode(false);
    }
    bqlog.SGameLog.info("CLingBaoNewbieEntrancePartView RefreshModel end");
  }
}
export { CLingBaoNewbieEntrancePartViewData };
export { CLingBaoNewbieEntrancePartView as default };

