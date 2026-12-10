/* ===== Module: <prebuilt-mod> ===== */
import * as utility from "../Util/utility.mjs";
import { bqlog } from "../../Plugins/BqLog.mjs";

class NetworkModule {
  static createWebRequestPromise(req) {
    return new Promise(function (resolve, reject) {
      req.SendWebRequest();
      let waitTimes = 0;
      const startTime = Date.now();
      const checkInterval = setInterval(function () {
        waitTimes += 1;
        if (waitTimes > 100) {
          clearInterval(checkInterval);
          req.Abort();
          reject(new Error("网络请求超时(10秒)"));
        }
        if (req.isDone) {
          clearInterval(checkInterval);
          if (req.result === CSharp.UnityEngine.Networking.UnityWebRequest.Result.ConnectionError || (req.result === CSharp.UnityEngine.Networking.UnityWebRequest.Result.ProtocolError)) {
            console.error("网络错误:", req.error, "\n响应内容:", req.downloadHandler?.text);
            reject(new Error(req.error));
            return;
          }
          const costTime = (Date.now() - startTime) / 1000;
          bqlog.SGameLog.info(`响应结果[耗时${costTime.toFixed(2)}秒]:`, req.downloadHandler?.text);
          resolve();
        }
      }, 100);
    });
  }
  static get BaseUrl() {
    return "https://act-test.sgameglobal.com/ewccheer/";
  }
  static DoReq(funcName, postMsg, OnError) {
    const url = this.BaseUrl + funcName;
    return new Promise(function (resolve, reject) {
      const callback = function (response) {
        bqlog.SGameLog.info("V4 NetworkModule HttpPostJsonPromise callback:", response);
        resolve(response);
      };
      const callback_err = function (error) {
        console.error("V4 NetworkModule HttpPostJsonPromise callback_err:", error);
        if (OnError) {
          OnError();
        }
        reject(error);
      };
      console.info(`V4 NetworkModule DoReq:",url:${url},postMsg:${postMsg}`);
      NetworkModule.HttpPostJson(url, postMsg, callback, true, callback_err);
    });
  }
  static HttpPostJson(url, postMsg, callback, isShowAlert, callback_err) {
    console.debug("V4 NetworkModule send:", url, postMsg);
    if (utility.IsInBattle()) {
      console.error("V4 NetworkModule isInBattle,Ingame ignore NetworkModule:HttpPostJson");
      callback_err("isInBattle");
      return;
    }
    try {
      if (isShowAlert) {
        utility.ShowNetLoading(1);
      }
      const req = new CSharp.UnityEngine.Networking.UnityWebRequest(url, "POST");
      var bytes;
      try {
        const stringToSend = (typeof postMsg === "string" ? postMsg : JSON.stringify(postMsg));
        console.debug("V4 NetworkModule postMsg:", stringToSend);
        bytes = CSharp.System.Text.Encoding.UTF8.GetBytes(stringToSend);
      } catch (encodeError) {
        console.error("Encoding error:", encodeError);
        throw new Error(`Failed to encode request body: ${encodeError}`);
      }
      req.uploadHandler = new CSharp.UnityEngine.Networking.UploadHandlerRaw(bytes);
      req.downloadHandler = new CSharp.UnityEngine.Networking.DownloadHandlerBuffer();
      const userInfo = CSharp.com.tencent.pandora.Pandora.Instance.GetUserData();
      req.SetRequestHeader("Content-Type", "application/json");
      req.SetRequestHeader("gameId", "29134");
      req.SetRequestHeader("campSource", "HOK");
      req.SetRequestHeader("GameOpenId", `${userInfo.sOpenId}`);
      req.SetRequestHeader("gameToken", `${userInfo.sAccessToken}`);
      req.SetRequestHeader("channel", `${userInfo.sChannelID}`);
      req.SetRequestHeader("platId", `${userInfo.sPlatID}`);
      req.SetRequestHeader("partition", `${userInfo.sPartition}`);
      req.SetRequestHeader("areaId", `${userInfo.sArea}`);
      req.timeout = 5;
      this.createWebRequestPromise(req).then(function () {
        if (isShowAlert) {
          utility.ShowNetLoading(0);
        }
        try {
          const parsedResponse = JSON.parse(req.downloadHandler?.text);
          if (callback) {
            callback(parsedResponse);
          }
        } catch (e) {
          console.error("JSON parse error:", (e instanceof Error ? e.stack : e));
          if (callback_err) {
            callback_err(e);
          }
        }
        req.Dispose();
      }).catch(function (error) {
        console.error("V4 NetworkModule send error:", error);
        req.Dispose();
        if (callback_err) {
          callback_err(error);
        }
      });
      return;
    } catch (error) {
      console.error("HttpPostJson Network error:", JSON.stringify(error, Object.getOwnPropertyNames(error)));
      console.error("HttpPostJson Network error detail:", (error instanceof Error ? error.stack : error));
      if (callback_err) {
        callback_err(error);
      }
      return;
    }
  }
}
export { NetworkModule };

