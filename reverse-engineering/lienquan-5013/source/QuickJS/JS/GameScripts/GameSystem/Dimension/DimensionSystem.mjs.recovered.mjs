/* ===== Module: <prebuilt-mod> ===== */
import { appInstance } from "../../../MainApp.mjs";
import DimensionLogic from "./DimensionLogic.mjs";
import { Utils } from "../../Util/Util.mjs";
import { bqlog } from "../../../Plugins/BqLog.mjs";

class DimensionSystem {
  constructor() {
    this.createRoleTimeout = 4 * 60;
    this.loadingStartTime = 0;
  }
  static GetSelf() {
    return appInstance.GetSystem(DimensionSystem);
  }
  Init() {
  }
  UnInit() {
  }
  ReqCreateRole(gender, skinColorID) {
    N.CMessageBoxHelper.instance.OpenSendMsgAlert();
    bqlog.SGameLog.info(" DimensionSystem ReqCreateRole CSID_CREATE_DIMENSION_MAP_ROLE_REQ gender: {0}, skinColorID: {1}", gender, skinColorID);
    N.TdrProto.SendMsgPromise(22920, 22921, { RoleInfo: { Gender: gender, SkinColorID: skinColorID } }, this, true).then(function (createRoleRsp) {
      N.CMessageBoxHelper.instance.CloseSendMsgAlert();
      const errCode = createRoleRsp.Result.ResultId;
      const ok = errCode === 0;
      bqlog.SGameLog.info(" DimensionSystem ReqCreateRole SCID_CREATE_DIMENSION_MAP_ROLE_RSP errorCode:{0}", errCode);
      if (ok) {
        this.SetDimensionInfo(createRoleRsp.DimensionMapInfo);
      } else {
        N.CDimensionSystem.instance.ProcessProtocolResult(errCode);
      }
      Utils.TsDispatchEvent(DimensionLogic.Events.CreateRoleRsp, createRoleRsp);
      appInstance.BroadCastEvent(N.EventIDNew.Dimension_CreateRole_Rsp);
      N.OLDSYS_CUIEventManager.GetInstance().DispatchUIEvent(35419);
      N.CUIEventManager.GetInstance().DispatchUIEvent(-152126027);
    }).catch(function (reson) {
      bqlog.SGameLog.error(" DimensionSystem ReqCreateRole exception:", reson);
    });
  }
  SetDimensionInfo(msgDimensionMapInfo) {
    N.CDimensionSystem.SetGenderFromServer(msgDimensionMapInfo.RoleInfo.Gender);
    N.CDimensionSystem.SetSkinColorIDFromServer(msgDimensionMapInfo.RoleInfo.SkinColorID);
    N.CDimensionSystem.IsRoleCreated = msgDimensionMapInfo.HasRole !== 0;
    bqlog.SGameLog.info("SetDimensionInfo IsRoleCreated:{0}, Gender:{1}, SkinColorID:{2}", N.CDimensionSystem.IsRoleCreated, msgDimensionMapInfo.RoleInfo.Gender, msgDimensionMapInfo.RoleInfo.SkinColorID);
  }
  ReqChangeGender(changeData) {
    N.TdrProto.SendMsgPromise(22902, 22903, { Gender: changeData.gender, SkinColorID: changeData.skinColorID }, this, true).then(function (rsp) {
      const dimensionSystem = N.CDimensionSystem.GetInstance();
      const ok = dimensionSystem.ProcessProtocolResult(rsp.Result.ResultId) === 0;
      Utils.TsDispatchEvent(DimensionLogic.Events.ChangeGenderRsp, ok);
    }).catch(function (ex) {
      N.console.error("DimensionSystem ReqSwitchGender exception:", ex);
      Utils.TsDispatchEvent(DimensionLogic.Events.ChangeGenderRsp, false);
    });
  }
  GetSkinColorList() {
    const skinColorList = N.CDimensionSystem.GetSkinColorList(true);
    const skinColorArray = new Array();
    for (let i = 0; i < skinColorList.Count; i++) {
      skinColorArray.push(skinColorList.get_Item(i));
    }
    return skinColorArray;
  }
}
export { DimensionSystem as default };

