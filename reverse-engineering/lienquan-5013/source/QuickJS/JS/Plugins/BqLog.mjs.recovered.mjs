/* ===== Module: <prebuilt-mod> ===== */
import { GetStackTrace } from "../Kernel/jsinterface.mjs";

export var hok_base = CSharp.bqlog;
class WrapLog {
  verbose(fmt, ...args) {
    const wrappedArgs = args.map(function (arg) {
      return CSharp.bq.impl.param_wrapper.op_Implicit(arg.toString());
    });
  }
  debug(fmt, ...args) {
    const wrappedArgs = args.map(function (arg) {
      return CSharp.bq.impl.param_wrapper.op_Implicit(arg.toString());
    });
  }
  info(fmt, ...args) {
    const wrappedArgs = args.map(function (arg) {
      return CSharp.bq.impl.param_wrapper.op_Implicit(arg.toString());
    });
  }
  warning(fmt, ...args) {
    const wrappedArgs = args.map(function (arg) {
      return CSharp.bq.impl.param_wrapper.op_Implicit(arg.toString());
    });
  }
  error(fmt, ...args) {
    const wrappedArgs = args.map(function (arg) {
      return CSharp.bq.impl.param_wrapper.op_Implicit(arg.toString());
    });
    [`[JS] ${fmt}${GetStackTrace()}`, ...wrappedArgs];
  }
  fatal(fmt, ...args) {
    const wrappedArgs = args.map(function (arg) {
      return CSharp.bq.impl.param_wrapper.op_Implicit(arg.toString());
    });
    [`[JS] ${fmt}${GetStackTrace()}`, ...wrappedArgs];
  }
}
class bqlog {
}
bqlog.SGameLog = new WrapLog();
export { bqlog };

