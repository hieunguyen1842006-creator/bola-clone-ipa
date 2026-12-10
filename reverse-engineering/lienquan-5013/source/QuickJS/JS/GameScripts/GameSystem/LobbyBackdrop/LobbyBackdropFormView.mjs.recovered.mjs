/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";

class LobbyBackdropFormViewData {
  constructor(variant, currentState) {
    this.variant = variant;
    this.currentState = currentState;
  }
}
class LobbyBackdropFormView extends CBusinessViewController {
  constructor() {
    this.backdropProfile = N.UI_BINDING;
    this.modelContentNested = N.UI_BINDING;
    this.primaryMediaContentNested = N.UI_BINDING;
    this.secondaryMediaContentNested = N.UI_BINDING;
    this.timelineChannel = N.UI_BINDING;
    this.primaryMediaEntry = null;
    this.secondaryMediaEntry = null;
    this.activeMediaEntry = null;
    this.modelVariant = null;
    this.modelPath = "";
    this.modelReady = false;
    this.modelLoadGeneration = 0;
    this.modelLoadListener = null;
    this.modelRoot = null;
    this.modelDirector = null;
    this.modelCameraStates = [];
    this.desiredVariant = null;
    this.desiredState = "lobby";
    this.desiredKey = "";
    this.activeVariant = null;
    this.activeState = "lobby";
    this.activeBranch = "none";
    this.isFormVisible = true;
    this.failureHandler = null;
    this.failureHandlerTarget = null;
    this.nextLoadGeneration = 0;
  }
  DoBusinessOpen() {
    this.isFormVisible = true;
  }
  DoBusinessHide() {
    this.isFormVisible = false;
    if (this.activeMediaEntry?.video) {
      this.activeMediaEntry.video.m_autoPlay = false;
      this.activeMediaEntry.video.Pause();
    }
    if (this.activeBranch === "model") {
      this.timelineChannel?.StopLoop();
      this.modelDirector?.Pause();
      this.SetModelCamerasVisible(false, true);
      this.SetModelLayerVisible(false);
    }
  }
  DoBusinessAppear() {
    this.isFormVisible = true;
    if (this.activeBranch === "video") {
      if (this.activeMediaEntry?.video) {
        this.activeMediaEntry.video.m_autoPlay = true;
        this.activeMediaEntry.video.Play();
        return;
      }
    }
    if (this.activeBranch === "model") {
      this.SetModelLayerVisible(true);
      this.SetModelCamerasVisible(true, false);
      this.LoopModelSegment();
    }
  }
  RefreshUI() {
    const variant = this.m_data?.variant;
    if (!variant) {
      this.CloseAllContent();
      this.ResetDesiredContent();
      return;
    }
    this.RenderVariant(variant, this.m_data.currentState);
  }
  DoBusinessClose() {
    this.isFormVisible = false;
    this.SetContentLoadFailureHandler(null);
    this.CloseAllContent();
    this.ResetDesiredContent();
  }
  GetBackdropProfile() {
    return this.backdropProfile ?? (null);
  }
  SetContentLoadFailureHandler(handler, target) {
    this.failureHandler = handler;
    this.failureHandlerTarget = target ?? (null);
  }
  RenderVariant(variant, state) {
    const path = this.GetContentPath(variant, state);
    if (!path) {
      this.ReportLoadFailure(variant, state, "content path is empty");
      return;
    }
    this.desiredVariant = variant;
    this.desiredState = state;
    this.desiredKey = this.BuildContentKey(variant, state, path);
    if (variant.contentType === N.LobbyBackdropContentType.Model) {
      this.EnsureModelContent(variant, state, path);
      return;
    }
    this.EnsureMediaContent(variant, state, true);
  }
  PlayTimelineTransition(variant, forward) {
    if (this.activeBranch !== "model" || (!this.modelReady || (this.modelVariant?.variantId !== variant.variantId || (!variant.transitionId || (!N.CUITransitionSequencerBase.IsRegistered(variant.transitionId)))))) {
      return false;
    }
    this.desiredVariant = variant;
    this.desiredState = (forward ? "rank" : "lobby");
    this.desiredKey = this.BuildContentKey(variant, this.desiredState, this.modelPath);
    this.activeState = this.desiredState;
    if (forward) {
      return N.CUITransitionSequencerBase.RequestTransition(variant.transitionId);
    }
    return N.CUITransitionSequencerBase.RequestReverseTransition(variant.transitionId);
  }
  PrepareContent(variant, state) {
    if (variant.contentType === N.LobbyBackdropContentType.Model) {
      return;
    }
    this.EnsureMediaContent(variant, state, false);
  }
  EnsureModelContent(variant, state, path) {
    if (!this.modelContentNested) {
      this.ReportLoadFailure(variant, state, "model content nested binding is missing");
      return;
    }
    const key = this.BuildContentKey(variant, state, path);
    if (this.modelPath === path) {
      if (this.modelVariant?.variantId === variant.variantId) {
        this.modelVariant = variant;
        if (this.modelReady) {
          if (key === this.desiredKey) {
            this.ActivateModelContent();
          }
        }
        return;
      }
    }
    this.ReleaseModelContent();
    this.modelVariant = variant;
    this.modelPath = path;
    this.nextLoadGeneration = this.nextLoadGeneration + 1;
    const loadGeneration = this.nextLoadGeneration;
    this.modelLoadGeneration = loadGeneration;
    this.modelLoadListener = function (success, loadedWidget) {
      this.OnModelContentLoaded(loadGeneration, success, loadedWidget);
    };
    N.CUICommonSystem.SetObjActive(this.modelContentNested.gameObject, true);
    this.modelContentNested.PrefabPath = path;
    N.CUINestedWidgetUtils.RemoveAllListener(this.modelContentNested);
    N.CUINestedWidgetUtils.AddListener(this.modelContentNested, this.modelLoadListener);
    if (this.modelContentNested.CurLoadStatus === N.CUINestedWidget.LoadStatus.None) {
      this.modelContentNested.LoadWidget();
      return;
    }
    if (this.modelContentNested.CurLoadStatus === N.CUINestedWidget.LoadStatus.LoadSuccess) {
      this.OnModelContentLoaded(loadGeneration, true, this.modelContentNested);
      return;
    }
    if (this.modelContentNested.CurLoadStatus === N.CUINestedWidget.LoadStatus.LoadFail) {
      this.OnModelContentLoaded(loadGeneration, false, this.modelContentNested);
    }
  }
  OnModelContentLoaded(loadGeneration, success, widget) {
    if (widget !== this.modelContentNested || (loadGeneration !== this.modelLoadGeneration || (!this.modelVariant))) {
      return;
    }
    N.CUINestedWidgetUtils.RemoveAllListener(widget);
    const variant = this.modelVariant;
    const state = this.desiredState;
    if (!success || (!widget.WidgetTrans)) {
      this.ReleaseModelContent();
      this.ReportLoadFailure(variant, state, "model prefab load failed");
      return;
    }
    const setupFailure = this.SetupModelContent(widget.WidgetTrans);
    if (setupFailure) {
      this.ReleaseModelContent();
      this.ReportLoadFailure(variant, state, setupFailure);
      return;
    }
    this.modelReady = true;
    const modelKey = this.BuildContentKey(variant, this.desiredState, this.modelPath);
    if (modelKey === this.desiredKey) {
      this.ActivateModelContent();
      return;
    }
    this.ReleaseModelContent();
  }
  SetupModelContent(widgetRoot) {
    const director = widgetRoot.GetComponentInChildren(puerts.$typeof(CSharp.UnityEngine.Playables.PlayableDirector), true);
    if (!director) {
      return "model playable director is missing";
    }
    if (!director.playableAsset) {
      return "model playable asset is missing";
    }
    if (!this.timelineChannel) {
      return "timeline channel binding is missing";
    }
    this.modelRoot = widgetRoot.gameObject;
    N.CLobbyBackdropSystem.GetInstance().ApplyModelRenderOptimization(this.modelRoot);
    this.CacheModelCameras(widgetRoot);
    this.SetModelLayerVisible(false);
    this.SetModelCamerasVisible(false, false);
    this.modelDirector = director;
    this.modelDirector.Stop();
    this.timelineChannel.ReinitWithDirector(director);
    return "";
  }
  ActivateModelContent() {
    if (!this.modelReady || (!this.modelVariant || (!this.desiredVariant || (this.desiredVariant.variantId !== this.modelVariant.variantId)))) {
      return;
    }
    this.activeVariant = this.modelVariant;
    this.activeState = this.desiredState;
    this.activeBranch = "model";
    this.SetModelLayerVisible(this.isFormVisible);
    this.SetModelCamerasVisible(this.isFormVisible, false);
    if (this.isFormVisible) {
      this.LoopModelSegment();
    }
    if (this.activeMediaEntry) {
      this.SetMediaEntryVisible(this.activeMediaEntry, false);
    }
    this.activeMediaEntry = null;
    this.ReleaseAllMediaContent();
  }
  EnsureMediaContent(variant, state, activateWhenReady) {
    if (!this.primaryMediaContentNested || (!this.secondaryMediaContentNested)) {
      if (activateWhenReady) {
        this.ReportLoadFailure(variant, state, "media cache slot binding is missing");
      }
      return;
    }
    const path = this.GetContentPath(variant, state);
    if (!path) {
      if (activateWhenReady) {
        this.ReportLoadFailure(variant, state, "content path is empty");
      }
      return;
    }
    const key = this.BuildContentKey(variant, state, path);
    const existingEntry = this.FindMediaEntryByKey(key);
    if (existingEntry) {
      existingEntry.state = state;
      if (existingEntry.ready) {
        if (activateWhenReady) {
          if (key === this.desiredKey) {
            this.ActivateMediaEntry(existingEntry);
          }
        }
      }
      return;
    }
    const widget = this.FindAvailableMediaWidget();
    if (!widget) {
      if (activateWhenReady) {
        this.ReportLoadFailure(variant, state, "no inactive media cache slot");
      }
      return;
    }
    const staleEntry = this.GetMediaSlotEntry(widget);
    if (staleEntry) {
      this.ReleaseMediaEntry(staleEntry);
    }
    this.nextLoadGeneration = this.nextLoadGeneration + 1;
    const loadGeneration = this.nextLoadGeneration;
    const loadListener = function (success, loadedWidget) {
      this.OnMediaContentLoaded(loadGeneration, success, loadedWidget);
    };
    const entry = { key: key, widget: widget, variant: variant, state: state, branch: this.ToMediaBranch(variant.contentType), ready: false, video: null, loadGeneration: loadGeneration, loadListener: loadListener };
    this.SetMediaSlotEntry(widget, entry);
    N.CUICommonSystem.SetObjActive(widget.gameObject, false);
    widget.PrefabPath = path;
    N.CUINestedWidgetUtils.RemoveAllListener(widget);
    N.CUINestedWidgetUtils.AddListener(widget, entry.loadListener);
    if (widget.CurLoadStatus === N.CUINestedWidget.LoadStatus.None) {
      widget.LoadWidget();
      return;
    }
    if (widget.CurLoadStatus === N.CUINestedWidget.LoadStatus.LoadSuccess) {
      this.OnMediaContentLoaded(loadGeneration, true, widget);
      return;
    }
    if (widget.CurLoadStatus === N.CUINestedWidget.LoadStatus.LoadFail) {
      this.OnMediaContentLoaded(loadGeneration, false, widget);
    }
  }
  OnMediaContentLoaded(loadGeneration, success, widget) {
    const entry = this.GetMediaSlotEntry(widget);
    if (!entry || (entry.loadGeneration !== loadGeneration)) {
      return;
    }
    N.CUINestedWidgetUtils.RemoveAllListener(widget);
    if (!success || (!widget.WidgetTrans)) {
      const {variant, state} = entry;
      this.ReleaseMediaEntry(entry);
      this.ReportLoadFailure(variant, state, "content prefab load failed");
      return;
    }
    const setupFailure = (entry.branch === "video" ? this.SetupVideoContent(entry, widget.WidgetTrans) : this.ValidateImageContent(widget.WidgetTrans));
    if (setupFailure) {
      const {variant, state} = entry;
      this.ReleaseMediaEntry(entry);
      this.ReportLoadFailure(variant, state, setupFailure);
      return;
    }
    this.PreLoadRankImageCdnPic(widget.WidgetTrans, entry);
    entry.ready = true;
    if (entry.key === this.desiredKey) {
      this.ActivateMediaEntry(entry);
      return;
    }
    this.SetMediaEntryVisible(entry, false);
  }
  SetupVideoContent(entry, widgetRoot) {
    const player = widgetRoot.GetComponentInChildren(puerts.$typeof(N.CPandoraVideoPlayerComponent), true);
    if (!player) {
      return "video player component is missing";
    }
    if (!player.IsVideoPathValid()) {
      return "video path is invalid";
    }
    if (!player.m_loading || (player.m_loading.IsNull())) {
      return "video first-frame object is missing";
    }
    const firstFrame = player.m_loading.GetComponent(puerts.$typeof(CSharp.UnityEngine.UI.Image));
    if (!firstFrame || (firstFrame.IsNull() || (!firstFrame.sprite))) {
      return "video first-frame image is invalid";
    }
    entry.video = player;
    player.m_loop = true;
    player.m_autoPlay = false;
    N.CUICommonSystem.SetObjActive(player.gameObject, true);
    return "";
  }
  ValidateImageContent(widgetRoot) {
    const bgImage = widgetRoot.Find("Bg_image");
    if (!bgImage || (bgImage.IsNull())) {
      return "background image node is missing";
    }
    const image = bgImage.GetComponent(puerts.$typeof(CSharp.UnityEngine.UI.Image));
    if (image) {
      if (!image.IsNull()) {
        if (image.sprite) {
          return "";
        }
      }
    }
    return "background image component or sprite is missing";
  }
  PreLoadRankImageCdnPic(widgetRoot, entry) {
    if (!widgetRoot || (!entry)) {
      return;
    }
    if (entry.branch !== "image" || (entry.state !== "rank")) {
      return;
    }
    const bgImageObj = widgetRoot.Find("Bg_image");
    if (!bgImageObj) {
      return;
    }
    const img = bgImageObj.GetComponent(puerts.$typeof(U.UI.Image));
    if (!img) {
      return;
    }
    const cndPath = N.CDNSystem.instance.GetRealCdn("BG_Evita_Rank");
    N.CDNSystem.GetInstance().LoadPicture(img, cndPath, N.EnmCDNType.eCustomCDN, undefined);
  }
  ActivateMediaEntry(entry) {
    if (!entry.ready || (entry.key !== this.desiredKey || (!this.desiredVariant))) {
      return;
    }
    const previousEntry = this.activeMediaEntry;
    this.activeVariant = entry.variant;
    this.activeState = this.desiredState;
    this.activeBranch = entry.branch;
    entry.state = this.desiredState;
    this.SetMediaEntryVisible(entry, true);
    this.activeMediaEntry = entry;
    if (previousEntry) {
      if (previousEntry !== entry) {
        this.SetMediaEntryVisible(previousEntry, false);
      }
    }
    if (this.modelReady) {
      this.HideModelContent();
      this.ReleaseModelContent();
    }
    this.ReleaseObsoleteMediaEntries(entry);
    this.PreloadAlternateMediaState(entry);
  }
  SetMediaEntryVisible(entry, visible) {
    if (entry.branch === "video") {
      if (entry.video) {
        if (!visible) {
          entry.video.m_autoPlay = false;
          entry.video.Pause();
        }
        N.CUICommonSystem.SetObjActive(entry.widget.gameObject, visible);
        if (visible) {
          entry.video.m_autoPlay = this.isFormVisible;
          if (this.isFormVisible) {
            entry.video.Play();
            return;
          }
          entry.video.Pause();
        }
        return;
      }
    }
    N.CUICommonSystem.SetObjActive(entry.widget.gameObject, visible);
  }
  PreloadAlternateMediaState(entry) {
    if (entry !== this.activeMediaEntry) {
      return;
    }
    const alternateState = (this.desiredState === "lobby" ? "rank" : "lobby");
    const currentPath = this.GetContentPath(entry.variant, this.desiredState);
    const alternatePath = this.GetContentPath(entry.variant, alternateState);
    if (!alternatePath || (alternatePath === currentPath)) {
      return;
    }
    this.EnsureMediaContent(entry.variant, alternateState, false);
  }
  ReleaseObsoleteMediaEntries(activeEntry) {
    for (const entry of this.GetAllMediaEntries()) {
      if (entry === activeEntry) {
        continue;
      }
      const keepSameVariantCache = entry.branch === activeEntry.branch && (entry.variant.variantId === activeEntry.variant.variantId);
      if (!(!keepSameVariantCache)) {
        continue;
      }
      this.ReleaseMediaEntry(entry);
    }
  }
  ReleaseMediaEntry(entry) {
    N.CUINestedWidgetUtils.RemoveAllListener(entry.widget);
    if (entry.video) {
      entry.video.m_autoPlay = false;
      entry.video.Stop();
      entry.video = null;
    }
    entry.widget.ClearWidgetObject();
    N.CUICommonSystem.SetObjActive(entry.widget.gameObject, false);
    this.SetMediaSlotEntry(entry.widget, null);
    if (this.activeMediaEntry === entry) {
      this.activeMediaEntry = null;
    }
  }
  ReleaseAllMediaContent() {
    const entries = this.GetAllMediaEntries();
    this.activeMediaEntry = null;
    for (const entry of entries) {
      this.ReleaseMediaEntry(entry);
    }
  }
  HideModelContent() {
    this.timelineChannel?.StopLoop();
    this.modelDirector?.Pause();
    this.SetModelCamerasVisible(false, true);
    this.SetModelLayerVisible(false);
  }
  ReleaseModelContent() {
    if (!this.modelContentNested) {
      return;
    }
    N.CUINestedWidgetUtils.RemoveAllListener(this.modelContentNested);
    this.timelineChannel?.StopLoop();
    this.modelDirector?.Stop();
    this.modelDirector = null;
    this.modelRoot = null;
    this.modelCameraStates.length = 0;
    this.modelReady = false;
    this.modelVariant = null;
    this.modelPath = "";
    this.modelLoadGeneration = 0;
    this.modelLoadListener = null;
    this.modelContentNested.ClearWidgetObject();
    N.CUICommonSystem.SetObjActive(this.modelContentNested.gameObject, false);
  }
  CloseAllContent() {
    this.ReleaseAllMediaContent();
    this.ReleaseModelContent();
    this.activeVariant = null;
    this.activeBranch = "none";
  }
  ResetDesiredContent() {
    this.desiredVariant = null;
    this.desiredState = "lobby";
    this.desiredKey = "";
    this.activeVariant = null;
    this.activeState = "lobby";
    this.activeBranch = "none";
  }
  FindAvailableMediaWidget() {
    const widgets = this.GetMediaSlotWidgets();
    for (const widget of widgets) {
      if (!(!this.GetMediaSlotEntry(widget))) {
        continue;
      }
      return widget;
    }
    for (const widget of widgets) {
      if (!(this.GetMediaSlotEntry(widget) !== this.activeMediaEntry)) {
        continue;
      }
      return widget;
    }
    return null;
  }
  FindMediaEntryByKey(key) {
    return this.GetAllMediaEntries().find(function (entry) {
      return entry.key === key;
    }) ?? (null);
  }
  GetAllMediaEntries() {
    const entries = [];
    if (this.primaryMediaEntry) {
      entries.push(this.primaryMediaEntry);
    }
    if (this.secondaryMediaEntry) {
      if (this.secondaryMediaEntry !== this.primaryMediaEntry) {
        entries.push(this.secondaryMediaEntry);
      }
    }
    return entries;
  }
  GetMediaSlotWidgets() {
    const widgets = [];
    if (this.primaryMediaContentNested) {
      widgets.push(this.primaryMediaContentNested);
    }
    if (this.secondaryMediaContentNested) {
      widgets.push(this.secondaryMediaContentNested);
    }
    return widgets;
  }
  GetMediaSlotEntry(widget) {
    if (widget === this.primaryMediaContentNested) {
      return this.primaryMediaEntry;
    }
    if (widget === this.secondaryMediaContentNested) {
      return this.secondaryMediaEntry;
    }
    return null;
  }
  SetMediaSlotEntry(widget, entry) {
    if (widget === this.primaryMediaContentNested) {
      this.primaryMediaEntry = entry;
      return;
    }
    if (widget === this.secondaryMediaContentNested) {
      this.secondaryMediaEntry = entry;
    }
  }
  LoopModelSegment() {
    const variant = this.activeVariant;
    if (!this.isFormVisible || (!variant || (!this.timelineChannel))) {
      return;
    }
    const segmentId = (this.activeState === "rank" ? variant.rankSegmentId : variant.lobbySegmentId);
    if (segmentId) {
      this.timelineChannel.LoopSegment(segmentId);
    }
  }
  CacheModelCameras(widgetRoot) {
    this.modelCameraStates.length = 0;
    const cameras = widgetRoot.GetComponentsInChildren(puerts.$typeof(CSharp.UnityEngine.Camera), true);
    for (let i = 0; i < cameras.Length; i++) {
      const camera = cameras.get_Item(i);
      if (camera) {
        if (!camera.IsNull()) {
          this.modelCameraStates.push({ camera: camera, enabledWhenVisible: camera.enabled });
        }
      }
    }
  }
  SetModelCamerasVisible(visible, captureVisibleState) {
    for (const state of this.modelCameraStates) {
      const {camera} = state;
      if (!camera || (camera.IsNull())) {
        continue;
      }
      if (!visible) {
        if (captureVisibleState) {
          state.enabledWhenVisible = camera.enabled;
        }
        camera.enabled = false;
      } else {
        camera.enabled = state.enabledWhenVisible;
      }
    }
  }
  SetModelLayerVisible(visible) {
    if (!this.modelRoot || (this.modelRoot.IsNull())) {
      return;
    }
    N.CUIUtility.SetGameObjectLayer(this.modelRoot, (visible ? N.CUIUtility.c_UIBackground : N.CUIUtility.c_hideLayer), true);
  }
  ReportLoadFailure(variant, state, reason) {
    if (this.failureHandler) {
      this.failureHandler.call(this.failureHandlerTarget, variant, state, reason);
    }
  }
  GetContentPath(variant, state) {
    if (state === "rank") {
      if (variant.rankPath) {
        return variant.rankPath;
      }
    }
    return variant.lobbyPath;
  }
  BuildContentKey(variant, state, path) {
    if (variant.contentType === N.LobbyBackdropContentType.Model) {
      return `${variant.variantId}|model|${path}`;
    }
    return `${variant.variantId}|${state}|${path}`;
  }
  ToMediaBranch(contentType) {
    if (contentType === N.LobbyBackdropContentType.Video) {
      return "video";
    }
    return "image";
  }
  getContentNested() {
    return this.primaryMediaContentNested ?? (null);
  }
}
export { LobbyBackdropFormViewData };
export { LobbyBackdropFormView as default };

