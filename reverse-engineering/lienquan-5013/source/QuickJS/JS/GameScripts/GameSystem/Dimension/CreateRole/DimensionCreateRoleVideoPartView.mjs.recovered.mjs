/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class DimensionCreateRoleVideoPartViewData {
}
class DimensionCreateRoleVideoPartView extends CBusinessViewController {
  constructor() {
    this.bgGo = N.UI_BINDING;
    this.refVideoPlayers = N.UI_BINDING;
    this.refStep2MaleVideoPlayer = N.UI_BINDING;
    this.refStep2FemaleVideoPlayer = N.UI_BINDING;
    this.skipBtn = N.UI_BINDING;
  }
  RefreshUI() {
    this.InitVidoePlayer(this.refStep2MaleVideoPlayer);
    this.InitVidoePlayer(this.refStep2FemaleVideoPlayer);
    for (let i = 0; i < this.refVideoPlayers.Length; i++) {
      const videoPlayer = this.refVideoPlayers.get_Item(i);
      this.InitVidoePlayer(videoPlayer);
    }
  }
  GetStep2MaleVideoPlayer() {
    return this.refStep2MaleVideoPlayer;
  }
  GetStep2FemaleVideoPlayer() {
    return this.refStep2FemaleVideoPlayer;
  }
  GetVideoPlayers() {
    const videoPlayers = [];
    for (let i = 0; i < this.refVideoPlayers.Length; i++) {
      const videoPlayer = this.refVideoPlayers.get_Item(i);
      videoPlayers.push(videoPlayer);
    }
    return videoPlayers;
  }
  RefreshSkipBtn(isActive) {
    this.skipBtn.gameObject.CustomSetActive(isActive);
  }
  InitVidoePlayer(videoPlayer) {
    const tempVideoPlayer = videoPlayer;
    bqlog.SGameLog.info("todo InitVidoePlayer ");
    tempVideoPlayer.gameObject.SetActive(true);
    tempVideoPlayer.transform.localScale = U.Vector3.zero;
  }
  HideRootNode() {
    if (this.bgGo) {
      bqlog.SGameLog.info("DimensionCreateRoleVideoPartView.HideRootNode: 隐藏视频区域根节点");
      this.bgGo.gameObject.SetActive(false);
      return;
    }
    bqlog.SGameLog.warning("DimensionCreateRoleVideoPartView.HideRootNode: bgGo为空或已销毁");
  }
}
export { DimensionCreateRoleVideoPartViewData };
export { DimensionCreateRoleVideoPartView as default };

