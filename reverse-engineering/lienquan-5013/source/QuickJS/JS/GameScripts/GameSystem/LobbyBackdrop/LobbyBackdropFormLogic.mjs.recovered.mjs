/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import LobbyBackdropFormView from "./LobbyBackdropFormView.mjs";
import { LobbyBackdropFormViewData } from "./LobbyBackdropFormView.mjs";
import { getLobbyBackdropConfig } from "./LobbyBackdropConfig.mjs";
import { appInstance } from "../../../MainApp.mjs";
import { bqlog } from "../../../Plugins/BqLog.mjs";
import CachableBinder from "../../Util/cachableBinder.mjs";
import LobbyBackdropLogic from "./LobbyBackdropLogic.mjs";
import LobbyBackdropVariantResolver from "./LobbyBackdropVariantResolver.mjs";

class LobbyBackdropFormLogic extends CFormLogic {
  constructor() {
    this.config = null;
    this.variantResolver = null;
    this.activeVariant = null;
    this.currentState = "lobby";
    this.committedState = "lobby";
    this.modelTransitionTarget = null;
    this.pendingRankModelEnterMode = "none";
    this.failedContentKeys = new Set();
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return LobbyBackdropLogic.LobbyBackdropFormPath;
  }
  SetView(cmp) {
    return new LobbyBackdropFormView(cmp);
  }
  OnEnter() {
    appInstance.AddUIEventListener(98279, this.OnEnterRank, this);
    appInstance.AddUIEventListener(98280, this.OnLeaveRank, this);
    appInstance.AddUIEventListener(515531051, this.OnLobbyBackdropDlcStateChanged, this);
    N.OLDSYS_CUIEventManager.GetInstance().AddUIEventListener(9059, CachableBinder.bind(this.OnLadderEntryOpened, this));
    N.OLDSYS_CUIEventManager.GetInstance().AddUIEventListener(9034, CachableBinder.bind(this.OnLadderEntryAppear, this));
    N.OLDSYS_CUIEventManager.GetInstance().AddUIEventListener(272, CachableBinder.bind(this.OnLobbyFormVisible, this));
    this.OnBegin();
  }
  OnLeave() {
    appInstance.RemoveUIEventListener(98279, this.OnEnterRank, this);
    appInstance.RemoveUIEventListener(98280, this.OnLeaveRank, this);
    appInstance.RemoveUIEventListener(515531051, this.OnLobbyBackdropDlcStateChanged, this);
    N.OLDSYS_CUIEventManager.GetInstance().RemoveUIEventListener(9059, CachableBinder.bind(this.OnLadderEntryOpened, this));
    N.OLDSYS_CUIEventManager.GetInstance().RemoveUIEventListener(9034, CachableBinder.bind(this.OnLadderEntryAppear, this));
    N.OLDSYS_CUIEventManager.GetInstance().RemoveUIEventListener(272, CachableBinder.bind(this.OnLobbyFormVisible, this));
    this.OnEnd();
  }
  OnEnterRank() {
    this.pendingRankModelEnterMode = (this.ShouldSnapRankModelForNewbie() ? "snapOnOpened" : "animate");
    bqlog.SGameLog.info("[LobbyBackdrop][Logic] rank model enter mode={0}, source=request", this.pendingRankModelEnterMode);
    if (this.pendingRankModelEnterMode === "animate") {
      this.beginStateTransition("rank");
    }
    if (this.IsFormVisible(N.CLadderSystem.FORM_LADDER_ENTRY)) {
      this.CommitRankEntryOpened();
    }
  }
  OnLeaveRank() {
    this.pendingRankModelEnterMode = "none";
    this.beginStateTransition("lobby");
    if (this.IsFormVisible(N.CLobbySystem.LOBBY_FORM_PATH)) {
      if (!this.IsFormAlive(N.CLadderSystem.FORM_LADDER_ENTRY)) {
        this.commitState("lobby");
      }
    }
  }
  OnLadderEntryOpened(_uiEvent) {
    this.CommitRankEntryOpened();
  }
  OnLadderEntryAppear(_uiEvent) {
    this.pendingRankModelEnterMode = "none";
    if (this.activeVariant) {
      if (this.shouldUseTimeline(this.activeVariant)) {
        this.commitStateWithoutTransition("rank");
        return;
      }
    }
    this.beginStateTransition("rank");
    this.commitState("rank");
  }
  OnLobbyFormVisible(_uiEvent) {
    this.pendingRankModelEnterMode = "none";
    this.beginStateTransition("lobby");
    this.commitState("lobby");
  }
  OnLobbyBackdropDlcStateChanged() {
    if (!this.config?.useNewBackdrop || (!this.variantResolver)) {
      return;
    }
    const resolvedVariant = this.ResolveVariantForCurrentState();
    if (!resolvedVariant || (resolvedVariant.variantId === this.activeVariant?.variantId)) {
      return;
    }
    this.activeVariant = resolvedVariant;
    if (this.committedState === this.currentState) {
      this.showActiveVariant();
      return;
    }
    this.m_view.PrepareContent(resolvedVariant, this.currentState);
  }
  OnBegin() {
    const profile = this.m_view.GetBackdropProfile();
    if (!profile) {
      bqlog.SGameLog.error("[LobbyBackdrop][Logic] backdrop profile binding is missing");
      return;
    }
    this.config = getLobbyBackdropConfig(profile);
    const system = N.CLobbyBackdropSystem.GetInstance();
    if (!system) {
      bqlog.SGameLog.error("[LobbyBackdrop][Logic] backdrop system is unavailable");
      return;
    }
    this.variantResolver = new LobbyBackdropVariantResolver(this.config, system);
    this.currentState = this.ResolveInitialState();
    this.committedState = this.currentState;
    this.modelTransitionTarget = null;
    this.pendingRankModelEnterMode = "none";
    this.failedContentKeys.clear();
    this.activeVariant = this.ResolveVariantForCurrentState();
    this.m_view.SetContentLoadFailureHandler(this.OnContentLoadFailed, this);
    if (!this.config.useNewBackdrop) {
      return;
    }
    this.showActiveVariant();
  }
  OnEnd() {
    this.m_view.SetContentLoadFailureHandler(null);
    this.config = null;
    this.variantResolver = null;
    this.activeVariant = null;
    this.modelTransitionTarget = null;
    this.pendingRankModelEnterMode = "none";
    this.failedContentKeys.clear();
  }
  CommitRankEntryOpened() {
    const enterMode = this.pendingRankModelEnterMode;
    this.pendingRankModelEnterMode = "none";
    bqlog.SGameLog.info("[LobbyBackdrop][Logic] commit rank entry mode={0}, source=opened", enterMode);
    if (enterMode !== "animate") {
      if (this.activeVariant) {
        if (this.shouldUseTimeline(this.activeVariant)) {
          this.commitStateWithoutTransition("rank");
          return;
        }
      }
    }
    this.beginStateTransition("rank");
    this.commitState("rank");
  }
  ShouldSnapRankModelForNewbie() {
    return !!this.activeVariant && (this.shouldUseTimeline(this.activeVariant) && (!N.CUICommonSystem.GetCurrentDeviceIsLow() && (N.CLadderSystem.instance.m_bFirstTime)));
  }
  beginStateTransition(state) {
    if (!this.config?.useNewBackdrop || (!this.activeVariant)) {
      return;
    }
    if (this.currentState === state) {
      return;
    }
    const previousVariant = this.activeVariant;
    const previousState = this.currentState;
    this.currentState = state;
    this.activeVariant = this.ResolveVariantForCurrentState();
    if (!this.activeVariant) {
      bqlog.SGameLog.error("[LobbyBackdrop][Logic] no usable variant for state {0}", state);
      this.currentState = previousState;
      this.activeVariant = previousVariant;
      return;
    }
    if (previousVariant?.variantId === this.activeVariant.variantId) {
      if (this.shouldUseTimeline(this.activeVariant)) {
        const played = this.m_view.PlayTimelineTransition(this.activeVariant, state === "rank");
        if (played) {
          this.modelTransitionTarget = state;
          return;
        }
      }
    }
    this.modelTransitionTarget = null;
    this.m_view.PrepareContent(this.activeVariant, state);
  }
  commitState(state) {
    if (!this.config?.useNewBackdrop || (!this.activeVariant)) {
      return;
    }
    if (this.currentState !== state) {
      this.beginStateTransition(state);
    }
    if (this.currentState !== state || (this.committedState === state)) {
      return;
    }
    this.committedState = state;
    if (this.modelTransitionTarget === state) {
      if (this.shouldUseTimeline(this.activeVariant)) {
        this.modelTransitionTarget = null;
        return;
      }
    }
    this.modelTransitionTarget = null;
    this.showActiveVariant();
  }
  commitStateWithoutTransition(state) {
    if (!this.config?.useNewBackdrop || (!this.variantResolver)) {
      return;
    }
    if (this.currentState === state) {
      if (this.committedState === state) {
        return;
      }
    }
    const previousVariant = this.activeVariant;
    const previousState = this.currentState;
    if (this.currentState !== state || (!this.activeVariant)) {
      this.currentState = state;
      this.activeVariant = this.ResolveVariantForCurrentState();
      if (!this.activeVariant) {
        bqlog.SGameLog.error("[LobbyBackdrop][Logic] no usable variant for immediate state {0}", state);
        this.currentState = previousState;
        this.activeVariant = previousVariant;
        return;
      }
    }
    this.committedState = state;
    this.modelTransitionTarget = null;
    this.showActiveVariant();
  }
  showActiveVariant() {
    if (!this.activeVariant || (!this.variantResolver)) {
      return;
    }
    const path = this.variantResolver.GetContentPath(this.activeVariant, this.currentState);
    if (!path) {
      this.failedContentKeys.add(this.GetContentFailureKey(this.activeVariant, this.currentState));
      this.fallbackFrom(this.activeVariant, "content path is empty");
      return;
    }
    if (!this.variantResolver.IsVariantAllowed(this.activeVariant)) {
      this.fallbackFrom(this.activeVariant, "variant is unavailable");
      return;
    }
    const failureKey = this.GetContentFailureKey(this.activeVariant, this.currentState);
    if (this.failedContentKeys.has(failureKey)) {
      this.fallbackFrom(this.activeVariant, "content has already failed");
      return;
    }
    this.m_view.SetData(new LobbyBackdropFormViewData(this.activeVariant, this.currentState));
  }
  OnContentLoadFailed(variant, state, reason) {
    if (variant.variantId !== this.activeVariant?.variantId || (state !== this.currentState)) {
      return;
    }
    const failureKey = this.GetContentFailureKey(variant, state);
    if (this.failedContentKeys.has(failureKey)) {
      return;
    }
    this.failedContentKeys.add(failureKey);
    this.fallbackFrom(variant, reason);
  }
  fallbackFrom(variant, reason) {
    const fallback = this.FindUsableFallbackVariant(variant);
    if (!fallback) {
      bqlog.SGameLog.error("[LobbyBackdrop][Logic] no usable fallback for {0}: {1}", variant.variantId, reason);
      return;
    }
    bqlog.SGameLog.warning("[LobbyBackdrop][Logic] fallback {0} -> {1}: {2}", variant.variantId, fallback.variantId, reason);
    this.activeVariant = fallback;
    if (this.committedState === this.currentState) {
      this.showActiveVariant();
      return;
    }
    this.m_view.PrepareContent(fallback, this.currentState);
  }
  shouldUseTimeline(variant) {
    return variant.contentType === N.LobbyBackdropContentType.Model && (!!this.config?.enableTransition && (variant.supportsTransition && (!!variant.transitionId)));
  }
  FindUsableFallbackVariant(variant) {
    if (!this.variantResolver) {
      return null;
    }
    const visitedVariantIds = new Set([variant.variantId]);
    for (let candidate = this.variantResolver.GetFallbackVariant(variant); candidate; candidate = this.variantResolver.GetFallbackVariant(candidate)) {
      if (!(!visitedVariantIds.has(candidate.variantId))) {
        break;
      }
      visitedVariantIds.add(candidate.variantId);
      const path = this.variantResolver.GetContentPath(candidate, this.currentState);
      const failureKey = this.GetContentFailureKey(candidate, this.currentState);
      if (!!path) {
        if (this.variantResolver.IsVariantAllowed(candidate)) {
          if (!this.failedContentKeys.has(failureKey)) {
            return candidate;
          }
        }
      }
    }
    return null;
  }
  ResolveVariantForCurrentState() {
    if (!this.variantResolver) {
      return null;
    }
    const preferred = this.variantResolver.ResolvePreferredVariant();
    if (!preferred) {
      return null;
    }
    if (this.IsVariantUsableForCurrentState(preferred)) {
      return preferred;
    }
    return this.FindUsableFallbackVariant(preferred);
  }
  IsVariantUsableForCurrentState(variant) {
    if (!this.variantResolver) {
      return false;
    }
    const path = this.variantResolver.GetContentPath(variant, this.currentState);
    return !!path && (this.variantResolver.IsVariantAllowed(variant) && (!this.failedContentKeys.has(this.GetContentFailureKey(variant, this.currentState))));
  }
  GetContentFailureKey(variant, state) {
    const path = this.variantResolver?.GetContentPath(variant, state) ?? ("");
    return "".concat(variant.variantId, "|", state, "|", path);
  }
  ResolveInitialState() {
    if (this.IsFormVisible(N.CLadderSystem.FORM_LADDER_ENTRY)) {
      return "rank";
    }
    if (this.IsFormVisible(N.CLobbySystem.LOBBY_FORM_PATH)) {
      return "lobby";
    }
    if (this.IsFormAlive(N.CLadderSystem.FORM_LADDER_ENTRY)) {
      return "rank";
    }
    return "lobby";
  }
  IsFormVisible(formPath) {
    const form = N.OLDSYS_CUIManager.GetInstance().GetForm(formPath);
    return !!form && (!form.IsHided() && (!form.IsNeedClose() && (!form.IsClosed())));
  }
  IsFormAlive(formPath) {
    const form = N.OLDSYS_CUIManager.GetInstance().GetForm(formPath);
    return !!form && (!form.IsNeedClose() && (!form.IsClosed()));
  }
}
export { LobbyBackdropFormLogic as default };

