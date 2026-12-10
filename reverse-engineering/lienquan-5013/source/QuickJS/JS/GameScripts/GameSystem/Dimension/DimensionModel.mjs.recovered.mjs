/* ===== Module: <prebuilt-mod> ===== */

class DimensionModel {
  static GetInstance() {
    if (!DimensionModel.Instance) {
      DimensionModel.Instance = new DimensionModel();
    }
    return DimensionModel.Instance;
  }
  static GetLocalRules(key, maxCount) {
    const ruleTexts = [];
    for (let i = 1; i <= maxCount; i++) {
      const ruleKey = `${key}${i}`;
      const ruleText = N.CTextManager.GetInstance().GetText(ruleKey);
      if (ruleText !== ruleKey) {
        ruleTexts.push(ruleText);
      }
    }
    return ruleTexts;
  }
}
export { DimensionModel as default };

