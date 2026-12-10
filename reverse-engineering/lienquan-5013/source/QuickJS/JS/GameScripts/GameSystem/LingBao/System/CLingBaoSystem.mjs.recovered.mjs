/* ===== Module: <prebuilt-mod> ===== */
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CLingBaoSystem {
  constructor() {
    this.m_sacredAnimalSystem = undefined;
    this.b_isDataLoaded = false;
    this.newlyAcquiredSuitIDs = [];
    this.newlyAcquiredSuitPartIDs = [];
    this.assetTypeList = [];
    this.suitList = [];
    this.suitMap = new Map();
    this.actionList = [];
    this.suitPartInfoList = [];
    this.suitPartInfoMap = new Map();
    this.suitPartRelationInfoList = [];
    this.suitPartRelationInfoMap = new Map();
    this.colorPlanList = [];
    this.colorPlanMap = new Map();
  }
  Init() {
    bqlog.SGameLog.info("[LingBao] CLingBaoSystem Init");
    this.m_sacredAnimalSystem = N.CSacredAnimalSystem.GetInstance();
    appInstance.AddEventHandler1(N.EventIDNew.LINGBAO_AddNewRes, this.OnCommResAdd, this, N.COMDT_LINGBAO_PART_ITEM);
    appInstance.AddEventHandler(N.EventIDNew.LINGBAO_NEWBIE_FINISHED, this.OnFinishLingbaoNewbie, this);
    appInstance.AddEventHandler1(N.EventIDNew.LINGBAO_SET_CUSTOM_OUTFIT_RESPONED, this.OnGetWardrobeSaveRes, this, CSharp.System.Int32);
  }
  UnInit() {
    appInstance.RemoveEventHandler1(N.EventIDNew.LINGBAO_AddNewRes, this.OnCommResAdd, this, N.COMDT_LINGBAO_PART_ITEM);
    appInstance.RemoveEventHandler(N.EventIDNew.LINGBAO_NEWBIE_FINISHED, this.OnFinishLingbaoNewbie, this);
    appInstance.RemoveEventHandler1(N.EventIDNew.LINGBAO_SET_CUSTOM_OUTFIT_RESPONED, this.OnGetWardrobeSaveRes, this, CSharp.System.Int32);
  }
  SendChangeCatchphrase(name, callBack) {
    bqlog.SGameLog.info("[LingBao] CLingBaoSystem SendChangeCatchphrase");
    N.TdrProto.SendMsgPromise(22561, 22562, { Name: name }, this, true).then(function (Rep) {
      const errCode = Rep.Result.ResultId;
      if (errCode === 0) {
        bqlog.SGameLog.info("[LingBao] CLingBaoSystem SendChangeCatchphrase success");
        const txtTips = N.CTextManager.GetInstance().GetText("LINGBAO_CATCHPHRASE_CHANGE_SUCCESS");
        N.OLDSYS_CUIManager.GetInstance().OpenTips(txtTips);
        callBack(Rep);
        return;
      }
      if (errCode === 94237) {
        bqlog.SGameLog.error("[LingBao] CLingBaoSystem SendChangeCatchphrase errCode {}", errCode);
        txtTips = N.CTextManager.GetInstance().GetText("LINGBAO_NAME_NOT_ALLOW");
        N.OLDSYS_CUIManager.GetInstance().OpenTips(txtTips);
        return;
      }
      if (errCode === 94233) {
        bqlog.SGameLog.error("[LingBao] CLingBaoSystem SendChangeCatchphrase errCode {}", errCode);
        txtTips = N.CTextManager.GetInstance().GetText("LINGBAO_NAME_CD");
        N.OLDSYS_CUIManager.GetInstance().OpenTips(txtTips);
        callBack(Rep);
        return;
      }
      if (errCode === 94236) {
        bqlog.SGameLog.error("[LingBao] CLingBaoSystem SendChangeCatchphrase errCode {}", errCode);
        txtTips = N.CTextManager.GetInstance().GetText("LINGBAO_NAME_NOT_UNLOCK");
        N.OLDSYS_CUIManager.GetInstance().OpenTips(txtTips);
        return;
      }
      if (errCode === 94240) {
        bqlog.SGameLog.error("[LingBao] CLingBaoSystem SendChangeCatchphrase errCode {}", errCode);
        txtTips = N.CTextManager.GetInstance().GetText("LINGBAO_NAME_IN_BANTIME");
        N.OLDSYS_CUIManager.GetInstance().OpenTips(txtTips);
        return;
      }
      bqlog.SGameLog.error("[LingBao] CLingBaoSystem SendChangeCatchphrase errCode {}", errCode);
      txtTips = N.CTextManager.GetInstance().GetText("LINGBAO_NAME_UNKNOWN_EXCEPTION");
      N.OLDSYS_CUIManager.GetInstance().OpenTips(`${txtTips}: ${errCode}`);
    }).catch(function (err) {
      bqlog.SGameLog.fatal("[LingBao] CLingBaoSystem SendChangeCatchphrase have err {}", err.toString());
    });
  }
  IsLingBaoWardrobeHasNewThings() {
    if (this.newlyAcquiredSuitIDs.length === 0 || (this.newlyAcquiredSuitPartIDs.length === 0)) {
      this.InitNewlyRequiredData();
    }
    if (this.newlyAcquiredSuitIDs.length > 0 || (this.newlyAcquiredSuitPartIDs.length > 0)) {
      bqlog.SGameLog.info("[LingBaoSystem] IsLingBaoWardrobeHasNewThings: true");
      return true;
    }
    return false;
  }
  LoadDatacfg() {
    bqlog.SGameLog.info("[LingBao] CLingBaoSystem LoadDatacfg");
    N.TdrData.ResSacredAnimalAssetTypeDatabin.forEach(function (data) {
      this.assetTypeList.push(data);
    });
    bqlog.SGameLog.info("[LingBao] CLingBaoSystem LoadDatacfg 读取资产类别表完成");
    N.TdrData.ResSacredAnimalAssetSuitDatabin.forEach(function (data) {
      this.suitList.push(data);
      this.suitMap.set(data.ID, data);
    });
    bqlog.SGameLog.info("[LingBao] CLingBaoSystem LoadDatacfg 读取数套装数据档完成");
    N.TdrData.ResSacredAnimalPartInfoDatabin.forEach(function (data) {
      this.suitPartInfoList.push(data);
      this.suitPartInfoMap.set(data.ID, data);
    });
    bqlog.SGameLog.info("[LingBao] CLingBaoSystem LoadDatacfg 读取部件信息表完成");
    N.TdrData.ResSacredAnimalSuitPartDatabin.forEach(function (data) {
      this.suitPartRelationInfoList.push(data);
      this.suitPartRelationInfoMap.set(data.ID, data);
    });
    bqlog.SGameLog.info("[LingBao] CLingBaoSystem LoadDatacfg 读取部件关联表完成");
    N.TdrData.ResLingBaoLotteryColorPlanConfDatabin.forEach(function (data) {
      this.colorPlanList.push(data);
      this.colorPlanMap.set(data.ID, data);
    });
    bqlog.SGameLog.info("[LingBao] CLingBaoSystem LoadDatacfg 读取染色方案表完成");
    this.b_isDataLoaded = true;
    bqlog.SGameLog.info("[LingBao] CLingBaoSystem LoadDatacfg 完成");
  }
  ClearDatacfg() {
    this.assetTypeList = [];
    this.suitList = [];
    this.suitPartInfoList = [];
    this.suitPartRelationInfoList = [];
    this.colorPlanList = [];
  }
  GetNewlyRequiredKey(isSuit, roleInfo) {
    let key = "";
    if (roleInfo) {
      if (isSuit) {
        key = `Key_newlyRequired_SuitIDs_Local_worldID=${roleInfo.logicWorldID}_UID=${roleInfo.playerUllUID}`;
      } else {
        key = `Key_newlyRequired_SuitPartIDs_Local_worldID=${roleInfo.logicWorldID}_UID=${roleInfo.playerUllUID}`;
      }
    }
    return key;
  }
  InitNewlyRequiredData() {
    bqlog.SGameLog.info("[LingBaoSystem] InitNewlyRequiredData");
    const roleInfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    if (!roleInfo) {
      return;
    }
    const suitKey = this.GetNewlyRequiredKey(true, roleInfo);
    const suitData = U.PlayerPrefs.GetString(suitKey);
    try {
      if (suitData) {
        if (suitData !== "") {
          this.newlyAcquiredSuitIDs = JSON.parse(suitData);
          bqlog.SGameLog.info(`[CLingbaoSystem] 解析本地存储新获得的【套装】数据: ${suitData}`);
        }
      } else {
        bqlog.SGameLog.info("[CLingbaoSystem] 本地存储没有新获得的套装数据");
      }
    } catch (error) {
      bqlog.SGameLog.info("[CLingbaoSystem] 解析本地存储新获得的套装数据失败");
    }
    const suitPartkey = this.GetNewlyRequiredKey(false, roleInfo);
    const suitPartData = U.PlayerPrefs.GetString(suitPartkey);
    try {
      if (suitPartData) {
        if (suitPartData != "") {
          this.newlyAcquiredSuitPartIDs = JSON.parse(suitPartData);
          bqlog.SGameLog.info(`[CLingbaoSystem] 解析本地存储新获得的【部件】数据: ${suitPartData}`);
        }
      } else {
        bqlog.SGameLog.info("[CLingbaoSystem] 本地存储没有新获得的部件数据");
      }
      return;
    } catch (error) {
      bqlog.SGameLog.info("[CLingbaoSystem] 解析本地存储新获得的部件数据失败");
    }
  }
  SaveNewlyRequiredData() {
    const roleInfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    if (!roleInfo) {
      return;
    }
    if (this.newlyAcquiredSuitIDs) {
      const suitKey = this.GetNewlyRequiredKey(true, roleInfo);
      const suitData = JSON.stringify(this.newlyAcquiredSuitIDs);
      bqlog.SGameLog.info(`[CLingbaoSystem] 当前保存的套装${suitData}`);
      U.PlayerPrefs.SetString(suitKey, suitData);
    }
    if (this.newlyAcquiredSuitPartIDs) {
      const suitPartkey = this.GetNewlyRequiredKey(false, roleInfo);
      const suitPartData = JSON.stringify(this.newlyAcquiredSuitPartIDs);
      bqlog.SGameLog.info(`[CLingbaoSystem] 当前保存的部件${suitPartData}`);
      U.PlayerPrefs.SetString(suitPartkey, suitPartData);
    }
  }
  IsWearDiff(wearSuitPartIds, originalSuitPartIDs) {
    let res = false;
    if (wearSuitPartIds.Length !== originalSuitPartIDs.Length) {
      res = true;
    } else {
      const len = wearSuitPartIds.Length;
      let exsitSame = false;
      for (let i = 0; i < len; i++) {
        exsitSame = false;
        for (let j = 0; j < len; j++) {
          if (wearSuitPartIds.get_Item(i) === originalSuitPartIDs.get_Item(j)) {
            exsitSame = true;
          }
        }
        if (!exsitSame) {
          res = true;
          break;
        }
      }
    }
    return res;
  }
  OnGetWardrobeSaveRes(res) {
    bqlog.SGameLog.info(`[LingBao] OnGetWardrobeSaveRes: res: ${res}`);
    if (res === 0) {
      if (!N.CUIManager.GetInstance().GetForm(_a.LingbaoNewbie_Form_Path)) {
        N.CMessageBoxHelper.GetInstance().OpenTips(N.CTextManager.GetInstance().GetText("DimensionCloset_SaveSuccessTip"));
        return;
      }
    }
    bqlog.SGameLog.info(`[LingBaoSystem] OnGetWardrobeSaveRes: 保存灵宝装扮方案失败,错误码：${res}`);
  }
  OnCommResAdd(msg) {
    bqlog.SGameLog.info("[LingBaoSystem] OnCommResAdd", msg);
    const sacredAnimalSysytem = N.CSacredAnimalSystem.GetInstance();
    if (!sacredAnimalSysytem) {
      return;
    }
    bqlog.SGameLog.info(`[LingBaoSystem] OnCommResAdd item id: ${msg.iItemID}`);
    if (msg.dwEndTime !== 0) {
      bqlog.SGameLog.info("[LingBaoSystem] OnCommResAdd dwEndTime !== 0");
      return;
    }
    const suitCfg = N.TdrData.ResSacredAnimalAssetSuitDatabin.get(msg.iItemID);
    if (suitCfg) {
      if (suitCfg.ID !== 0) {
        if (sacredAnimalSysytem.IsOwnLingBaoBySuitID(suitCfg.ID)) {
          this.newlyAcquiredSuitIDs.push(suitCfg.ID);
          bqlog.SGameLog.info(`[LingBaoSystem] OnCommResAdd 新获得了套装 id: ${suitCfg.ID}`);
        } else {
          const partCfg = N.TdrData.ResSacredAnimalPartInfoDatabin.get(msg.iItemID);
          if (partCfg) {
            if (partCfg.ID !== 0) {
              if (sacredAnimalSysytem.IsOwnLingBaoByUnitID(partCfg.ID)) {
                this.newlyAcquiredSuitPartIDs.push(partCfg.ID);
                bqlog.SGameLog.info(`[LingBaoSystem] OnCommResAdd 新获得了部件 id: ${partCfg.ID}`);
              }
            }
          }
        }
      }
    } else {
      partCfg = N.TdrData.ResSacredAnimalPartInfoDatabin.get(msg.iItemID);
      if (partCfg) {
        if (partCfg.ID !== 0) {
          if (sacredAnimalSysytem.IsOwnLingBaoByUnitID(partCfg.ID)) {
            this.newlyAcquiredSuitPartIDs.push(partCfg.ID);
            bqlog.SGameLog.info(`[LingBaoSystem] OnCommResAdd 新获得了部件 id: ${partCfg.ID}`);
          }
        }
      }
    }
    this.SaveNewlyRequiredData();
  }
  RemoveNewlyRequiredAndSave(isSuit, id) {
    if (isSuit) {
      const len = this.newlyAcquiredSuitIDs.length;
      let i = len - 1;
      if (i >= 0) {
        if (this.newlyAcquiredSuitIDs[i] === id) {
          this.newlyAcquiredSuitIDs.splice(i);
        }
        i--;
        len = this.newlyAcquiredSuitPartIDs.length;
        for (i = len - 1; i >= 0; i--) {
          if (this.newlyAcquiredSuitPartIDs[i] === id) {
            this.newlyAcquiredSuitPartIDs.splice(i);
          }
        }
      }
    }
    len = this.newlyAcquiredSuitPartIDs.length;
    for (i = len - 1; i >= 0; i--) {
      if (this.newlyAcquiredSuitPartIDs[i] === id) {
        this.newlyAcquiredSuitPartIDs.splice(i);
      }
    }
    this.SaveNewlyRequiredData();
  }
  OnFinishLingbaoNewbie() {
    N.CUIEventManager.GetInstance().DispatchUIEvent(-2014694459);
    N.CUIEventManager.GetInstance().DispatchUIEvent(-1365581909);
  }
}
var _a = CLingBaoSystem;
CLingBaoSystem.SPRITE_FOLDER_PATH = "UGUI/Form/HOK/164_LingBao/LingBaoHome/Sprite/";
CLingBaoSystem.ICON_FOLDER_PATH = `${_a.SPRITE_FOLDER_PATH}Clothes/`;
CLingBaoSystem.TYPE_ICON_FOLDER_PATH = `${_a.SPRITE_FOLDER_PATH}Tab/Select/`;
CLingBaoSystem.TYPE_ICON_FOLDER_PATH_UNSELCT = `${_a.SPRITE_FOLDER_PATH}Tab/Unselect/`;
CLingBaoSystem.COLOR_FOLDER_PATH = `${_a.SPRITE_FOLDER_PATH}Color/withBorder/`;
CLingBaoSystem.QUALITY_ICON_FOLDER_PATH_BIG = `${_a.SPRITE_FOLDER_PATH}Quality/Big/`;
CLingBaoSystem.QUALITY_ICON_FOLDER_PATH_SMALL = `${_a.SPRITE_FOLDER_PATH}Quality/Small/`;
CLingBaoSystem.IP_FOLDER_PATH = N.CUIStaticVarsHelper.s_Sprite_Dynamic_SkinQuality_Dir;
CLingBaoSystem.LingbaoNewbie_Form_Path = "UGUI/Form/HOK/164_LingBao/LingBaoHome/Form/Form_LingBaoNewbie.prefab";
let _default_ = CLingBaoSystem;
export { _default_ as default };

