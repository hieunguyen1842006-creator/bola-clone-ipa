/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import CLingBaoSystem from "../System/CLingBaoSystem.mjs";
import { Utils } from "../../../Util/Util.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";
import CachableBinder from "../../../Util/cachableBinder.mjs";

var enCLingBaoNewlyAcquiredAssetNodeTag;
var enLingBaoWardrobeSuitPartListElement_Widgets;
var enLingBaoWardrobeAssetTypeListElement_Widgets;
var enLingBaoWardrobeSkinListElement_Widgets;
var enLingBaoWardrobeUIColotPlanListElement_Widgets;
(function (enCLingBaoNewlyAcquiredAssetNodeTag) {
  enCLingBaoNewlyAcquiredAssetNodeTag.root = 0;
  enCLingBaoNewlyAcquiredAssetNodeTag[0] = "root";
  enCLingBaoNewlyAcquiredAssetNodeTag.assetType = 1;
  enCLingBaoNewlyAcquiredAssetNodeTag[1] = "assetType";
  enCLingBaoNewlyAcquiredAssetNodeTag.Clothes = 2;
  enCLingBaoNewlyAcquiredAssetNodeTag[2] = "Clothes";
  enCLingBaoNewlyAcquiredAssetNodeTag.colorPlan = 3;
  enCLingBaoNewlyAcquiredAssetNodeTag[3] = "colorPlan";
})(enCLingBaoNewlyAcquiredAssetNodeTag || (enCLingBaoNewlyAcquiredAssetNodeTag = {}));
class CLingBaoNewlyAcquiredAssetNode {
  constructor(formType, id, pid, tag, tagId, isSuit) {
    this.formType = 0;
    this.id = 0;
    this.pid = -1;
    this.tag = 0;
    this.tagID = 0;
    this.isSuit = false;
    this.count = 0;
    this.allowRedDotDisplay = true;
    this.formType = formType;
    this.id = id;
    this.pid = pid;
    this.tag = tag;
    this.tagID = tagId;
    this.isSuit = isSuit;
  }
}
class CLingBaoNewlyAcquiredAssetData {
  constructor() {
    this.m_seqID = 0;
    this.m_humanNodeList = [];
    this.m_catNodeLsit = [];
    const lingBaoSys = appInstance.GetSystem(CLingBaoSystem);
    if (!lingBaoSys) {
      bqlog.SGameLog.error("[LingBao] CLingBaoNewlyAcquiredAssetData lingBaoSys is undefined");
      return;
    }
    const humanRootNode = new CLingBaoNewlyAcquiredAssetNode(1, this.GetID(), -1, enCLingBaoNewlyAcquiredAssetNodeTag.root, 1);
    this.m_humanNodeList.push(humanRootNode);
    const catRootNode = new CLingBaoNewlyAcquiredAssetNode(2, this.GetID(), -1, enCLingBaoNewlyAcquiredAssetNodeTag.root, 2);
    this.m_catNodeLsit.push(catRootNode);
    const assetTypeIDList = [];
    const assetTypeList = [];
    N.TdrData.ResSacredAnimalAssetTypeDatabin.forEach(function (data) {
      assetTypeList.push(data);
    });
    for (const assetData of assetTypeList) {
      if (!(!assetTypeIDList.includes(assetData.Type))) {
        continue;
      }
      assetTypeIDList.push(assetData.Type);
    }
    for (const typeID of assetTypeIDList) {
      this.m_humanNodeList.push(new CLingBaoNewlyAcquiredAssetNode(1, this.GetID(), humanRootNode.id, enCLingBaoNewlyAcquiredAssetNodeTag.assetType, typeID));
      this.m_catNodeLsit.push(new CLingBaoNewlyAcquiredAssetNode(2, this.GetID(), catRootNode.id, enCLingBaoNewlyAcquiredAssetNodeTag.assetType, typeID));
    }
  }
  GetID() {
    this.m_seqID = this.m_seqID + 1;
    return this.m_seqID;
  }
  GetNode(formType, tag, tagID, issSuit) {
    var targetNode;
    let list = [];
    if (formType === 1) {
      list = this.m_humanNodeList;
    } else {
      list = this.m_catNodeLsit;
    }
    for (const node of list) {
      if (!(node.tag === tag)) {
        continue;
      }
      if (!(node.tagID === tagID)) {
        continue;
      }
      if (!(node.isSuit === issSuit)) {
        continue;
      }
      targetNode = node;
    }
    return targetNode;
  }
  GetNodeByID(formType, nodeID) {
    var targetNode;
    let list = [];
    if (formType === 1) {
      list = this.m_humanNodeList;
    } else {
      list = this.m_catNodeLsit;
    }
    for (const node of list) {
      if (!(node.id === nodeID)) {
        continue;
      }
      targetNode = node;
    }
    return targetNode;
  }
  AddNode(formType, tag, tagID, targetNode, isSuit, isAsset) {
    var res;
    if (!targetNode) {
      return res;
    }
    res = this.GetNode(formType, tag, tagID, isSuit);
    if (res) {
      return res;
    }
    const newNode = new CLingBaoNewlyAcquiredAssetNode(formType, this.GetID(), targetNode.id, tag, tagID, isSuit);
    if (isAsset) {
      newNode.count = 1;
    }
    var nodeList;
    if (formType === 1) {
      nodeList = this.m_humanNodeList;
      nodeList.push(newNode);
    } else {
      if (formType === 2) {
        nodeList = this.m_catNodeLsit;
        nodeList.push(newNode);
      }
    }
    if (isAsset) {
      if (nodeList) {
        let pNode = targetNode;
        let loopTime = 0;
        pNode.count = 0;
        var nextPnode;
        while (pNode) {
          if (!(loopTime < 10)) {
            break;
          }
          nextPnode = undefined;
          for (const node of nodeList) {
            if (node.pid === pNode.id) {
              pNode.count = pNode.count + node.count;
            }
            if (!(node.id === pNode.pid)) {
              continue;
            }
            nextPnode = node;
          }
          pNode = nextPnode;
          if (pNode) {
            pNode.count = 0;
          }
          loopTime += 1;
        }
      }
    }
    return newNode;
  }
  UpdateNodeList(tiggerNode) {
    if (this.m_humanNodeList.length > 0) {
      if (tiggerNode.formType === 1) {
        let looptime = 0;
        let pNode = tiggerNode;
        pNode.count = 0;
        var nextPnode;
        while (pNode) {
          if (!(looptime < 10)) {
            break;
          }
          nextPnode = undefined;
          for (const node of this.m_humanNodeList) {
            if (node.pid === pNode.id) {
              pNode.count = pNode.count + node.count;
            }
            if (!(node.id === pNode.pid)) {
              continue;
            }
            nextPnode = node;
          }
          pNode = nextPnode;
          if (pNode) {
            pNode.count = 0;
          }
          looptime += 1;
        }
      }
    }
    if (this.m_catNodeLsit.length > 0) {
      if (tiggerNode.formType === 2) {
        looptime = 0;
        pNode = tiggerNode;
        pNode.count = 0;
        nextPnode = undefined;
        while (pNode) {
          if (!(looptime < 10)) {
            break;
          }
          nextPnode = undefined;
          for (const node of this.m_catNodeLsit) {
            if (node.pid === pNode.id) {
              pNode.count = pNode.count + node.count;
            }
            if (!(node.id === pNode.pid)) {
              continue;
            }
            nextPnode = node;
          }
          pNode = nextPnode;
          if (pNode) {
            pNode.count = 0;
          }
          looptime += 1;
        }
      }
    }
  }
  GetChildNodeCount(pNode) {
    if (!pNode) {
      return 0;
    }
    let count = 0;
    var nodeList;
    if (pNode.formType === 1) {
      nodeList = this.m_humanNodeList;
    } else {
      if (pNode.formType === 2) {
        nodeList = this.m_catNodeLsit;
      }
    }
    if (nodeList) {
      for (const node of nodeList) {
        if (!(node.pid === pNode.id)) {
          continue;
        }
        count += node.count;
      }
    }
    return count;
  }
}
class CLingBaoAssetType {
  constructor(dataCfg) {
    this.id = 0;
    this.type = 0;
    this.name = "";
    this.iconId = 0;
    this.isSuit = false;
    this.unlock = false;
    this.unlockPromptTextKey = "";
    this.id = dataCfg.ID;
    this.type = dataCfg.Type;
    this.name = dataCfg.Name;
    this.iconId = dataCfg.IconID;
    this.isSuit = dataCfg.IsSuit === 1;
    this.unlockPromptTextKey = dataCfg.UnlockPromptTextKey;
  }
  GetSelectedIconPath() {
    return "".concat(CLingBaoSystem.TYPE_ICON_FOLDER_PATH, this.iconId);
  }
  GetUnselectedIconPath() {
    return "".concat(CLingBaoSystem.TYPE_ICON_FOLDER_PATH_UNSELCT, this.iconId);
  }
}
class CLingBaoClothes {
  constructor(dataCfgOrId, isSuit) {
    this.id = 0;
    this.parentId = 0;
    this.name = "";
    this.desc = "";
    this.type = 0;
    this.coverCDN = "";
    this.quality = 0;
    this.formType = 0;
    this.attachedSuitPartIds = [];
    this.colorPlanId = 0;
    this.isSuit = false;
    this.baseModelId = 0;
    this.unlock = false;
    this.resLingBaoFaceID = 0;
    this.isShowRelationClothes = false;
    this.iconPath = "";
    this.ipPath = "";
    this.isOnSale = false;
    if (typeof dataCfgOrId === "object") {
      if (dataCfgOrId === null) {
        if ("BaseModleID" in dataCfgOrId) {
          this.isSuit = true;
          this.SetData(dataCfgOrId);
          return;
        }
      }
    }
    if (typeof dataCfgOrId === "object") {
      if (dataCfgOrId === null) {
        if ("PartPath" in dataCfgOrId) {
          this.isSuit = false;
          this.SetData(dataCfgOrId);
          return;
        }
      }
    }
    if (typeof dataCfgOrId === "number") {
      this.isSuit = isSuit;
      const lingBaoSys = appInstance.GetSystem(CLingBaoSystem);
      if (lingBaoSys) {
        if (isSuit) {
          const dataCfg = lingBaoSys.suitMap.get(dataCfgOrId);
          this.SetData(dataCfg);
          return;
        }
        dataCfg = lingBaoSys.suitPartInfoMap.get(dataCfgOrId);
        this.SetData(dataCfg);
        return;
      }
    }
    bqlog.SGameLog.info("[lingbaowardrobe] 在灵宝资产配置表-套装表中不存在该类型初始化的配置");
  }
  SetData(dataCfg) {
    if (!dataCfg) {
      return;
    }
    let lingBaoUseable = null;
    if ("BaseModleID" in dataCfg) {
      if (dataCfg.ID === 0) {
        bqlog.SGameLog.info("[lingbaowardrobe] 在灵宝资产配置表-套装表中不存在 id = {0} 的配置", dataCfg.ID);
      }
      this.id = dataCfg.ID;
      this.parentId = dataCfg.ParentID;
      const nameKey = dataCfg.Name;
      this.name = N.CTextManager.instance.GetText(nameKey);
      this.type = dataCfg.Type;
      this.coverCDN = dataCfg.CoverCDN;
      this.quality = dataCfg.Quality;
      this.formType = dataCfg.FormType;
      this.attachedSuitPartIds = [];
      this.colorPlanId = dataCfg.ColorPlanID;
      this.isSuit = true;
      this.baseModelId = dataCfg.BaseModleID;
      const descKey = dataCfg.Desc;
      this.desc = N.CTextManager.instance.GetText(descKey);
      this.isShowRelationClothes = dataCfg.IsShowRelationClothes === 1;
      lingBaoUseable = N.CSacredAnimalSystem.GetLingBaoUseableByID(this.id, true);
    } else {
      if ("PartPath" in dataCfg) {
        if (dataCfg.ID === 0) {
          bqlog.SGameLog.info("[LingBao] [lingbaowardrobe] 在灵宝资产配置表-部件信息表中不存在 id = {0} 的配置", dataCfg.ID);
        }
        this.id = dataCfg.ID;
        this.parentId = dataCfg.ParentID;
        nameKey = dataCfg.Name;
        this.name = N.CTextManager.instance.GetText(nameKey);
        this.type = dataCfg.Type;
        this.coverCDN = "";
        this.quality = dataCfg.Quality;
        this.formType = dataCfg.FormType;
        this.attachedSuitPartIds = [];
        this.colorPlanId = dataCfg.ColorPlanID;
        this.isSuit = false;
        descKey = dataCfg.PartDetail;
        this.desc = N.CTextManager.instance.GetText(descKey);
        this.isShowRelationClothes = false;
        lingBaoUseable = N.CSacredAnimalSystem.GetLingBaoUseableByID(this.id, false);
      }
    }
    if (lingBaoUseable) {
      this.iconPath = lingBaoUseable.GetCdnIconPath();
      this.ipPath = lingBaoUseable.GetCdnIpPath();
      this.isOnSale = lingBaoUseable.IsCanShow();
      return;
    }
    bqlog.SGameLog.error(`[LingBao] 在灵宝系统中不存在 id = ${this.id} 的灵宝可用物品数据`);
  }
  GetFacePartRelationList() {
    const resList = Utils.NewList(CSharp.System.UInt32);
    const facePartCfg = N.TdrData.ResLingBaoFacePartDatabin.get(this.resLingBaoFaceID);
    if (facePartCfg !== undefined) {
      resList.Add(facePartCfg.FacePartID);
      resList.Add(facePartCfg.EmotionPartID);
    } else {
      bqlog.SGameLog.info("[LingBao] 在灵宝表情配置表中不存在 id = {0} 的配置", this.resLingBaoFaceID);
    }
    return resList;
  }
  GetSuitPartRelationList() {
    const resList = [];
    const lingBaoSys = appInstance.GetSystem(CLingBaoSystem);
    if (!this.isSuit || (!lingBaoSys || (!this.isShowRelationClothes))) {
      return resList;
    }
    const suitPartDataCfg = lingBaoSys.suitPartRelationInfoMap.get(this.baseModelId);
    if (suitPartDataCfg) {
      for (const partId of suitPartDataCfg.PartID) {
        const suitPartInfoDataCfg = lingBaoSys.suitPartInfoMap.get(partId);
        if (!(suitPartInfoDataCfg)) {
          continue;
        }
        if (!(suitPartInfoDataCfg.Type !== 14)) {
          continue;
        }
        resList.push(new CLingBaoClothes(suitPartInfoDataCfg));
      }
    }
    return resList;
  }
  GetSubSuitList() {
    const resList = [];
    const lingBaoSys = appInstance.GetSystem(CLingBaoSystem);
    if (!lingBaoSys || (!this.isSuit)) {
      return resList;
    }
    for (const suitInfo of lingBaoSys.suitList) {
      if (!(suitInfo.ParentID === this.id)) {
        continue;
      }
      if (!(suitInfo.IsShow === 1)) {
        continue;
      }
      if (!(N.CLingBaoUtility.IsCanShowLingBaoCloth(suitInfo.ID, this.isSuit))) {
        continue;
      }
      resList.push(suitInfo);
    }
    return resList;
  }
  GetSubSuitPartList() {
    const resList = [];
    const lingBaoSys = appInstance.GetSystem(CLingBaoSystem);
    if (!lingBaoSys || (this.isSuit)) {
      return resList;
    }
    for (const suitPartInfo of lingBaoSys.suitPartInfoList) {
      if (!(suitPartInfo.ParentID === this.id)) {
        continue;
      }
      if (!(suitPartInfo.IsDisplay === 1)) {
        continue;
      }
      if (!(N.CLingBaoUtility.IsCanShowLingBaoCloth(suitPartInfo.ID, this.isSuit))) {
        continue;
      }
      resList.push(suitPartInfo);
    }
    return resList;
  }
  GetColorPlanIDList() {
    const resList = [];
    const lingBaoSys = appInstance.GetSystem(CLingBaoSystem);
    if (!lingBaoSys) {
      return resList;
    }
    if (this.isSuit) {
      const subSuitList = this.GetSubSuitList();
      for (const subSuitInfo of subSuitList) {
        resList.push(subSuitInfo.ID);
      }
    } else {
      const subSuitPartList = this.GetSubSuitPartList();
      for (const suitPartInfo of subSuitPartList) {
        resList.push(suitPartInfo.ID);
      }
    }
    return resList;
  }
  GetColorPlanList() {
    const sacredAnimalSysytem = N.CSacredAnimalSystem.GetInstance();
    const resList = [];
    const lingBaoSys = appInstance.GetSystem(CLingBaoSystem);
    if (!lingBaoSys) {
      return resList;
    }
    if (this.isSuit) {
      const suitInfoCfg = lingBaoSys.suitMap.get(this.id);
      const subSuitList = this.GetSubSuitList();
      if (suitInfoCfg) {
        if (subSuitList.length > 0) {
          const colorPlan = new CLingBaoClothesColorPlan(suitInfoCfg, lingBaoSys.colorPlanMap.get(this.colorPlanId));
          resList.push(colorPlan);
          if (sacredAnimalSysytem) {
            if (colorPlan) {
              colorPlan.unlock = sacredAnimalSysytem.IsOwnLingBaoBySuitID(colorPlan.suitOrPartId);
            }
          }
        }
      }
      for (const subSuitInfo of subSuitList) {
        colorPlan = undefined;
        const colorPlanId = subSuitInfo.ColorPlanID;
        const colorPlanCfg = lingBaoSys.colorPlanMap.get(colorPlanId);
        if (colorPlanCfg) {
          colorPlan = new CLingBaoClothesColorPlan(subSuitInfo, colorPlanCfg);
          resList.push(colorPlan);
        }
        if (!(sacredAnimalSysytem)) {
          continue;
        }
        if (!(colorPlan)) {
          continue;
        }
        colorPlan.unlock = sacredAnimalSysytem.IsOwnLingBaoBySuitID(colorPlan.suitOrPartId);
      }
    } else {
      const suitPartInfoCfg = lingBaoSys.suitPartInfoMap.get(this.id);
      const subSuitPartList = this.GetSubSuitPartList();
      if (suitPartInfoCfg) {
        if (subSuitPartList.length > 0) {
          colorPlan = new CLingBaoClothesColorPlan(suitPartInfoCfg, lingBaoSys.colorPlanMap.get(this.colorPlanId));
          resList.push(colorPlan);
          if (sacredAnimalSysytem) {
            if (colorPlan) {
              colorPlan.unlock = sacredAnimalSysytem.IsOwnLingBaoByUnitID(colorPlan.suitOrPartId);
            }
          }
        }
      }
      for (const suitPartInfo of subSuitPartList) {
        colorPlan = undefined;
        if (!(suitPartInfo.ParentID === this.id)) {
          continue;
        }
        colorPlanCfg = lingBaoSys.colorPlanMap.get(suitPartInfo.ColorPlanID);
        if (colorPlanCfg) {
          colorPlan = new CLingBaoClothesColorPlan(suitPartInfo, colorPlanCfg);
          resList.push(colorPlan);
        }
        if (!(sacredAnimalSysytem)) {
          continue;
        }
        if (!(colorPlan)) {
          continue;
        }
        colorPlan.unlock = sacredAnimalSysytem.IsOwnLingBaoByUnitID(colorPlan.suitOrPartId);
      }
    }
    resList.sort(function (a, b) {
      if (!a.unlock) {
        if (b.unlock) {
          return 1;
        }
      }
      if (a.unlock) {
        if (!b.unlock) {
          return -1;
        }
      }
      return 0;
    });
    return resList;
  }
  GetIconPath() {
    if (!this.iconPath) {
      bqlog.SGameLog.warning(`[LingBao] clothes[${this.id}] ${this.name}: iconPath 为空`);
      return "";
    }
    return this.iconPath;
  }
  GetIpPath() {
    if (!this.ipPath) {
      return "";
    }
    return this.ipPath;
  }
  GetBIGQualityIconPath() {
    let name = "A";
    switch (this.quality) {
      case 1:
        name = "B";
        break;
      case 2:
        name = "A";
        break;
      case 3:
        name = "S";
        break;
      case 4:
        name = "S+";
        break;
      case 5:
        name = "S++";
        break;
      case 6:
        name = "SR";
        break;
      case 7:
        name = "SSR";
        break;
      case 8:
        name = "SP";
        break;
      case 9:
        name = "SSP";
        break;
      default:
        name = "B";
    }
    return "".concat(CLingBaoSystem.QUALITY_ICON_FOLDER_PATH_BIG, name, ".prefab");
  }
  GetSmallQualityIconPath() {
    let name = "A";
    switch (this.quality) {
      case 1:
        name = "B";
        break;
      case 2:
        name = "A";
        break;
      case 3:
        name = "S";
        break;
      case 4:
        name = "S+";
        break;
      case 5:
        name = "S++";
        break;
      case 6:
        name = "SR";
        break;
      case 7:
        name = "SSR";
        break;
      case 8:
        name = "SP";
        break;
      case 9:
        name = "SSP";
        break;
      default:
        name = "B";
    }
    return "".concat(CLingBaoSystem.QUALITY_ICON_FOLDER_PATH_SMALL, name, ".prefab");
  }
}
class CLingBaoClothesColorPlan {
  constructor(suitPart, colorPlanCfg) {
    this.suitOrPartId = 0;
    this.isSuit = false;
    this.materialName = "";
    this.materialPath = "";
    this.colorName = "";
    this.colorValue = "";
    this.icon = "";
    this.unlock = false;
    this.suitOrPartId = suitPart.ID;
    if ("BaseModleID" in suitPart) {
      this.isSuit = true;
    }
    if (colorPlanCfg) {
      this.icon = colorPlanCfg.Icon;
      const materialPlan = colorPlanCfg.MatiralPlans[0];
      if (materialPlan) {
        this.materialName = materialPlan.MaterialName;
        this.materialPath = materialPlan.MaterialPath;
        const colorParams = materialPlan.ColorParamas[0];
        if (colorParams) {
          this.colorName = colorParams.ParamaName;
          this.colorValue = colorParams.ParamaValue;
        }
      }
    }
  }
  GetIconPath() {
    return "".concat(this.icon, ".png");
  }
}
class CLingBaoWardrobeViewDataAssetTypeList {
  constructor() {
    this.selectIndex = -1;
    this.assetTypeList = [];
  }
}
class CLingBaoWardrobeViewDataClothesList {
  constructor() {
    this.selectIndex = -1;
    this.clothesList = [];
  }
}
class CLingbaoWardrobeViewDataColorPlanList {
  constructor() {
    this.selectIndex = -1;
    this.colorPlans = [];
  }
}
class CLingBaoWardrobeFormViewData {
  constructor() {
    this.m_curReLationClothes = [];
    this.m_assetTypeData = [];
    this.m_wardrobeData = [];
    this.m_colorPlanData = [];
    this.m_suitClothesMap = new Map();
    this.m_partClothesMap = new Map();
    this.m_newlyAcquiredHumanClothes = [];
    this.m_newlyAcquiredCatClothes = [];
    this.m_nodeDotData = new CLingBaoNewlyAcquiredAssetData();
    this.m_curUsingClothes = [];
    this.IsExistDiff = false;
  }
  Reset() {
    this.m_modelViewPartLogic?.Stop();
    this.m_modelViewPartLogic = null;
    this.m_curSelectAssetType = undefined;
    this.m_curSelectedClothes = undefined;
  }
  set OriginalModelShowData(showData) {
    this.m_originalModelShowData = showData;
  }
  get OriginalModelShowData() {
    return this.m_originalModelShowData;
  }
  set ModelShowData(showData) {
    this.m_modelShowData = showData;
  }
  get ModelShowData() {
    return this.m_modelShowData;
  }
  set ModelViewPartLogic(partlogic) {
    this.m_modelViewPartLogic = partlogic;
  }
  get ModelViewPartLogic() {
    return this.m_modelViewPartLogic;
  }
  set curSelectedAssetType(assetType) {
    this.m_curSelectAssetType = assetType;
  }
  get curSelectedAssetType() {
    return this.m_curSelectAssetType;
  }
  set curSelectedClothes(clothes) {
    this.m_curSelectedClothes = clothes;
    if (clothes) {
      this.m_curReLationClothes = clothes.GetSuitPartRelationList();
      return;
    }
    this.m_curReLationClothes = [];
  }
  get curSelectedClothes() {
    return this.m_curSelectedClothes;
  }
  set curReLationClothes(clothesList) {
    this.m_curReLationClothes = clothesList;
  }
  get curReLationClothes() {
    return this.m_curReLationClothes;
  }
  set CurUsingClothes(clothes) {
    this.m_curUsingClothes = clothes;
  }
  get CurUsingClothes() {
    return this.m_curUsingClothes;
  }
  set AssetTypeData(assetTypeList) {
    this.m_assetTypeData = assetTypeList;
  }
  get AssetTypeData() {
    return this.m_assetTypeData;
  }
  set WardrobeData(clothesList) {
    this.m_wardrobeData = clothesList;
  }
  get WardrobeData() {
    return this.m_wardrobeData;
  }
  set ColorPlanData(ColorPlans) {
    this.m_colorPlanData = ColorPlans;
  }
  get ColorPlanData() {
    return this.m_colorPlanData;
  }
  SetClothes(clothes) {
    if (clothes.isSuit) {
      this.m_suitClothesMap.set(clothes.id, clothes);
      return;
    }
    this.m_partClothesMap.set(clothes.id, clothes);
  }
  GetClothes(id, isSuit) {
    var clothes;
    if (isSuit) {
      clothes = this.m_suitClothesMap.get(id);
    } else {
      clothes = this.m_partClothesMap.get(id);
    }
    return clothes;
  }
  GetClothesAndCreateCache(id, isSuit) {
    var clothes;
    const lingBaoSys = appInstance.GetSystem(CLingBaoSystem);
    if (!lingBaoSys) {
      return clothes;
    }
    if (isSuit) {
      if (!lingBaoSys.suitMap.has(id)) {
        return clothes;
      }
    }
    if (!lingBaoSys.suitPartInfoMap.has(id)) {
      return clothes;
    }
    if (isSuit) {
      if (this.m_suitClothesMap.has(id)) {
        clothes = this.m_suitClothesMap.get(id);
      } else {
        clothes = new CLingBaoClothes(id, isSuit);
        this.m_suitClothesMap.set(id, clothes);
        if (this.m_partClothesMap.has(id)) {
          clothes = this.m_partClothesMap.get(id);
        } else {
          clothes = new CLingBaoClothes(id, isSuit);
          this.m_partClothesMap.set(id, clothes);
        }
      }
    } else {
      if (this.m_partClothesMap.has(id)) {
        clothes = this.m_partClothesMap.get(id);
      } else {
        clothes = new CLingBaoClothes(id, isSuit);
        this.m_partClothesMap.set(id, clothes);
      }
    }
    return clothes;
  }
  IsExistInSavePlan(id, isSuit) {
    let isUsing = false;
    for (const data of this.m_curUsingClothes) {
      if (!(data.id === id)) {
        continue;
      }
      if (!(data.isSuit === isSuit)) {
        continue;
      }
      isUsing = true;
      break;
    }
    return isUsing;
  }
  IsExistInCurWearPlan(id, isuit) {
    let isWearing = false;
    const clothes = this.GetClothesAndCreateCache(id, isuit);
    if (!this.ModelShowData) {
      isWearing = false;
    } else {
      if (isuit) {
        isWearing = id === this.ModelShowData.SuitID;
      } else {
        const suitPartIDs = this.ModelShowData.GetPartIDsForLoad();
        for (let i = 0; i < suitPartIDs.Length; i++) {
          if (id === suitPartIDs.get_Item(i)) {
            isWearing = true;
          }
        }
      }
    }
    return isWearing;
  }
  IsExistModify() {
    let sameSuit = true;
    let sameSuitPart = true;
    if (!this.ModelShowData) {
      return false;
    }
    for (const clothes of this.CurUsingClothes) {
      if (!(clothes.isSuit)) {
        continue;
      }
      if (!(clothes.id !== this.ModelShowData.m_suitID)) {
        continue;
      }
      sameSuit = false;
      break;
    }
    const usingSuitPartIDs = [];
    for (const clothes of this.CurUsingClothes) {
      if (!(!clothes.isSuit)) {
        continue;
      }
      usingSuitPartIDs.push(clothes.id);
    }
    const suitPartIDs = this.ModelShowData.GetPartIDsForLoad();
    if (usingSuitPartIDs.length === suitPartIDs.Length) {
      let i = 0;
      if (i < suitPartIDs.Length) {
        if (!usingSuitPartIDs.includes(suitPartIDs.get_Item(i))) {
          sameSuitPart = false;
        } else {
          i++;
          sameSuitPart = false;
        }
      }
    }
    sameSuitPart = false;
    return !sameSuit || (!sameSuitPart);
  }
  GetNewGetNode(formType, tag, tagID, isSuit) {
    return this.m_nodeDotData.GetNode(formType, tag, tagID, isSuit);
  }
  GetNewNodeByID(formType, nodeID) {
    return this.m_nodeDotData.GetNodeByID(formType, nodeID);
  }
  AddNewGetClothes(clothes) {
    if (clothes.formType === 1) {
      this.m_newlyAcquiredHumanClothes.push(clothes);
    } else {
      if (clothes.formType === 2) {
        this.m_newlyAcquiredCatClothes.push(clothes);
      }
    }
    var targetNode;
    if (clothes.parentId === 0) {
      targetNode = this.m_nodeDotData.GetNode(clothes.formType, enCLingBaoNewlyAcquiredAssetNodeTag.assetType, clothes.type, false);
      this.m_nodeDotData.AddNode(clothes.formType, enCLingBaoNewlyAcquiredAssetNodeTag.Clothes, clothes.id, targetNode, clothes.isSuit, true);
      return;
    }
    const belongClothes = this.GetClothesAndCreateCache(clothes.parentId, clothes.isSuit);
    if (belongClothes) {
      targetNode = this.m_nodeDotData.GetNode(belongClothes.formType, enCLingBaoNewlyAcquiredAssetNodeTag.assetType, belongClothes.type, false);
      if (belongClothes) {
        targetNode = this.m_nodeDotData.AddNode(belongClothes.formType, enCLingBaoNewlyAcquiredAssetNodeTag.Clothes, belongClothes.id, targetNode, belongClothes.isSuit, false);
        this.m_nodeDotData.AddNode(clothes.formType, enCLingBaoNewlyAcquiredAssetNodeTag.colorPlan, clothes.id, targetNode, clothes.isSuit, true);
      }
    }
  }
  UpdateNewGetNode(triggerNode) {
    this.m_nodeDotData.UpdateNodeList(triggerNode);
  }
  GetChildNodeCount(pNode) {
    return this.m_nodeDotData.GetChildNodeCount(pNode);
  }
}
(function (enLingBaoWardrobeSuitPartListElement_Widgets) {
  enLingBaoWardrobeSuitPartListElement_Widgets.EN_skinImg_0 = 0;
  enLingBaoWardrobeSuitPartListElement_Widgets[0] = "EN_skinImg_0";
  enLingBaoWardrobeSuitPartListElement_Widgets.EN_lock_1 = 1;
  enLingBaoWardrobeSuitPartListElement_Widgets[1] = "EN_lock_1";
  enLingBaoWardrobeSuitPartListElement_Widgets.EN_using_2 = 2;
  enLingBaoWardrobeSuitPartListElement_Widgets[2] = "EN_using_2";
  enLingBaoWardrobeSuitPartListElement_Widgets.EN_Quality_3 = 3;
  enLingBaoWardrobeSuitPartListElement_Widgets[3] = "EN_Quality_3";
})(enLingBaoWardrobeSuitPartListElement_Widgets || (enLingBaoWardrobeSuitPartListElement_Widgets = {}));
(function (enLingBaoWardrobeAssetTypeListElement_Widgets) {
  enLingBaoWardrobeAssetTypeListElement_Widgets.EN_name_0 = 0;
  enLingBaoWardrobeAssetTypeListElement_Widgets[0] = "EN_name_0";
  enLingBaoWardrobeAssetTypeListElement_Widgets.EN_paticle_1 = 1;
  enLingBaoWardrobeAssetTypeListElement_Widgets[1] = "EN_paticle_1";
  enLingBaoWardrobeAssetTypeListElement_Widgets.EN_unSelected_2 = 2;
  enLingBaoWardrobeAssetTypeListElement_Widgets[2] = "EN_unSelected_2";
  enLingBaoWardrobeAssetTypeListElement_Widgets.EN_Lock_3 = 3;
  enLingBaoWardrobeAssetTypeListElement_Widgets[3] = "EN_Lock_3";
})(enLingBaoWardrobeAssetTypeListElement_Widgets || (enLingBaoWardrobeAssetTypeListElement_Widgets = {}));
(function (enLingBaoWardrobeSkinListElement_Widgets) {
  enLingBaoWardrobeSkinListElement_Widgets.EN_state_0 = 0;
  enLingBaoWardrobeSkinListElement_Widgets[0] = "EN_state_0";
  enLingBaoWardrobeSkinListElement_Widgets.EN_using_1 = 1;
  enLingBaoWardrobeSkinListElement_Widgets[1] = "EN_using_1";
  enLingBaoWardrobeSkinListElement_Widgets.EN_lock_2 = 2;
  enLingBaoWardrobeSkinListElement_Widgets[2] = "EN_lock_2";
  enLingBaoWardrobeSkinListElement_Widgets.EN_LingBaoImg_3 = 3;
  enLingBaoWardrobeSkinListElement_Widgets[3] = "EN_LingBaoImg_3";
  enLingBaoWardrobeSkinListElement_Widgets.EN_blueDot_4 = 4;
  enLingBaoWardrobeSkinListElement_Widgets[4] = "EN_blueDot_4";
})(enLingBaoWardrobeSkinListElement_Widgets || (enLingBaoWardrobeSkinListElement_Widgets = {}));
(function (enLingBaoWardrobeUIColotPlanListElement_Widgets) {
  enLingBaoWardrobeUIColotPlanListElement_Widgets.EN_color_0 = 0;
  enLingBaoWardrobeUIColotPlanListElement_Widgets[0] = "EN_color_0";
  enLingBaoWardrobeUIColotPlanListElement_Widgets.EN_lock_1 = 1;
  enLingBaoWardrobeUIColotPlanListElement_Widgets[1] = "EN_lock_1";
  enLingBaoWardrobeUIColotPlanListElement_Widgets.EN_using_2 = 2;
  enLingBaoWardrobeUIColotPlanListElement_Widgets[2] = "EN_using_2";
})(enLingBaoWardrobeUIColotPlanListElement_Widgets || (enLingBaoWardrobeUIColotPlanListElement_Widgets = {}));
class CLingBaoWardrobeFormView extends CBusinessViewController {
  constructor() {
    this.mcolorList = N.UI_BINDING;
    this.mskinList = N.UI_BINDING;
    this.mtypeList = N.UI_BINDING;
    this.humanForm = N.UI_BINDING;
    this.catForm = N.UI_BINDING;
    this.skinNameGroupSingle = N.UI_BINDING;
    this.partSkinName = N.UI_BINDING;
    this.skinNameGroupMultiple = N.UI_BINDING;
    this.suitSkinName = N.UI_BINDING;
    this.suiParttList = N.UI_BINDING;
    this.blueDot = N.UI_BINDING;
    this.modelView = N.UI_BINDING;
    this.save = N.UI_BINDING;
    this.disable = N.UI_BINDING;
    this.suitFeatureNode = N.UI_BINDING;
    this.m_SacredAnimalSystem = undefined;
    this.m_lingbaoSystem = undefined;
  }
  DoBusinessOpen() {
    bqlog.SGameLog.info("[LingBao] [View] 打开灵宝衣橱界面");
    this.m_SacredAnimalSystem = N.CSacredAnimalSystem.GetInstance();
    bqlog.SGameLog.info("[LingBao] [View] 灵宝c#系统获取完成");
    bqlog.SGameLog.info(`[LingBao] [View] sacredAnimalSystem:${(this.m_SacredAnimalSystem ? "not null" : "null")}`);
    this.m_lingbaoSystem = appInstance.GetSystem(CLingBaoSystem);
    bqlog.SGameLog.info("[LingBao] [View] 灵宝ts系统获取完成");
    this.RegistListener();
    bqlog.SGameLog.info("[LingBao] [View] 灵宝衣橱界面注册监听器完成");
  }
  DoBusinessClose() {
    this.LogoutListener();
    this.m_data.ModelViewPartLogic?.Stop();
  }
  CloseModelView() {
    bqlog.SGameLog.info("[LingBao] [View] 关闭灵宝衣橱界面");
    this.modelView.gameObject.SetActive(false);
  }
  RegistListener() {
    bqlog.SGameLog.info("[LingBao] [View] 注册灵宝衣橱界面监听器");
    appInstance.AddUIEventListener(1286068637, this.OnTypeEelmentEnable, this);
    bqlog.SGameLog.info("[LingBao] [View] RegistListener LingBao_Wardrobe_OnTypeElement_Enable End");
    appInstance.AddUIEventListener(478510752, this.OnSkinElementEnable, this);
    bqlog.SGameLog.info("[LingBao] [View] RegistListener LingBao_Wardrobe_OnSkinElement_Enable End");
    appInstance.AddUIEventListener(1622920876, this.OnColorElementEnable, this);
    bqlog.SGameLog.info("[LingBao] [View] RegistListener LingBao_Wardrobe_OnColorElement_Enable End");
    appInstance.AddUIEventListener(1969778179, this.OnSuitPartElementEnable, this);
    bqlog.SGameLog.info("[LingBao] [View] RegistListener LingBao_Wardrobe_OnSuitPartElement_Enable End");
    appInstance.AddEventHandler(N.EventIDNew.LINGBAO_WARDROBE_ASSETTYPE_ONVALCHANGED, this.OnAssetTypeValueChanged, this);
    bqlog.SGameLog.info("[LingBao] [View] RegistListener LINGBAO_WARDROBE_ASSETTYPE_ONVALCHANGED End");
    appInstance.AddEventHandler3(N.EventIDNew.LINGBAO_WARDROBE_CLOTHES_ONVALCHANGED, this.OnClothesValueChanged, this, CSharp.System.Int32, CSharp.System.Int32, CSharp.System.Int32);
    bqlog.SGameLog.info("[LingBao] [View] RegistListener LINGBAO_WARDROBE_CLOTHES_ONVALCHANGED End");
    appInstance.AddEventHandler2(N.EventIDNew.LINGBAO_WARDROBE_COLORPLAN_ONVALCHANGED, this.OnColorPlanValueChanged, this, CSharp.System.Int32, CSharp.System.Int32);
    bqlog.SGameLog.info("[LingBao] [View] RegistListener LINGBAO_WARDROBE_COLORPLAN_ONVALCHANGED End");
  }
  LogoutListener() {
    appInstance.RemoveUIEventListener(1286068637, this.OnTypeEelmentEnable, this);
    appInstance.RemoveUIEventListener(478510752, this.OnSkinElementEnable, this);
    appInstance.RemoveUIEventListener(1622920876, this.OnColorElementEnable, this);
    appInstance.RemoveUIEventListener(1969778179, this.OnSuitPartElementEnable, this);
    appInstance.RemoveEventHandler(N.EventIDNew.LINGBAO_WARDROBE_ASSETTYPE_ONVALCHANGED, this.OnAssetTypeValueChanged, this);
    appInstance.RemoveEventHandler3(N.EventIDNew.LINGBAO_WARDROBE_CLOTHES_ONVALCHANGED, this.OnClothesValueChanged, this, CSharp.System.Int32, CSharp.System.Int32, CSharp.System.Int32);
    appInstance.RemoveEventHandler2(N.EventIDNew.LINGBAO_WARDROBE_COLORPLAN_ONVALCHANGED, this.OnColorPlanValueChanged, this, CSharp.System.Int32, CSharp.System.Int32);
  }
  RefreshUI() {
    bqlog.SGameLog.info("[LingBao] 刷新灵宝衣橱界面");
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.DisPlay.RefreshModel");
    this.RefreshModel(undefined);
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.DisPlay.RefreshModel");
    N.CUICommonSystem.SetObjActive(this.catForm.gameObject, this.m_data.m_curShapeType === 2);
    N.CUICommonSystem.SetObjActive(this.humanForm.gameObject, this.m_data.m_curShapeType === 1);
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.RefreshUI.AssetType");
    this.RefreshUIOfAssetTypeList();
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.RefreshUI.AssetType");
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.RefreshUI.Clothes");
    this.RefreshUIOfClothesList();
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.RefreshUI.Clothes");
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.RefreshUI.ColorPlan");
    this.RefreshUIOfColorPlanList();
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.RefreshUI.ColorPlan");
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.RefreshUI.NameGroup");
    this.RefreshUIOfNameGroup();
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.RefreshUI.NameGroup");
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.RefreshUI.SaveBtn");
    this.ReFreshUIOfSaveBtn(this.m_data.IsExistDiff);
    if (this.m_data.m_curShapeType === 1) {
      const targetFormType = 2;
      const formNoteNode = this.m_data.GetNewGetNode(targetFormType, enCLingBaoNewlyAcquiredAssetNodeTag.root, targetFormType, false);
      if (formNoteNode) {
        if (formNoteNode.count > 0) {
          N.CUIRedDotSystem.AddRedDot(this.blueDot, N.enRedDotPos.enTopRight);
        }
      } else {
        N.CUIRedDotSystem.DelRedDot(this.blueDot);
        if (this.m_data.m_curShapeType === 2) {
          targetFormType = 1;
          formNoteNode = this.m_data.GetNewGetNode(targetFormType, enCLingBaoNewlyAcquiredAssetNodeTag.root, targetFormType, false);
          if (formNoteNode) {
            if (formNoteNode.count > 0) {
              N.CUIRedDotSystem.AddRedDot(this.blueDot, N.enRedDotPos.enTopRight);
            }
          } else {
            N.CUIRedDotSystem.DelRedDot(this.blueDot);
          }
        }
      }
    } else {
      if (this.m_data.m_curShapeType === 2) {
        targetFormType = 1;
        formNoteNode = this.m_data.GetNewGetNode(targetFormType, enCLingBaoNewlyAcquiredAssetNodeTag.root, targetFormType, false);
        if (formNoteNode) {
          if (formNoteNode.count > 0) {
            N.CUIRedDotSystem.AddRedDot(this.blueDot, N.enRedDotPos.enTopRight);
          }
        } else {
          N.CUIRedDotSystem.DelRedDot(this.blueDot);
        }
      }
    }
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.RefreshUI.SaveBtn");
  }
  RefreshModel(clothes, isTakeOn) {
    bqlog.SGameLog.info("[LingBao] 刷新灵宝衣橱模型显示");
    if (!this.m_SacredAnimalSystem) {
      return;
    }
    if (!this.m_lingbaoSystem) {
      return;
    }
    bqlog.SGameLog.info(`[LingBao] 刷新灵宝衣橱模型显示 m_data.ModelViewPartLogic:${(this.m_data.ModelViewPartLogic ? "not null" : "null")}`);
    if (!this.m_data.ModelViewPartLogic) {
      try {
        this.m_data.ModelShowData = this.m_SacredAnimalSystem.GetSelfLingBaoShowData();
        this.m_data.ModelViewPartLogic = new N.CSacredAnimalInteractPartLogic(0, this.m_data.ModelShowData);
        const cloudValue = N.ccs.get_settings_value_bool("lb.wardrobe.sync_model", true);
        if (cloudValue) {
          bqlog.SGameLog.info("[LingBao] 灵宝衣橱模型逻辑强制同步加载模型云控开启");
          this.m_data.ModelViewPartLogic.SetRootTrans(this.modelView.transform, true);
        } else {
          bqlog.SGameLog.info("[LingBao] 灵宝衣橱模型逻辑强制同步加载模型云控关闭");
          this.m_data.ModelViewPartLogic.SetRootTrans(this.modelView.WidgetTrans);
        }
        bqlog.SGameLog.info("[LingBao] 灵宝衣橱模型逻辑初始化完成");
        this.m_data.ModelViewPartLogic.Start();
        bqlog.SGameLog.info("[LingBao] 灵宝衣橱模型逻辑Start完成");
        this.m_data.ModelViewPartLogic.SetCanDragRotate(true);
        this.m_data.ModelViewPartLogic.SetCameraSizeByConfig(6);
        const animatorParam = new N.CLingBaoAnimatorInitialPram();
        animatorParam.m_BanTriggerAction = true;
        this.m_data.ModelViewPartLogic.m_sacredAnimalDisplayLogic.SetLingBaoAnimatorInitialParam(animatorParam);
        this.m_data.ModelViewPartLogic.TriggerNewGetNoteNode(false);
        this.m_data.ModelViewPartLogic.TriggerGiftNoteNode(false);
        bqlog.SGameLog.info("[LingBao] 灵宝衣橱模型逻辑屏蔽蓝点完成");
        return;
      } catch (e) {
        error = e;
        bqlog.SGameLog.error(`[LingBao] SetData 异常: ${error?.stack ?? (e)}`);
      }
    }
    if (clothes) {
      if (isTakeOn) {
        if (clothes.isSuit) {
          this.m_data.ModelShowData.TakeOnLingBaoSuit(clothes.id);
          bqlog.SGameLog.info("[LingBao] [lingbaowardrobe] takeOn suit id = {0}", clothes.id);
        } else {
          if (clothes.type === 13) {
            const resultList = clothes.GetFacePartRelationList();
            this.m_data.ModelShowData.TakeOnLingBaoUnitList(resultList);
          } else {
            this.m_data.ModelShowData.TakeOnLingBaoUnit(clothes.id);
            bqlog.SGameLog.info("[LingBao] [lingbaowardrobe] takeOn unit id = {0}", clothes.id);
            if (clothes.type !== 2) {
              if (clothes.isSuit) {
                this.m_data.ModelShowData.TakeOffLingBaoSuit(clothes.id);
                bqlog.SGameLog.info("[LingBao] [lingbaowardrobe] takeOff suit id = {0}", clothes.id);
              } else {
                this.m_data.ModelShowData.TakeOffLingBaoUnit(clothes.id);
                bqlog.SGameLog.info("[LingBao] [lingbaowardrobe] takeOff unit id = {0}", clothes.id);
              }
            }
          }
        }
      } else {
        if (clothes.type !== 2) {
          if (clothes.isSuit) {
            this.m_data.ModelShowData.TakeOffLingBaoSuit(clothes.id);
            bqlog.SGameLog.info("[LingBao] [lingbaowardrobe] takeOff suit id = {0}", clothes.id);
          } else {
            this.m_data.ModelShowData.TakeOffLingBaoUnit(clothes.id);
            bqlog.SGameLog.info("[LingBao] [lingbaowardrobe] takeOff unit id = {0}", clothes.id);
          }
        }
      }
      bqlog.SGameLog.info(`[LingBao] 刷新灵宝衣橱模型显示完成 m_data.ModelViewPartLogic:${(this.m_data.ModelViewPartLogic ? "not null" : "null")}`);
      this.m_data.IsExistDiff = this.m_lingbaoSystem.IsWearDiff(this.m_data.ModelShowData.GetPartIDsForLoad(), this.m_data.OriginalModelShowData.GetPartIDsForLoad());
      this.ReFreshUIOfSaveBtn(this.m_data.IsExistDiff);
      animatorParam = new N.CLingBaoAnimatorInitialPram();
      animatorParam.m_BanTriggerAction = true;
      animatorParam.m_LingBaoIndexInScene = 0;
      animatorParam.m_LingBaoScene = N.enLingBaoScene.None;
      animatorParam.m_LingBaoShape = this.m_data.m_curShapeType;
      animatorParam.m_LingBaoWardrobeActionIndex = 25;
      this.m_data.ModelViewPartLogic.m_sacredAnimalDisplayLogic.SetLingBaoAnimatorInitialParam(animatorParam);
      this.m_data.ModelViewPartLogic.SetAppearanceData(this.m_data.ModelShowData);
    }
  }
  StartWearClothesAnim() {
    bqlog.SGameLog.info("CLingBaoWardrobeFormView StartWearClothesAnim");
    this.m_puertProxyView.StartCoroutine(puerts.cs_generator((function* () {
      bqlog.SGameLog.info("CLingBaoWardrobeFormView StartWearClothesAnim In");
      yield new U.WaitForSeconds(0.5);
      if (this.m_data.m_curShapeType === 2) {
        bqlog.SGameLog.info("CLingBaoWardrobeFormView StartWearClothesAnim TriggerNextAction v3");
        bqlog.SGameLog.info(`CLingBaoWardrobeFormView ModelViewPartLogic : ${(this.m_data.ModelViewPartLogic ? "not null" : "null")}`);
        bqlog.SGameLog.info(`CLingBaoWardrobeFormView m_sacredAnimalDisplayLogic : ${(this.m_data.ModelViewPartLogic.m_sacredAnimalDisplayLogic ? "not null" : "null")}`);
        this.m_data.ModelViewPartLogic.m_sacredAnimalDisplayLogic.DelayTriggerNextAction(0, 25);
        bqlog.SGameLog.info("CLingBaoWardrobeFormView StartWearClothesAnim TriggerNextAction End");
      } else {
      }
    }).bind(this)));
  }
  IsTakenOn(wearSuitPartIds, suitID, clothes) {
    let res = false;
    if (clothes.isSuit) {
      res = suitID === clothes.id;
    } else {
      const len = wearSuitPartIds.Length;
      for (let i = 0; i < len; i++) {
        if (wearSuitPartIds.get_Item(i) === clothes.id) {
          res = true;
          break;
        }
      }
    }
    return res;
  }
  RefreshUIOfNameGroup() {
    if (!this.m_data.curSelectedClothes) {
      this.skinNameGroupSingle.SetActive(false);
      this.skinNameGroupMultiple.SetActive(false);
    } else {
      if (this.m_data.curReLationClothes.length <= 0) {
        this.skinNameGroupSingle.SetActive(true);
        this.skinNameGroupMultiple.SetActive(false);
        this.partSkinName.text = this.m_data.curSelectedClothes.name;
      } else {
        this.skinNameGroupSingle.SetActive(false);
        this.skinNameGroupMultiple.SetActive(true);
        this.suitSkinName.text = this.m_data.curSelectedClothes.name;
        this.suiParttList.SetElementAmount(this.m_data.curReLationClothes.length);
      }
    }
    this.RefreshUIOfSuitFeature();
  }
  RefreshUIOfSuitFeature() {
    bqlog.SGameLog.info("[LingBao] RefreshUIOfSuitFeature");
    if (!this.m_data.curSelectedClothes) {
      this.suitFeatureNode.gameObject.SetActive(false);
      return;
    }
    if (this.m_data.curSelectedClothes.isSuit) {
      const suitId = this.m_data.curSelectedClothes.id;
      bqlog.SGameLog.debug(`[LingBao] RefreshUIOfSuitFeature suitId:${suitId}`);
      this.suitFeatureNode.gameObject.SetActive(true);
      N.CUINestedWidgetUtils.RemoveAllListener(this.suitFeatureNode);
      N.CUINestedWidgetUtils.AddListener(this.suitFeatureNode, CachableBinder.bind(this.OnSuitFeatureLoad, this));
      this.suitFeatureNode.LoadWidget();
      return;
    }
    this.suitFeatureNode.gameObject.SetActive(false);
  }
  OnSuitFeatureLoad(isSucceed, nw) {
    if (!isSucceed) {
      bqlog.SGameLog.info("[LingBao] error OnSuitFeatureLoad failed");
      return;
    }
    if (!this.m_data.curSelectedClothes) {
      return;
    }
    if (this.m_data.curSelectedClothes.isSuit) {
      let MaxValue = N.GameDataMgr.GetSrvGlobeValue(1404, 2);
      const suitCfgData = this.m_lingbaoSystem?.suitMap.get(this.m_data.curSelectedClothes.id);
      const suitFeatureArray = suitCfgData?.Features;
      if (!suitFeatureArray) {
        return;
      }
      const validFeatureArray = [];
      for (let i = 0; i < suitFeatureArray.length; i++) {
        if (suitFeatureArray[i] > 0) {
          validFeatureArray.push(suitFeatureArray[i]);
        }
      }
      if (validFeatureArray.length > 0) {
        MaxValue = (validFeatureArray.length > MaxValue ? MaxValue : validFeatureArray.length);
      } else {
        MaxValue = 0;
      }
      if (MaxValue === 0) {
        this.suitFeatureNode.gameObject.SetActive(false);
        return;
      }
      const cuicomponent = nw.WidgetTrans.gameObject.GetComponent(puerts.$typeof(N.CUIComponent));
      const listGO = cuicomponent.GetWidget(0);
      this.ShowSuitFeatureList(listGO, validFeatureArray, this.m_data.curSelectedClothes.id, MaxValue);
      return;
    }
    this.suitFeatureNode.gameObject.SetActive(false);
  }
  ShowSuitFeatureList(listGo, featureTypes, suitID, MaxValue) {
    const isShowArrow = featureTypes.length > MaxValue;
    const cuiList = listGo.GetComponent(puerts.$typeof(N.CUIListScript));
    cuiList.SetElementAmount(MaxValue);
    const suitFeatureBgPathPrefix = "UGUI/Form/HOK/164_LingBao/LingBaoHome/Sprite/SuitFeature/";
    for (let i = 0; i < MaxValue; i++) {
      const listItemGO = cuiList.GetElemenet(i);
      const itemComponent = listItemGO.GetComponent(puerts.$typeof(N.CUIComponent));
      const listItemBgGO = itemComponent.GetWidget(0);
      const listItemTextGo = itemComponent.GetWidget(1);
      const arrowGO = itemComponent.GetWidget(2);
      const featureType = featureTypes[i];
      const featureCfgData = N.CLingBaoUtility.GetLingBaoFeatureConf(featureType);
      if (featureCfgData) {
        listItemBgGO.SetActive(true);
        listItemTextGo.SetActive(true);
        listItemTextGo.GetComponent(puerts.$typeof(N.Text2)).text = N.CTextManager.instance.GetText(featureCfgData.szLabelDesc);
        N.CUICommonSystem.SetObjImage(listItemBgGO, suitFeatureBgPathPrefix + featureCfgData.szLabelBgName, this.m_puertProxyView.m_belongedFormScript);
        const eventParam = Utils.GetUIEventParam(N.CInteger);
        eventParam.m_value = suitID;
        N.CUICommonSystem.SetUIEventScriptWithGo(listItemBgGO, -1356243081, N.enUIEventType.Click, eventParam);
        if (isShowArrow) {
          if (i === (MaxValue - 1)) {
            arrowGO.SetActive(true);
            const eventParam1 = Utils.GetUIEventParam(N.CInteger);
            eventParam1.m_value = suitID;
            N.CUICommonSystem.SetUIEventScriptWithGo(arrowGO, -1356243081, N.enUIEventType.Click, eventParam);
          }
        } else {
          arrowGO.SetActive(false);
          listItemBgGO.SetActive(false);
          listItemTextGo.SetActive(false);
          arrowGO.SetActive(false);
        }
      } else {
        listItemBgGO.SetActive(false);
        listItemTextGo.SetActive(false);
        arrowGO.SetActive(false);
      }
    }
  }
  ReFreshUIOfSaveBtn(isInteract) {
    if (isInteract) {
      this.disable.SetActive(false);
      this.save.SetActive(true);
      return;
    }
    this.save.SetActive(false);
    this.disable.SetActive(true);
  }
  RefreshUIOfAssetTypeList() {
    this.mtypeList.SetElementAmount(this.m_data.AssetTypeData.length);
  }
  RefreshUIOfClothesList() {
    N.CUICommonSystem.CancelLingBaoClothesIconCdnReq();
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.RefreshUIOfClothesList");
    this.mskinList.SetElementAmount(this.m_data.WardrobeData.length);
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.RefreshUIOfClothesList");
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.RefreshUIOfClothesListNew");
    const clothesList = this.m_data.WardrobeData;
    var usingClothes;
    const len = clothesList.length;
    for (let i = 0; i < len; i++) {
      const clothes = clothesList[i];
      let isUsing = false;
      if (this.m_data.IsExistInCurWearPlan(clothes.id, clothes.isSuit)) {
        isUsing = true;
        this.mskinList.SelectElement(i);
        usingClothes = clothes;
        break;
      }
      const colorPlanIds = clothes.GetColorPlanIDList();
      for (const colorPlanId of colorPlanIds) {
        if (!(this.m_data.IsExistInCurWearPlan(colorPlanId, clothes.isSuit))) {
          continue;
        }
        isUsing = true;
        this.mskinList.SelectElement(i);
        usingClothes = this.m_data.GetClothesAndCreateCache(colorPlanId, clothes.isSuit);
        break;
      }
    }
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.RefreshUIOfClothesListNew");
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.RefreshUIOfClothesLisColor");
    if (usingClothes) {
      this.m_data.curSelectedClothes = usingClothes;
      this.RefreshUIOfNameGroup();
      if (usingClothes.parentId === 0) {
        this.m_data.ColorPlanData = usingClothes.GetColorPlanList();
      } else {
        clothes = this.m_data.GetClothesAndCreateCache(usingClothes.parentId, usingClothes.isSuit);
        if (clothes) {
          this.m_data.ColorPlanData = clothes.GetColorPlanList();
        }
      }
      if (this.m_data.ColorPlanData.length > 0) {
        this.RefreshUIOfColorPlanList();
        this.mskinList.SelectElement(-1);
        this.m_data.curSelectedClothes = undefined;
        this.RefreshUIOfNameGroup();
      }
    } else {
      this.mskinList.SelectElement(-1);
      this.m_data.curSelectedClothes = undefined;
      this.RefreshUIOfNameGroup();
    }
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.RefreshUIOfClothesLisColor");
  }
  RefreshUIOfColorPlanList() {
    this.mcolorList.SetElementAmount(this.m_data.ColorPlanData.length);
  }
  OnAssetTypeValueChanged() {
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.OnAssetTypeValueChangedAnglc");
    if (this.m_data.curSelectedAssetType !== undefined) {
      if (this.m_data.curSelectedAssetType.type === 9) {
        this.m_data.ModelViewPartLogic?.SetModelLocalEulerAngles(0, new U.Vector3(0, 0, 0));
      }
    } else {
      this.m_data.ModelViewPartLogic?.SetModelLocalEulerAngles(0, new U.Vector3(0, -180, 0));
    }
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.OnAssetTypeValueChangedAnglc");
    this.RefreshUIOfClothesList();
    this.RefreshUIOfColorPlanList();
  }
  OnClothesValueChanged(index, shouldWearId, lastIndex) {
    bqlog.SGameLog.info(`[LingBao] OnClothesValueChanged id:${shouldWearId}`);
    if (index >= 0) {
      let clothes = this.m_data.WardrobeData[index];
      bqlog.SGameLog.info(`[LingBao] OnClothesValueChanged id:${clothes.resLingBaoFaceID}`);
      if (shouldWearId > 0) {
        if (clothes.type !== 13) {
          clothes = this.m_data.GetClothesAndCreateCache(shouldWearId, clothes.isSuit);
        }
      }
      if (index === lastIndex) {
        const colorIndex = this.mcolorList.SelectedElementIndex;
        if (colorIndex >= 0) {
          if (colorIndex < this.m_data.ColorPlanData.length) {
            const selectColorPlan = this.m_data.ColorPlanData[colorIndex];
            const clothesToTakeOff = this.m_data.GetClothesAndCreateCache(selectColorPlan.suitOrPartId, selectColorPlan.isSuit);
            this.RefreshModel(clothesToTakeOff, false);
            this.m_data.curSelectedClothes = undefined;
            this.mskinList.SelectElement(-1);
            this.mcolorList.SelectElement(-1);
          }
        } else {
          if (clothes.type !== 2) {
            if (this.m_data.m_curShapeType === 2) {
              this.RefreshModel(clothes, false);
              this.m_data.curSelectedClothes = undefined;
              this.mskinList.SelectElement(-1);
              this.RefreshModel(clothes);
              this.RefreshUIOfColorPlanList();
              this.mcolorList.SelectElement(0);
            }
          }
        }
      } else {
        this.RefreshModel(clothes);
        this.RefreshUIOfColorPlanList();
        this.mcolorList.SelectElement(0);
      }
    }
    this.RefreshUIOfNameGroup();
  }
  OnColorPlanValueChanged(index, lastIndex) {
    if (index >= 0) {
      const colorPlan = this.m_data.ColorPlanData[index];
      const clothes = this.m_data.GetClothesAndCreateCache(colorPlan.suitOrPartId, colorPlan.isSuit);
      if (index !== lastIndex) {
        this.RefreshModel(clothes, true);
        let skinIndex = 0;
        if (clothes) {
          let i = 0;
          if (i < this.m_data.WardrobeData.length) {
            if (clothes.parentId === 0) {
              if (this.m_data.WardrobeData[i].id === clothes.id) {
                skinIndex = i;
                if (this.m_data.WardrobeData[i].id === clothes.parentId) {
                  skinIndex = i;
                } else {
                  i++;
                  skinIndex = -1;
                }
              }
            } else {
              if (this.m_data.WardrobeData[i].id === clothes.parentId) {
                skinIndex = i;
              } else {
                i++;
                skinIndex = -1;
              }
            }
          }
        }
        skinIndex = -1;
        this.mskinList.SelectElement(skinIndex);
      }
    }
    this.RefreshUIOfNameGroup();
  }
  OnTypeEelmentEnable(_uiEvent) {
    const cuiListScr = _uiEvent.m_srcWidgetScript;
    if (!cuiListScr) {
      return;
    }
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.OnTypeEelmentEnableNew");
    const index = _uiEvent.m_srcWidgetIndexInBelongedList;
    const assetTypeData = this.m_data.AssetTypeData[index];
    if (this.m_data.curSelectedAssetType?.type === assetTypeData.type) {
      this.mtypeList.SelectElement(index);
    }
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.OnTypeEelmentEnableNew");
    if (assetTypeData.unlock) {
      cuiListScr.GetWidget(enLingBaoWardrobeAssetTypeListElement_Widgets.EN_Lock_3).SetActive(false);
    } else {
      cuiListScr.GetWidget(enLingBaoWardrobeAssetTypeListElement_Widgets.EN_Lock_3).SetActive(true);
    }
    const nameText2 = _uiEvent.m_srcWidgetScript.GetWidget(enLingBaoWardrobeAssetTypeListElement_Widgets.EN_name_0).GetComponent(puerts.$typeof(N.Text2));
    N.CUICommonSystem.SetObjImage(cuiListScr.GetWidget(enLingBaoWardrobeAssetTypeListElement_Widgets.EN_paticle_1), assetTypeData.GetSelectedIconPath(), _uiEvent.m_srcFormScript);
    N.CUICommonSystem.SetObjImage(cuiListScr.GetWidget(enLingBaoWardrobeAssetTypeListElement_Widgets.EN_unSelected_2), assetTypeData.GetUnselectedIconPath(), _uiEvent.m_srcFormScript);
    nameText2.text = assetTypeData.name;
  }
  OnSkinElementEnable(_uiEvent) {
    const cuiListScr = _uiEvent.m_srcWidgetScript;
    if (!cuiListScr) {
      return;
    }
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.OnSkinElementEnableNew");
    const index = _uiEvent.m_srcWidgetIndexInBelongedList;
    const clothes = this.m_data.WardrobeData[index];
    const itemCellNW = cuiListScr.GetWidget(enLingBaoWardrobeSkinListElement_Widgets.EN_LingBaoImg_3).GetComponent(puerts.$typeof(N.CUINestedWidget));
    const lock = cuiListScr.GetWidget(enLingBaoWardrobeSkinListElement_Widgets.EN_lock_2);
    const using = cuiListScr.GetWidget(enLingBaoWardrobeSkinListElement_Widgets.EN_using_1);
    let isUsing = this.m_data.IsExistInSavePlan(clothes.id, clothes.isSuit);
    N.CUICommonSystem.SetObjActive(lock, !clothes.unlock);
    const colorPlanIds = clothes.GetColorPlanIDList();
    if (!isUsing) {
      for (const colorPlanId of colorPlanIds) {
        if (!(!isUsing)) {
          continue;
        }
        isUsing = this.m_data.IsExistInSavePlan(colorPlanId, clothes.isSuit);
        if (isUsing) {
          break;
        }
      }
    }
    if (!clothes.unlock) {
      if (this.m_SacredAnimalSystem) {
        for (const colorPlanId of colorPlanIds) {
          if (clothes.isSuit) {
            if (!(this.m_SacredAnimalSystem.IsOwnLingBaoBySuitID(colorPlanId))) {
              continue;
            }
            N.CUICommonSystem.SetObjActive(lock, false);
            break;
          }
          if (!(this.m_SacredAnimalSystem.IsOwnLingBaoByUnitID(colorPlanId))) {
            continue;
          }
          N.CUICommonSystem.SetObjActive(lock, false);
          break;
        }
      }
    }
    N.CUICommonSystem.SetObjActive(using, isUsing);
    N.CUICommonSystem.SetLingBaoClothesCell(itemCellNW.WidgetTrans, _uiEvent.m_srcFormScript, clothes.name, clothes.GetIconPath(), clothes.GetIpPath(), clothes.GetBIGQualityIconPath(), !clothes.unlock);
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.OnSkinElementEnableNew");
  }
  OnColorElementEnable(_uiEvent) {
    const cuiListScr = _uiEvent.m_srcWidgetScript;
    if (!cuiListScr) {
      return;
    }
    const index = _uiEvent.m_srcWidgetIndexInBelongedList;
    const colorPlan = this.m_data.ColorPlanData[index];
    const clothes = this.m_data.GetClothesAndCreateCache(colorPlan.suitOrPartId, colorPlan.isSuit);
    if (!clothes) {
      return;
    }
    const img = cuiListScr.GetWidget(enLingBaoWardrobeUIColotPlanListElement_Widgets.EN_color_0);
    const lock = cuiListScr.GetWidget(enLingBaoWardrobeUIColotPlanListElement_Widgets.EN_lock_1);
    const using = cuiListScr.GetWidget(enLingBaoWardrobeUIColotPlanListElement_Widgets.EN_using_2);
    const isUsing = this.m_data.IsExistInSavePlan(clothes.id, clothes.isSuit);
    if (this.m_data.curSelectedClothes) {
      if (clothes) {
        if (this.m_data.curSelectedClothes.id === clothes.id) {
          if (this.m_data.curSelectedClothes.isSuit === clothes.isSuit) {
            if (this.m_data.ColorPlanData.length > 0) {
              this.mcolorList.SelectElement(index);
            }
          }
        }
      }
    }
    N.CUICommonSystem.SetObjActive(lock, !colorPlan.unlock);
    const imgScript = img.GetComponent(puerts.$typeof(N.CUIImage));
    N.CDNSystem.GetInstance().CancelLoadPicture(imgScript);
    N.CDNSystem.GetInstance().LoadPicture(imgScript, colorPlan.GetIconPath(), N.EnmCDNType.eCDNLingBaoColor, undefined, N.EnmCDNReqFlags.enUseDownloadImageWhenLoading);
    N.CUICommonSystem.SetObjActive(using, isUsing);
  }
  OnSuitPartElementEnable(_uiEvent) {
    const cuiListScr = _uiEvent.m_srcWidgetScript;
    if (!cuiListScr) {
      return;
    }
    const index = _uiEvent.m_srcWidgetIndexInBelongedList;
    const clothes = this.m_data.curReLationClothes[index];
    cuiListScr.GetWidget(enLingBaoWardrobeSuitPartListElement_Widgets.EN_using_2).SetActive(false);
    const lock = cuiListScr.GetWidget(enLingBaoWardrobeSuitPartListElement_Widgets.EN_lock_1);
    const img = cuiListScr.GetWidget(enLingBaoWardrobeSuitPartListElement_Widgets.EN_skinImg_0);
    const qualityImg = cuiListScr.GetWidget(enLingBaoWardrobeSuitPartListElement_Widgets.EN_Quality_3);
    const iconPath = clothes.GetIconPath();
    if (iconPath) {
      N.CUICommonSystem.SetObjImage(img, iconPath, _uiEvent.m_srcFormScript);
    }
    N.CUICommonSystem.SetObjImage(qualityImg, clothes.GetSmallQualityIconPath(), _uiEvent.m_srcFormScript);
    let unLock = false;
    if (this.m_SacredAnimalSystem) {
      if (clothes.isSuit) {
        unLock = this.m_SacredAnimalSystem.IsOwnLingBaoByUnitID(clothes.id);
      } else {
        unLock = this.m_SacredAnimalSystem.IsOwnLingBaoBySuitID(clothes.id);
      }
      N.CUICommonSystem.SetObjActive(lock, !unLock);
    }
  }
}
export { enCLingBaoNewlyAcquiredAssetNodeTag };
export { CLingBaoNewlyAcquiredAssetNode };
export { CLingBaoNewlyAcquiredAssetData };
export { CLingBaoAssetType };
export { CLingBaoClothes };
export { CLingBaoClothesColorPlan };
export { CLingBaoWardrobeViewDataAssetTypeList };
export { CLingBaoWardrobeViewDataClothesList };
export { CLingbaoWardrobeViewDataColorPlanList };
export { CLingBaoWardrobeFormViewData };
export { enLingBaoWardrobeSuitPartListElement_Widgets };
export { enLingBaoWardrobeAssetTypeListElement_Widgets };
export { enLingBaoWardrobeSkinListElement_Widgets };
export { enLingBaoWardrobeUIColotPlanListElement_Widgets };
export { CLingBaoWardrobeFormView as default };

