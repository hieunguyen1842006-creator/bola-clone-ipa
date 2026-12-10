/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

var enRandomTalentMenuType;
(function (enRandomTalentMenuType) {
  enRandomTalentMenuType.Album = 0;
  enRandomTalentMenuType[0] = "Album";
  enRandomTalentMenuType.Max = 1;
  enRandomTalentMenuType[1] = "Max";
})(enRandomTalentMenuType || (enRandomTalentMenuType = {}));
class CRandomTalentMenuData {
  constructor() {
    this.name = "";
    this.type = enRandomTalentMenuType.Album;
  }
}
class CRandomTalentFormViewData {
  constructor() {
    this.menuData = [];
    this.curMenuType = enRandomTalentMenuType.Album;
    this.partLogics = undefined;
    this.m_NwTrans = undefined;
  }
}
class CRandomTalentFormView extends CBusinessViewController {
  constructor() {
    this.randomTalentAlbumPart = N.UI_BINDING;
  }
  DoBusinessInit() {
    bqlog.SGameLog.info("[CRandomTalentForm] DoBusinessInit");
  }
  DoBusinessUninit() {
    bqlog.SGameLog.info("[CRandomTalentForm] DoBusinessUninit");
  }
  DoBusinessOpen() {
    bqlog.SGameLog.info("[CRandomTalentForm] DoBusinessOpen");
  }
  DoBusinessClose() {
    bqlog.SGameLog.info("[CRandomTalentForm] DoBusinessClose");
  }
  RefreshUI() {
  }
}
export { enRandomTalentMenuType };
export { CRandomTalentMenuData };
export { CRandomTalentFormViewData };
export { CRandomTalentFormView as default };

