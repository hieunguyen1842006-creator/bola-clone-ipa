/* ===== Module: <prebuilt-mod> ===== */

function getBackdropSystem() {
  const system = N.CLobbyBackdropSystem.GetInstance();
  if (!system) {
    throw new Error("[LobbyBackdrop] CLobbyBackdropSystem is not available");
  }
  return system;
}
function copyVariant(variant) {
  if (!variant) {
    throw new Error("[LobbyBackdrop] Profile contains an empty variant");
  }
  return { variantId: variant.variantId ?? (""), contentType: variant.contentType, lobbyPath: variant.lobbyPath ?? (""), rankPath: variant.rankPath ?? (""), supportsTransition: variant.supportsTransition, transitionId: variant.transitionId ?? (""), timelineChannelId: variant.timelineChannelId ?? (""), lobbySegmentId: variant.lobbySegmentId ?? (""), rankSegmentId: variant.rankSegmentId ?? (""), fallbackVariantId: variant.fallbackVariantId ?? ("") };
}
export function getLobbyBackdropConfig(profile) {
  if (!profile) {
    throw new Error("[LobbyBackdrop] CLobbyBackdropProfile binding is missing");
  }
  const system = getBackdropSystem();
  return { formPath: profile.formPath ?? (""), profileId: profile.profileId ?? (""), enableTransition: profile.enableTransition && (system.GetEnableTransition()), useNewBackdrop: system.GetUseNewBackdrop(), show1: copyVariant(profile.show1), show2: copyVariant(profile.show2), show3: copyVariant(profile.show3) };
}

