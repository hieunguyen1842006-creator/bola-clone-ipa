/* ===== Module: <prebuilt-mod> ===== */

class BaseState {
  constructor(name) {
    this.name = name;
  }
  OnStateEnter() {
  }
  OnStateLeave() {
  }
  OnStateOverride() {
  }
  OnStateResume() {
  }
  GetName() {
    return this.name;
  }
}
export { BaseState };

