/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { enEntryType } from "./CSuperSaturdayHomePagePartView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { CSuperSaturdayHomePagePreviewBounsElementViewData } from "./CSuperSaturdayHomePagePreviewBounsElementView.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CSuperSaturdayHomePageElementViewData {
  constructor() {
    this.m_entryType = enEntryType.jumpActivity;
    this.m_activityEntranceImageUrls = [];
    this.m_isCustomCompetitionOpen = false;
  }
}
class CSuperSaturdayHomePageElementView extends CBusinessViewController {
  constructor() {
    this.jumpActivityElement = N.UI_BINDING;
    this.freeResElement = N.UI_BINDING;
    this.previewBonusElement = N.UI_BINDING;
    this.customCompetitionElement = N.UI_BINDING;
    this.jumpActivityScrollImageList = N.UI_BINDING;
    this.jumpActivityPreviewImage = N.UI_BINDING;
    this.customCompetitionJumpText = N.UI_BINDING;
    this.customPreviewImage = N.UI_BINDING;
    this.customeFirstTitle = N.UI_BINDING;
  }
  RefreshUI() {
    this.jumpActivityElement.gameObject.CustomSetActive(false);
    this.freeResElement.gameObject.CustomSetActive(false);
    this.previewBonusElement.gameObject.CustomSetActive(false);
    this.customCompetitionElement.gameObject.CustomSetActive(false);
    if (this.m_data.m_entryType === enEntryType.jumpActivity) {
      this.jumpActivityElement.gameObject.CustomSetActive(true);
      const imagesCount = this.m_data.m_activityEntranceImageUrls.length;
      if (imagesCount === 1) {
        this.jumpActivityPreviewImage.gameObject.CustomSetActive(true);
        this.jumpActivityScrollImageList.gameObject.CustomSetActive(false);
        this.jumpActivityPreviewImage.SetImageUrl(this.m_data.m_activityEntranceImageUrls[0]);
      } else {
        if (imagesCount > 1) {
          this.jumpActivityPreviewImage.gameObject.CustomSetActive(false);
          this.jumpActivityScrollImageList.gameObject.CustomSetActive(true);
          this.jumpActivityScrollImageList.SetElementAmount(imagesCount);
          let i = 0;
          if (i < imagesCount) {
            const scrollImageElement = this.jumpActivityScrollImageList.GetElemenet(i);
            if (!scrollImageElement) {
              scrollImageElement.transform.Find("Image").GetComponent(puerts.$typeof(N.CUIHttpImageScript)).SetImageUrl(this.m_data.m_activityEntranceImageUrls[i]);
            }
            i++;
            if (this.m_data.m_entryType === enEntryType.FreeRes) {
              this.freeResElement.gameObject.CustomSetActive(true);
            } else {
              if (this.m_data.m_entryType === enEntryType.PreviewBonus) {
                this.previewBonusElement.gameObject.CustomSetActive(true);
                const listScr = N.Utility.FindChild(this.previewBonusElement.gameObject, "bg/List")?.GetComponent(puerts.$typeof(N.CUIListScript));
                const aloneIcon = N.Utility.FindChild(this.previewBonusElement.gameObject, "bg/PreviewImage/Icon");
                const system = N.CSuperSaturdaySystem.instance;
                const dataList = system?.GetBonusConfig();
                bqlog.SGameLog.info(`[SuperSaturday][CSuperSaturdayHomePageElementView] 奖励加成数量：${dataList?.Count}`);
                if (dataList) {
                  if (dataList.Count == 1) {
                    N.CUICommonSystem.SetObjActive(listScr.gameObject, false);
                    N.CUICommonSystem.SetObjActive(aloneIcon.gameObject, true);
                    N.CUICommonSystem.SetObjImage(aloneIcon, `UGUI/Form/HOK/178_SuperSaturday/Sprite/EntranceBouns/${dataList.get_Item(0).szIconID}`, this.m_puertProxyView.m_belongedFormScript);
                    const tips = N.Utility.FindChild(this.previewBonusElement.gameObject, "bg/PreviewImage/Icon/Bg/tips");
                    N.CUICommonSystem.SetObjText(tips, dataList.get_Item(0).szTitleText);
                  }
                } else {
                  if (dataList) {
                    if (dataList.Count >= 2) {
                      N.CUICommonSystem.SetObjActive(listScr.gameObject, true);
                      N.CUICommonSystem.SetObjActive(aloneIcon.gameObject, false);
                      const elementAmount = 2;
                      listScr.SetElementAmount(elementAmount);
                      i = 0;
                      if (i < elementAmount) {
                        const elementView = appInstance.GetTsView(listScr.GetElemenet(i).transform.GetComponent(puerts.$typeof(N.CUITsComponent)));
                        const elementViewData = new CSuperSaturdayHomePagePreviewBounsElementViewData();
                        if (i === 0) {
                          elementViewData.totalBuffCount = dataList.Count;
                          elementViewData.buffCount = 1;
                          elementViewData.resInfo.push([dataList.get_Item(i).szIconID, dataList.get_Item(i).szTitleText]);
                        } else {
                          elementViewData.totalBuffCount = dataList.Count;
                          elementViewData.buffCount = dataList.Count - 1;
                          for (let j = 1; j < dataList.Count; j++) {
                            if (!(j < 3)) {
                              break;
                            }
                            elementViewData.resInfo.push([dataList.get_Item(j).szIconID, dataList.get_Item(j).szTitleText]);
                          }
                        }
                        elementView.SetData(elementViewData);
                        i++;
                        if (this.m_data.m_entryType === enEntryType.CustomCompetition) {
                          this.customCompetitionElement.gameObject.CustomSetActive(true);
                        }
                      }
                    }
                  }
                }
              }
              if (this.m_data.m_entryType === enEntryType.CustomCompetition) {
                this.customCompetitionElement.gameObject.CustomSetActive(true);
              }
            }
          }
        }
      }
    }
    if (this.m_data.m_entryType === enEntryType.FreeRes) {
      this.freeResElement.gameObject.CustomSetActive(true);
    } else {
      if (this.m_data.m_entryType === enEntryType.PreviewBonus) {
        this.previewBonusElement.gameObject.CustomSetActive(true);
        listScr = N.Utility.FindChild(this.previewBonusElement.gameObject, "bg/List")?.GetComponent(puerts.$typeof(N.CUIListScript));
        aloneIcon = N.Utility.FindChild(this.previewBonusElement.gameObject, "bg/PreviewImage/Icon");
        system = N.CSuperSaturdaySystem.instance;
        dataList = system?.GetBonusConfig();
        bqlog.SGameLog.info(`[SuperSaturday][CSuperSaturdayHomePageElementView] 奖励加成数量：${dataList?.Count}`);
        if (dataList) {
          if (dataList.Count == 1) {
            N.CUICommonSystem.SetObjActive(listScr.gameObject, false);
            N.CUICommonSystem.SetObjActive(aloneIcon.gameObject, true);
            N.CUICommonSystem.SetObjImage(aloneIcon, `UGUI/Form/HOK/178_SuperSaturday/Sprite/EntranceBouns/${dataList.get_Item(0).szIconID}`, this.m_puertProxyView.m_belongedFormScript);
            tips = N.Utility.FindChild(this.previewBonusElement.gameObject, "bg/PreviewImage/Icon/Bg/tips");
            N.CUICommonSystem.SetObjText(tips, dataList.get_Item(0).szTitleText);
          }
        } else {
          if (dataList) {
            if (dataList.Count >= 2) {
              N.CUICommonSystem.SetObjActive(listScr.gameObject, true);
              N.CUICommonSystem.SetObjActive(aloneIcon.gameObject, false);
              elementAmount = 2;
              listScr.SetElementAmount(elementAmount);
              i = 0;
              if (i < elementAmount) {
                elementView = appInstance.GetTsView(listScr.GetElemenet(i).transform.GetComponent(puerts.$typeof(N.CUITsComponent)));
                elementViewData = new CSuperSaturdayHomePagePreviewBounsElementViewData();
                if (i === 0) {
                  elementViewData.totalBuffCount = dataList.Count;
                  elementViewData.buffCount = 1;
                  elementViewData.resInfo.push([dataList.get_Item(i).szIconID, dataList.get_Item(i).szTitleText]);
                } else {
                  elementViewData.totalBuffCount = dataList.Count;
                  elementViewData.buffCount = dataList.Count - 1;
                  for (j = 1; j < dataList.Count; j++) {
                    if (!(j < 3)) {
                      break;
                    }
                    elementViewData.resInfo.push([dataList.get_Item(j).szIconID, dataList.get_Item(j).szTitleText]);
                  }
                }
                elementView.SetData(elementViewData);
                i++;
                if (this.m_data.m_entryType === enEntryType.CustomCompetition) {
                  this.customCompetitionElement.gameObject.CustomSetActive(true);
                }
              }
            }
          }
        }
      }
      if (this.m_data.m_entryType === enEntryType.CustomCompetition) {
        this.customCompetitionElement.gameObject.CustomSetActive(true);
      }
    }
  }
}
export { CSuperSaturdayHomePageElementViewData };
export { CSuperSaturdayHomePageElementView as default };

