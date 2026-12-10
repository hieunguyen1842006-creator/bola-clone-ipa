/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";

var HonorRoadGradeInfoCellWidgets;
(function (HonorRoadGradeInfoCellWidgets) {
  HonorRoadGradeInfoCellWidgets.EN_Img_Icon = 0;
  HonorRoadGradeInfoCellWidgets[0] = "EN_Img_Icon";
  HonorRoadGradeInfoCellWidgets.EN_Txt_Title = 1;
  HonorRoadGradeInfoCellWidgets[1] = "EN_Txt_Title";
  HonorRoadGradeInfoCellWidgets.EN_Img_Star = 2;
  HonorRoadGradeInfoCellWidgets[2] = "EN_Img_Star";
  HonorRoadGradeInfoCellWidgets.EN_Txt_Count = 3;
  HonorRoadGradeInfoCellWidgets[3] = "EN_Txt_Count";
  HonorRoadGradeInfoCellWidgets.EN_Btn_Tips = 4;
  HonorRoadGradeInfoCellWidgets[4] = "EN_Btn_Tips";
  HonorRoadGradeInfoCellWidgets.EN_Txt_Desc = 5;
  HonorRoadGradeInfoCellWidgets[5] = "EN_Txt_Desc";
  HonorRoadGradeInfoCellWidgets.EN_RankCon = 6;
  HonorRoadGradeInfoCellWidgets[6] = "EN_RankCon";
  HonorRoadGradeInfoCellWidgets.EN_Eft_Light = 7;
  HonorRoadGradeInfoCellWidgets[7] = "EN_Eft_Light";
  HonorRoadGradeInfoCellWidgets.EN_Img_Icon_Effect_baodian = 8;
  HonorRoadGradeInfoCellWidgets[8] = "EN_Img_Icon_Effect_baodian";
  HonorRoadGradeInfoCellWidgets.EN_Img_Icon_Effect_beijing = 9;
  HonorRoadGradeInfoCellWidgets[9] = "EN_Img_Icon_Effect_beijing";
  HonorRoadGradeInfoCellWidgets.EN_Img_Icon_Effect = 10;
  HonorRoadGradeInfoCellWidgets[10] = "EN_Img_Icon_Effect";
})(HonorRoadGradeInfoCellWidgets || (HonorRoadGradeInfoCellWidgets = {}));
class CHonorRoadGradeInfoFormViewData {
  constructor() {
    this.maxShowGrade5v5 = 0;
    this.maxStar5v5 = 0;
    this.maxShowGrade10v10 = 0;
    this.maxStar10v10 = 0;
    this.star10v10from16 = 0;
  }
}
class CHonorRoadGradeInfoFormView extends CBusinessViewController {
  constructor() {
    this.cellCenter = N.UI_BINDING;
    this.cellLeft = N.UI_BINDING;
    this.cellRight = N.UI_BINDING;
  }
  RefreshUI() {
    const highestGrade = N.CHonorRoadSystem.CalcHighestGrade(this.m_data.maxShowGrade5v5, this.m_data.maxStar5v5, this.m_data.maxShowGrade10v10, this.m_data.maxStar10v10);
    this.RefreshCell(this.cellCenter, N.CHonorRoadSystem.enHonorRoadShowGradeType.EN_5V5, highestGrade === N.CHonorRoadSystem.enHonorRoadShowGradeType.EN_5V5);
    this.RefreshCell(this.cellLeft, N.CHonorRoadSystem.enHonorRoadShowGradeType.EN_10V10, highestGrade === N.CHonorRoadSystem.enHonorRoadShowGradeType.EN_10V10);
    N.CUICommonSystem.SetObjActive(this.cellRight, false);
  }
  RefreshCell(cell, type, selected) {
    const panel = cell.GetComponent(puerts.$typeof(N.CUIPanel));
    N.CUICommonSystem.SetObjActive(panel.GetWidget(HonorRoadGradeInfoCellWidgets.EN_Img_Icon_Effect_beijing), selected);
    N.CUICommonSystem.SetObjActive(panel.GetWidget(HonorRoadGradeInfoCellWidgets.EN_Img_Icon_Effect), selected);
    N.CUICommonSystem.SetObjActive(panel.GetWidget(HonorRoadGradeInfoCellWidgets.EN_Img_Icon_Effect_baodian), selected);
    let isKingGrade = false;
    if (type === N.CHonorRoadSystem.enHonorRoadShowGradeType.EN_5V5) {
      isKingGrade = N.CLadderSystem.IsKingGrade(this.m_data.maxShowGrade5v5);
      const particleScript = panel.GetWidget(HonorRoadGradeInfoCellWidgets.EN_Img_Icon).GetComponent(puerts.$typeof(N.CUIParticleScript));
      particleScript.SetLogicScale(0.7, true);
      N.CUICommonSystem.SetTextContent(panel.GetWidget(HonorRoadGradeInfoCellWidgets.EN_Txt_Title), N.CTextManager.GetInstance().GetText("HonorRoad_GradeInfo_Title_5V5"));
      N.CUICommonSystem.SetObjActive(panel.GetWidget(HonorRoadGradeInfoCellWidgets.EN_Img_Star), isKingGrade);
      N.CUICommonSystem.SetObjActive(panel.GetWidget(HonorRoadGradeInfoCellWidgets.EN_Txt_Count), isKingGrade);
      N.CUICommonSystem.SetObjActive(panel.GetWidget(HonorRoadGradeInfoCellWidgets.EN_Btn_Tips), false);
      N.CUICommonSystem.SetObjActive(panel.GetWidget(HonorRoadGradeInfoCellWidgets.EN_Txt_Desc), !isKingGrade);
      N.CUICommonSystem.SetTextContent(panel.GetWidget(HonorRoadGradeInfoCellWidgets.EN_Txt_Count), this.m_data.maxStar5v5.toString());
    }
  }
}
export { CHonorRoadGradeInfoFormViewData };
export { CHonorRoadGradeInfoFormView as default };

