/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";

class DimensionBattlePreviewFormViewData {
  constructor() {
    this.heroId = 0;
  }
}
class DimensionBattlePreviewFormView extends CBusinessViewController {
  constructor() {
    this.image3DJuNeiNode = N.UI_BINDING;
  }
  RefreshUI() {
    this.RefreshPreviewArea();
  }
  RefreshPreviewArea() {
  }
}
export { DimensionBattlePreviewFormViewData };
export { DimensionBattlePreviewFormView as default };

