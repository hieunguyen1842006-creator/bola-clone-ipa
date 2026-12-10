/* ===== Module: <prebuilt-mod> ===== */
import { BaseState } from "./BaseState.mjs";
import { LobbyState } from "./LobbyState.mjs";
import { LoginState } from "./LoginState.mjs";

class GameStateCtrl {
  constructor() {
    this.registedState = new Map();
    this.gameStateArray = [];
  }
  Init() {
    this.RegisterState(new LoginState("LoginState"), "LoginState");
    this.RegisterState(new LobbyState("LobbyState"), "LobbyState");
  }
  Clear() {
    this.registedState.clear();
    if (this.gameStateArray.length > 0) {
      this.gameStateArray.splice(0, this.gameStateArray.length - 1);
    }
  }
  RegisterState(state, name) {
    if (this.registedState.has(name)) {
      return;
    }
    this.registedState.set(name, state);
  }
  ChangeState(stateName) {
    if (stateName === this.GetCurStateName()) {
      return;
    }
    var old;
    if (this.gameStateArray.length > 0) {
      old = this.gameStateArray.pop();
      old.OnStateLeave();
      this.lastStateName = old.GetName();
    }
    let state = this.registedState.get(stateName);
    if (!state) {
      state = new BaseState(stateName);
    }
    this.gameStateArray.push(state);
    state.OnStateEnter();
    return old;
  }
  GetCurStateName() {
    if (this.gameStateArray.length > 0) {
      return this.gameStateArray[this.gameStateArray.length - 1].GetName();
    }
  }
}
export { GameStateCtrl };

