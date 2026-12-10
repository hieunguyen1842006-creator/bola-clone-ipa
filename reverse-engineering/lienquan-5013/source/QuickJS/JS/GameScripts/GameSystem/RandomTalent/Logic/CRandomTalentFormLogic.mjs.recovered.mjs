/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import CRandomTalentFormView from "../View/CRandomTalentFormView.mjs";
import { CRandomTalentFormViewData } from "../View/CRandomTalentFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";
import CRandomTalentAlbumPartLogic from "../Part/Logic/CRandomTalentAlbumPartLogic.mjs";

class CRandomTalentFormLogic extends CFormLogic {
  constructor() {
    this.m_data = new CRandomTalentFormViewData();
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/205_RandomTalent/Form/RandomTalentForm.prefab";
  }
  SetView(cmp) {
    return new CRandomTalentFormView(cmp);
  }
  OnEnter() {
    bqlog.SGameLog.info("[CRandomTalentForm] OnEnter");
    appInstance.AddUIEventListener(860397901, this.OnClose, this);
    this.InitData();
    this.m_view.SetData(this.m_data);
    this.LoadPart(this.m_data.curMenuType);
  }
  OnLeave() {
    bqlog.SGameLog.info("[CRandomTalentForm] OnLeave");
    appInstance.RemoveUIEventListener(860397901, this.OnClose, this);
    if (this.m_data.partLogics) {
      for (const partLogic of this.m_data.partLogics) {
        partLogic?.DoStop();
      }
    }
    N.OLDSYS_CUIEventManager.GetInstance().DispatchUIEvent(35763);
  }
  InitData() {
    const temp = new CRandomTalentAlbumPartLogic();
    this.m_data.partLogics = [temp];
    this.m_data.m_NwTrans = [this.m_view.randomTalentAlbumPart];
  }
  OnClose(_uiEvent) {
    this.Stop();
  }
  LoadPart(menuType) {
    const index = menuType;
    if (!this.m_data.m_NwTrans) {
      bqlog.SGameLog.info("[CRandomTalentForm] nwtrans isn't init");
      return;
    }
    if (!this.m_data.partLogics) {
      bqlog.SGameLog.info("[CRandomTalentForm] partLogic isn't init");
      return;
    }
    if (index < 0 || (index >= this.m_data.partLogics.length)) {
      bqlog.SGameLog.info(`[CRandomTalentForm] menuType map partLogic index out of range,and the range is [0,${this.m_data.partLogics.length})`);
      return;
    }
    if (index < 0 || (index >= this.m_data.m_NwTrans.length)) {
      bqlog.SGameLog.info(`[CRandomTalentForm] menuType map nwtrans index out of range,and the range is [0,${this.m_data.m_NwTrans.length})`);
      return;
    }
    for (const partLogic of this.m_data.partLogics) {
      partLogic?.DoStop();
    }
    for (let i = 0; i < this.m_data.m_NwTrans.length; i++) {
      if (i === index) {
        N.CUICommonSystem.SetObjActive(this.m_data.m_NwTrans[i].transform, true);
      } else {
        N.CUICommonSystem.SetObjActive(this.m_data.m_NwTrans[i].transform, false);
      }
    }
    bqlog.SGameLog.info(`[CRandomTalentForm] LoadPart menuType = ${menuType}`);
    const transForm = this.m_data.m_NwTrans[index].LoadAndGetWidgetTrans();
    bqlog.SGameLog.info(`[CRandomTalentForm] LoadPart transForm = ${transForm.name}`);
    this.m_data.partLogics[index].SetRootTrans(transForm);
    this.m_data.partLogics[index].DoStart();
  }
}
export { CRandomTalentFormLogic as default };

