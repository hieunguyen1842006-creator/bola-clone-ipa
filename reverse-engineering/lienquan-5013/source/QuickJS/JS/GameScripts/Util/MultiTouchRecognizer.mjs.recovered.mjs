/* ===== Module: <prebuilt-mod> ===== */

class TouchInfo {
  constructor() {
    this.pos = U.Vector2.zero;
    this.touchId = 0;
    this.valid = false;
  }
}
class MultiTouchRecognizer {
  constructor() {
    this.doubleClickThreshold = 0.5;
    this.isEnablePanWhenPitch = false;
    this.touch1 = new TouchInfo();
    this.touch2 = new TouchInfo();
    this.touchCount = 0;
    this.pinchStartLength = 0;
    this.hasPinchStartLength = false;
    this.pinchCenter = U.Vector2.zero;
    this.panBeginPos = U.Vector2.zero;
    this.hasPanBeginPos = false;
    this.lastClickTime = 0;
  }
  Init(processor) {
    this.processor = processor;
    this.Clear();
  }
  Clear() {
    this.touch1.valid = false;
    this.touch2.valid = false;
    this.touchCount = 0;
    this.hasPinchStartLength = false;
    this.hasPanBeginPos = false;
  }
  OnTouchEnd(touch) {
    this.RemoveTouch(touch);
  }
  OnTouchBegin(touch) {
    this.AddTouch(touch);
    this.BeginTouchForPan();
  }
  OnTouchClick(uiEvent) {
    const oldTime = this.lastClickTime;
    this.lastClickTime = new Date().getTime();
    if ((this.lastClickTime - oldTime) < this.doubleClickThreshold) {
      this.lastClickTime = 0;
      this.processor.OnDoubleClick(uiEvent);
    }
  }
  OnTouchMove(touch) {
    this.RefreshTouch(touch);
    if (!this.IsTouchAvailable(touch)) {
      return;
    }
    if (this.touchCount === 1) {
      this.OnGesturePan(this.GetPanLocation());
      return;
    }
    if (this.touchCount === 2) {
      if (this.isEnablePanWhenPitch) {
        this.OnGesturePan(this.GetPanLocation());
      }
      this.OnGesturePinch();
    }
  }
  AddTouch(touch) {
    if (this.touchCount >= 2) {
      return false;
    }
    this.touchCount = this.touchCount + 1;
    if (this.touch1.valid) {
      this.touch2.pos = touch.position;
      this.touch2.touchId = touch.pointerId;
      this.touch2.valid = true;
    } else {
      this.touch1.pos = touch.position;
      this.touch1.touchId = touch.pointerId;
      this.touch1.valid = true;
    }
    return true;
  }
  RefreshTouch(touch) {
    if (this.touch1.valid) {
      if (this.touch1.touchId === touch.pointerId) {
        this.touch1.pos = touch.position;
        return;
      }
    }
    if (this.touch2.valid) {
      if (this.touch2.touchId === touch.pointerId) {
        this.touch2.pos = touch.position;
      }
    }
  }
  BeginTouchForPan() {
    this.hasPanBeginPos = true;
    if (this.touchCount === 1) {
      if (this.touch1.valid) {
        this.panBeginPos = this.touch1.pos;
        return;
      }
      this.panBeginPos = this.touch2.pos;
      return;
    }
    this.panBeginPos = U.Vector2.Lerp(this.touch1.pos, this.touch2.pos, 0.5);
  }
  ResetTouchForPan() {
    if (this.touchCount === 2) {
      console.error("ResetTouchForPan SHOULD NOT BE CALLED when m_touchCount==2!");
    }
    this.hasPanBeginPos = false;
    if (this.touchCount === 1) {
      this.BeginTouchForPan();
    }
  }
  RemoveTouch(touch) {
    if (this.touchCount === 0) {
      return;
    }
    const oldNum = this.touchCount;
    if (this.touch1.valid) {
      if (this.touch1.touchId === touch.pointerId) {
        this.touch1.valid = false;
        this.touchCount = this.touchCount - 1;
      }
    } else {
      if (this.touch2.valid) {
        if (this.touch2.touchId === touch.pointerId) {
          this.touch2.valid = false;
          this.touchCount = this.touchCount - 1;
        }
      }
    }
    if (oldNum > this.touchCount) {
      this.ResetTouchForPan();
    }
    if (oldNum === 2) {
      if (this.touchCount <= 1) {
        this.hasPinchStartLength = false;
      }
    }
  }
  IsTouchAvailable(touch) {
    return this.touch1.valid && (this.touch1.touchId === touch.pointerId) || (this.touch2.valid && (this.touch2.touchId === touch.pointerId));
  }
  GetPanLocation() {
    if (this.touchCount === 0) {
      console.error("GetPanLocation should not be called when m_touchCount==0");
    }
    if (this.touchCount !== 1) {
      return U.Vector2.Lerp(this.touch1.pos, this.touch2.pos, 0.5);
    }
    if (this.touch1.valid) {
      return this.touch1.pos;
    }
    return this.touch2.pos;
  }
  OnGesturePinch() {
    if (!this.hasPinchStartLength) {
      this.hasPinchStartLength = true;
      this.pinchStartLength = U.Vector2.Distance(this.touch2.pos, this.touch1.pos);
      this.pinchCenter = U.Vector2.Lerp(this.touch1.pos, this.touch2.pos, 0.5);
    }
    const curLength = U.Vector2.Distance(this.touch2.pos, this.touch1.pos);
    const delta = curLength - this.pinchStartLength;
    this.UserPinch(delta, this.pinchCenter, this.pinchStartLength, curLength);
  }
  UserPinch(delta, pinchCenter, startLength, curLength) {
    this.processor.PinchForMultiTouch(delta, pinchCenter, startLength, curLength);
  }
  OnGesturePan(pos) {
    if (!this.hasPanBeginPos) {
      this.hasPanBeginPos = true;
      this.panBeginPos = pos;
      return;
    }
    const offset = U.Vector2.op_Subtraction(pos, this.panBeginPos);
    this.UserPan(offset, this.panBeginPos);
    this.panBeginPos = pos;
  }
  UserPan(offset, startPoint) {
    this.processor.PanForMultiTouch(offset, startPoint);
  }
}
export { MultiTouchRecognizer as default };

