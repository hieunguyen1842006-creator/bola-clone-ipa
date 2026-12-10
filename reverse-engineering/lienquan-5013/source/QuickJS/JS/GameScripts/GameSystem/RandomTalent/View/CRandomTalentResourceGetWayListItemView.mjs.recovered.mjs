/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import CRandomTalentBusinessLogic from "../Business/CRandomTalentBusinessLogic.mjs";
import { RandomTalentJumpCache } from "../Business/CRandomTalentBusinessLogic.mjs";
import CRandomTalentAlbumPartLogic from "../Part/Logic/CRandomTalentAlbumPartLogic.mjs";

class CRandomTalentResourceGetWayListItemViewData {
  constructor() {
    this.jumpDesc = "";
    this.entranceType = 0;
    this.targetId = 0;
    this.targetId2 = 0;
    this.needJump = false;
  }
}
class CRandomTalentResourceGetWayListItemView extends CBusinessViewController {
  constructor() {
    this.imgIcon = N.UI_BINDING;
    this.desc = N.UI_BINDING;
    this.count = N.UI_BINDING;
    this.btn = N.UI_BINDING;
  }
  RefreshUI() {
    N.CUICommonSystem.SetTextContent(this.desc.gameObject, this.m_data.jumpDesc);
    this.btn.RegisterMethodUnique(N.enUIEventType.Click, this.JumpForm.bind(this));
    this.btn.gameObject.CustomSetActive(this.m_data.needJump);
  }
  JumpForm(_uievent) {
    if (N.CRoomSystem.GetInstance().IsInRoom) {
      N.CMessageBoxHelper.instance.OpenTips(N.CTextManager.GetInstance().GetText("RandomTalentJumpShopLimit"), true);
      return;
    }
    const albumPartLogic = CRandomTalentAlbumPartLogic.GetInstance();
    if (albumPartLogic) {
      const cache = new RandomTalentJumpCache();
      cache.leftTypeValue = albumPartLogic.GetCurLeftType();
      cache.selectedTalentId = albumPartLogic.GetCurSelectedTalentId();
      CRandomTalentBusinessLogic.SetJumpCache(cache);
    }
    N.OLDSYS_CUIEventManager.GetInstance().DispatchUIEvent(484);
    N.CUICommonSystem.JumpForm(this.m_data.entranceType, this.m_data.targetId, this.m_data.targetId2);
  }
}
export { CRandomTalentResourceGetWayListItemViewData };
export { CRandomTalentResourceGetWayListItemView as default };

