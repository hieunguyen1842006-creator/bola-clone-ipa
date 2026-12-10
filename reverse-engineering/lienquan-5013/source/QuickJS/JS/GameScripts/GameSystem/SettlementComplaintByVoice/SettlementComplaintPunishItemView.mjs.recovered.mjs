/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../Plugins/BqLog.mjs";

class SettlementComplaintPunishItemView extends CBusinessViewController {
  constructor() {
    this.text2Cnt = N.UI_BINDING;
    this.text2Type = N.UI_BINDING;
    this.iconMark = N.UI_BINDING;
  }
  static GetCreditPrivilegeResourceDic() {
    if (SettlementComplaintPunishItemView.creditPrivilegeResourceDic != null) {
      return SettlementComplaintPunishItemView.creditPrivilegeResourceDic;
    }
    const dic = new Map();
    const dataMap = N.GameDataMgr.tableManager.creditCreditPrivilegeResourceConfDatabin;
    if (dataMap != null) {
      if (dataMap.Count > 0) {
        const emr = dataMap.GetEnumerator();
        while (emr.MoveNext()) {
          const originData = emr.Current.Value;
          const dwPrivilegeType = originData.dwPrivilegeType;
          if (!(dwPrivilegeType != null)) {
            continue;
          }
          if (!(dwPrivilegeType !== 0)) {
            continue;
          }
          dic.set(dwPrivilegeType, { dwPrivilegeType: dwPrivilegeType, szText: originData.szText, szIcon: originData.szIcon });
        }
      }
    }
    SettlementComplaintPunishItemView.creditPrivilegeResourceDic = dic;
    return dic;
  }
  RefreshUI() {
    if (!this.m_data) {
      return;
    }
    if ("punishType" in this.m_data) {
      this.UpdateViewPunishSegment(this.m_data);
      return;
    }
    this.UpdateViewLostRights(this.m_data);
  }
  static GetIconFirstPrefKey() {
    const roleInfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    if (roleInfo == null) {
      bqlog.SGameLog.info("[SettlementSystem][PunishItem] GetIconFirstPrefKey no roleInfo");
      return null;
    }
    return "".concat(SettlementComplaintPunishItemView.k_IconFirstShownPrefKeyPrefix, roleInfo.playerUllUID);
  }
  TryHandleIconFirst() {
    const key = SettlementComplaintPunishItemView.GetIconFirstPrefKey();
    if (key == null) {
      return;
    }
    const shown = U.PlayerPrefs.GetInt(key, 0);
    if (shown !== 0) {
      bqlog.SGameLog.info("[SettlementSystem][PunishItem] TryHandleIconFirst already shown");
      return;
    }
    if (this.text2Type == null) {
      return;
    }
    const iconFirst = this.text2Type.transform.parent?.Find("IconFirst");
    if (iconFirst != null) {
      iconFirst.gameObject.CustomSetActive(true);
    }
    U.PlayerPrefs.SetInt(key, 1);
  }
  UpdateViewPunishSegment(segment) {
    if (this.text2Cnt != null) {
      this.TryHandleIconFirst();
      if (segment.punishType === 1) {
        this.text2Cnt.text = `-${segment.punishValue}`;
        this.text2Type.text = N.CTextManager.instance.GetText("Complaint_Feedback_Key_Desc_2");
      } else {
        if (segment.punishType === 2) {
          this.text2Cnt.text = `-${segment.punishValue}`;
          this.text2Type.text = N.CTextManager.instance.GetText("Complaint_ChatControl_Key");
          const text2TypeHour = this.text2Type.transform.parent.Find("Text2TypeHour");
          if (text2TypeHour != null) {
            text2TypeHour.gameObject.CustomSetActive(true);
            const hourText = text2TypeHour.GetComponent(puerts.$typeof(U.UI.Text));
            if (hourText != null) {
              hourText.text = N.CTextManager.instance.GetText("Complaint_Hour_Key");
              this.text2Cnt.text = `${segment.punishValue}`;
            }
          }
        } else {
          this.text2Cnt.text = `${segment.punishValue}`;
        }
      }
      this.text2Cnt.gameObject.CustomSetActive(true);
    }
    bqlog.SGameLog.info("[SettlementSystem][PunishItem] UpdateViewPunishSegment punishType={0}, punishValue={1}", segment.punishType, segment.punishValue);
  }
  UpdateViewLostRights(data) {
    if (!data?.creditPrivilegeType) {
      this.m_puertProxyView.gameObject.CustomSetActive(false);
      return;
    }
    if (this.text2Cnt != null) {
      this.text2Cnt.gameObject.CustomSetActive(false);
    }
    if (this.iconMark != null) {
      this.iconMark.CustomSetActive(false);
    }
    const privilegeResourceDic = SettlementComplaintPunishItemView.GetCreditPrivilegeResourceDic();
    const privilegeResourceCfg = privilegeResourceDic.get(data.creditPrivilegeType);
    if (!privilegeResourceCfg) {
      this.m_puertProxyView.gameObject.CustomSetActive(false);
      bqlog.SGameLog.info("[SettlementSystem][PunishItem] UpdateViewLostRights no cfg for type={0}", data.creditPrivilegeType);
      return;
    }
    if (this.text2Type != null) {
      this.text2Type.gameObject.CustomSetActive(true);
      this.text2Type.text = N.CTextManager.instance.GetText(privilegeResourceCfg.szText);
      bqlog.SGameLog.info("[SettlementSystem][PunishItem] UpdateViewLostRights text: {}", privilegeResourceCfg.szText);
    }
    if (this.iconMark != null) {
      try {
        const iconImage = this.iconMark.GetComponent(puerts.$typeof(U.UI.Image));
        if (iconImage != null) {
          const spritePath = SettlementComplaintPunishItemView.iconPath + privilegeResourceCfg.szIcon;
          N.CUIUtility.SetImageSprite(iconImage, spritePath, this.m_puertProxyView.m_belongedFormScript);
          bqlog.SGameLog.info("[SettlementSystem][PunishItem] SetImageSprite path: {}", spritePath);
        }
      } catch (e) {
        bqlog.SGameLog.info("[SettlementSystem][PunishItem] SetImageSprite failed: {0}", String(e));
      }
    }
    bqlog.SGameLog.info("[SettlementSystem][PunishItem] UpdateViewLostRights type={0}, text={1}", data.creditPrivilegeType, privilegeResourceCfg.szText);
  }
}
SettlementComplaintPunishItemView.creditPrivilegeResourceDic = null;
SettlementComplaintPunishItemView.iconPath = "UGUI/Sprite/Dynamic/Complaint/";
SettlementComplaintPunishItemView.k_IconFirstShownPrefKeyPrefix = "SettlementComplaintPunishItem_IconFirstShown_";
let _default_ = SettlementComplaintPunishItemView;
export { _default_ as default };

