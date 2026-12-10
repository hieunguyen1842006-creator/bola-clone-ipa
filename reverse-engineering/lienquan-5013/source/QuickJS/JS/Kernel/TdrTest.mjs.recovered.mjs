/* ===== Module: <prebuilt-mod> ===== */
import TdrProtoCfg from "./Tdr/TdrProtoCfg.mjs";

var {PuertsMsgHandler} = CSharp.Assets.Scripts.GameSystem;
class TdrTest {
  static CreateCSPKG(msgId, msgBody) {
    const fieldName = TdrTest.tdrProtoCfg.get(msgId);
    return { PkgHead: { MsgID: msgId, Version: TdrTest.protoVer, SvrPkgSeq: 0, Reserve: 0 }, PkgData: {} };
  }
  static RegisterMsgHandler(msgId, handler) {
    let handlers = TdrTest.registeredHandlers.get(msgId);
    if (!handlers) {
      handlers = [];
      TdrTest.registeredHandlers.set(msgId, handlers);
    }
    handlers.push(handler);
  }
  static SendMsg(req) {
    const usedSize = libtdrjs.table2buf(TdrTest.tdrPkgMeta, req, TdrTest.tdrPkgPackBuffer);
    PuertsMsgHandler.PushSendMsg(TdrTest.tdrPkgPackBuffer.slice(0, usedSize));
  }
  static HandleMsgRecv(msgId, msg) {
    const handlers = TdrTest.registeredHandlers.get(msgId);
    if (handlers) {
      const fieldName = TdrTest.tdrProtoCfg.get(msgId);
      if (!fieldName) {
        throw new Error(`No field name found for message ID: ${msgId}`);
      }
      for (const handler of handlers) {
        handler(msg.PkgData[fieldName]);
      }
      return true;
    }
    return false;
  }
}
TdrTest.protoMetaLibPath = "InGamePath:JS/Kernel/Tdr/tdrdef_proto.bytes";
TdrTest.registeredHandlers = new Map();
TdrTest.tdrProtoCfg = TdrProtoCfg;
TdrTest.protoVer = 0;
let _default_ = TdrTest;
export { _default_ as default };

