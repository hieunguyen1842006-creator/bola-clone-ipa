/* ===== Module: <prebuilt-mod> ===== */

class LobbyBackdropVariantResolver {
  constructor(config, system) {
    this.config = config;
    this.system = system;
  }
  ResolvePreferredVariant() {
    const preferredType = this.ToContentType(this.system.GetPreferredBranch());
    const preferred = this.FindVariantByType(preferredType);
    if (preferred) {
      if (this.IsVariantAllowed(preferred)) {
        return preferred;
      }
    }
    return this.FindFirstAllowedVariant();
  }
  IsVariantAllowed(variant) {
    return this.system.IsContentTypeAllowed(variant.contentType);
  }
  GetContentPath(variant, state) {
    if (state === "rank") {
      if (variant.rankPath) {
        return variant.rankPath;
      }
    }
    return variant.lobbyPath;
  }
  GetFallbackVariant(variant) {
    if (!variant.fallbackVariantId) {
      return null;
    }
    return this.GetVariants().find(function (candidate) {
      return candidate.variantId === variant.fallbackVariantId;
    }) ?? (null);
  }
  GetVariants() {
    return [this.config.show1, this.config.show2, this.config.show3];
  }
  FindVariantByType(contentType) {
    return this.GetVariants().find(function (variant) {
      return variant.contentType === contentType;
    }) ?? (null);
  }
  FindFirstAllowedVariant() {
    return this.GetVariants().find(function (variant) {
      return this.IsVariantAllowed(variant);
    }) ?? (null);
  }
  ToContentType(branch) {
    if (branch === N.LobbyBackdropBranch.Video) {
      return N.LobbyBackdropContentType.Video;
    }
    if (branch === N.LobbyBackdropBranch.Image) {
      return N.LobbyBackdropContentType.Image;
    }
    return N.LobbyBackdropContentType.Model;
  }
}
export { LobbyBackdropVariantResolver as default };

