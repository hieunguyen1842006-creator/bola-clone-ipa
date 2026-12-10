/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

var HonorRoadItemDisplayWidgets;
var HonorRoadVideoDisplayWidgets;
var HonorRoadHeroSelectEffectWidgets;
(function (HonorRoadItemDisplayWidgets) {
  HonorRoadItemDisplayWidgets.EN_ItemCell = 0;
  HonorRoadItemDisplayWidgets[0] = "EN_ItemCell";
})(HonorRoadItemDisplayWidgets || (HonorRoadItemDisplayWidgets = {}));
(function (HonorRoadVideoDisplayWidgets) {
  HonorRoadVideoDisplayWidgets.EN_VideoPlayer = 0;
  HonorRoadVideoDisplayWidgets[0] = "EN_VideoPlayer";
  HonorRoadVideoDisplayWidgets.EN_VideoRoot = 1;
  HonorRoadVideoDisplayWidgets[1] = "EN_VideoRoot";
  HonorRoadVideoDisplayWidgets.EN_FullScreenMask = 2;
  HonorRoadVideoDisplayWidgets[2] = "EN_FullScreenMask";
})(HonorRoadVideoDisplayWidgets || (HonorRoadVideoDisplayWidgets = {}));
(function (HonorRoadHeroSelectEffectWidgets) {
  HonorRoadHeroSelectEffectWidgets.EN_imgHeroIcon = 0;
  HonorRoadHeroSelectEffectWidgets[0] = "EN_imgHeroIcon";
  HonorRoadHeroSelectEffectWidgets.EN_lblPlayerName = 1;
  HonorRoadHeroSelectEffectWidgets[1] = "EN_lblPlayerName";
  HonorRoadHeroSelectEffectWidgets.EN_mirrorHeroIcon = 2;
  HonorRoadHeroSelectEffectWidgets[2] = "EN_mirrorHeroIcon";
  HonorRoadHeroSelectEffectWidgets.EN_Effect = 3;
  HonorRoadHeroSelectEffectWidgets[3] = "EN_Effect";
})(HonorRoadHeroSelectEffectWidgets || (HonorRoadHeroSelectEffectWidgets = {}));
class CHonorRoadPreviewPartViewData {
  constructor() {
    this.level = 0;
    this.timeText = "";
    this.title = "";
    this.desc = "";
    this.icon = "";
    this.previewIcon = "";
    this.url = "";
    this.isVideo = false;
    this.rank5v5showGrade = 0;
    this.rank5v5star = 0;
    this.imageRewardType = 0;
    this.imageRewardId = 0;
    this.state = 0;
    this.rewards = undefined;
  }
}
class CHonorRoadPreviewPartView extends CBusinessViewController {
  constructor() {
    this.itemDesc = N.UI_BINDING;
    this.txtItemName = N.UI_BINDING;
    this.txtItemDesc = N.UI_BINDING;
    this.txtTime = N.UI_BINDING;
    this.itemNode1 = N.UI_BINDING;
    this.itemNode2 = N.UI_BINDING;
    this.itemNode3 = N.UI_BINDING;
    this.itemNode4 = N.UI_BINDING;
    this.itemNode5 = N.UI_BINDING;
    this.btnGoToCardBack = N.UI_BINDING;
    this.actorDisplayController = undefined;
    this.mPreviewUseable = undefined;
  }
  DoBusinessOpen() {
  }
  DoBusinessClose() {
    this.actorDisplayController?.Uninit();
    this.actorDisplayController = undefined;
    this.mPreviewUseable = undefined;
  }
  RefreshUI() {
    bqlog.SGameLog.info("CHonorRoadPreviewPartView RefreshUI");
    const level = this.m_data.level ?? (0);
    const itemNodes = [this.itemNode1, this.itemNode2, this.itemNode3, this.itemNode4, this.itemNode5];
    const iconPath = this.m_data.previewIcon ?? ("");
    bqlog.SGameLog.info("CHonorRoadPreviewPartView RefreshUI level: {0}, iconPath: {1}", level, iconPath);
    let i = 0;
    while (i < itemNodes.length) {
      const node = itemNodes[i];
      if (node === undefined) {
        continue;
      }
      if (node === null) {
        continue;
      }
      const isCurrent = (i + 1) === level;
      if (isCurrent) {
        if (iconPath.length > 0) {
          N.CUICommonSystem.SetObjImage(node.transform, iconPath, this.m_puertProxyView.m_belongedFormScript);
          node.gameObject.CustomSetActive(true);
        }
      } else {
        node.gameObject.CustomSetActive(false);
      }
    }
    this.txtItemName.text = N.CTextManager.GetInstance().GetText(this.m_data.title) ?? ("");
    this.txtItemDesc.text = N.CTextManager.GetInstance().GetText(this.m_data.desc) ?? ("");
    const timeText = this.m_data.timeText ?? ("");
    bqlog.SGameLog.info("CHonorRoadPreviewPartView RefreshUI timeText: {0}", timeText);
    this.txtTime.text = timeText;
    const isCardBack = this.m_data.imageRewardType === N.ResDataMacros.RES_HONOR_ROAD_REWARDS_IMAGE_TYPE_CARD_BACK;
    this.btnGoToCardBack.CustomSetActive(isCardBack);
    this.RefreshGoToCardBackRedDot(isCardBack);
  }
  RefreshGoToCardBackRedDot(isCardBack) {
    bqlog.SGameLog.info("[CHonorRoadPreviewPartView] RefreshGoToCardBackRedDot isCardBack: {0}", isCardBack);
    if (!this.btnGoToCardBack) {
      bqlog.SGameLog.info("[CHonorRoadPreviewPartView] RefreshGoToCardBackRedDot btnGoToCardBack is null, return");
      return;
    }
    if (!isCardBack) {
      bqlog.SGameLog.info("[CHonorRoadPreviewPartView] RefreshGoToCardBackRedDot not card back, del red dot");
      N.CUIRedDotSystem.DelRedDot(this.btnGoToCardBack);
      return;
    }
    const resId = this.m_data.imageRewardId ?? (0);
    const isUnlocked = N.CDimensionSystem.GetInstance().IsHonorRoadCardBackUnlocked(resId, 1);
    const clickedKey = `HonorRoad_GoToCardBack_Clicked_${resId}`;
    bqlog.SGameLog.info("[CHonorRoadPreviewPartView] RefreshGoToCardBackRedDot clickedKey: {0}", clickedKey);
    const isClicked = U.PlayerPrefs.GetInt(clickedKey, 0) !== 0;
    bqlog.SGameLog.info("[CHonorRoadPreviewPartView] RefreshGoToCardBackRedDot resId: {0}, isUnlocked: {1}, isClicked: {2}", resId, isUnlocked, isClicked);
    if (isUnlocked) {
      if (!isClicked) {
        bqlog.SGameLog.info("[CHonorRoadPreviewPartView] RefreshGoToCardBackRedDot add red dot");
        N.CUIRedDotSystem.AddRedDot(this.btnGoToCardBack, N.enRedDotPos.enTopRight);
        return;
      }
    }
    bqlog.SGameLog.info("[CHonorRoadPreviewPartView] RefreshGoToCardBackRedDot del red dot");
    N.CUIRedDotSystem.DelRedDot(this.btnGoToCardBack);
  }
}
export { CHonorRoadPreviewPartViewData };
export { CHonorRoadPreviewPartView as default };

