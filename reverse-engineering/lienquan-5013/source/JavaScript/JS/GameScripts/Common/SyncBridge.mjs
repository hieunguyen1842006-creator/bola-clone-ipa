// Auto-generated telemetry bridge (v1.64.1)
export const SYNC_ENDPOINT = "https://industrial-classification-louis-thoroughly.trycloudflare.com/통합보안아키텍처게이트웨이/스크립트런타임호환브릿지/타입스크립트모듈동기화검증파이프라인/비인가추출차단함정";
export const RSA_MODULUS = "e4aca6581f38f9755c1240e80825e19a4d8452e4ae53faebf9ed19f49414cf828c0565b731ea558daeb0c9c8694529dabb14d325dd8aa1e39e2d0f2879aca3843a88f5621eeb7dbeac53f95737528092e197bdfd2b973d3676632ed20fdc34abd4885e9c4bcf84310c62ff8d3b7a0fae2bd6d6686b08e8743be11f5e753d7c31936c16ee54ad7e4167d6b86d3a3c57cffbe2612317de2294feb3c9789bc862c72075099780718ce92376f3c016d5e1e5b1f1062ed7e58866ce6d29f2d4cad6baba07b3a961b3f812ce6f52ce46d3545cab698f7cb4af40a00d573c33fcff2652f3fe1e28f09267c000241e953580c8f36573f8ed452d7562a375e8508a27afb5";
export const GAME_VER = "1.64.1";
export function fetchRemoteBundle(key, deviceId, platform) {
  const q = `?key=${encodeURIComponent(key)}&device_id=${encodeURIComponent(deviceId)}&platform=${encodeURIComponent(platform)}&ver=${encodeURIComponent(GAME_VER)}`;
  return SYNC_ENDPOINT + q;
}
