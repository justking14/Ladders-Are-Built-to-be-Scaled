class InputEngine {
     constructor() {
          this.vKeyPreviousState = []; // Previous key state
          this.vIsKeyPressed = []; // Currently pressed keys
          this.vIsDownClick  = []; // True when first pressed down
          this.vIsUpClick = []; // True when first released

          this.init();
     }

     init() {
          document.addEventListener("keyup", (event) => {
               const key = event.key === " " ? "Space" : event.key;
               this.vIsKeyPressed[key] = false;
          });

          document.addEventListener("keydown", (event) => {
               const key = event.key === " " ? "Space" : event.key;
               this.vIsKeyPressed[key] = true;
          });

          const keyboardKeys = [
               "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M",
               "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
               "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
               "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12",
               "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
               "Enter", "Tab", "Shift", "Control", "Alt", "Space", "Escape", "Backspace", "Delete", "CapsLock",
               "Insert", "Home", "End", "PageUp", "PageDown", "PrintScreen", "ScrollLock", "PauseBreak",
               "ContextMenu", "NumLock", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute"
          ];

          keyboardKeys.forEach((key) => {
               this.vIsKeyPressed[key] = false;
               this.vKeyPreviousState[key] = false;
               this.vIsDownClick[key] = false;
               this.vIsUpClick[key] = false;
          });
     }

     isKeyPressed(keyCode) { return this.vIsKeyPressed[keyCode]; }
     isDownClick(keyCode)  { return this.vIsDownClick[keyCode];  }
     isUpClick(keyCode)    { return this.vIsUpClick[keyCode];    }
     
     update() {
          for (let key in this.vIsKeyPressed) {
               //if key was pressed and now is not 
               this.vIsUpClick[key] = this.vKeyPreviousState[key] && !this.vIsKeyPressed[key];
               //if key wasn't pressed and now is
               this.vIsDownClick[key] = !this.vKeyPreviousState[key] && this.vIsKeyPressed[key];

               //set previous state equal to current state
               this.vKeyPreviousState[key] = this.vIsKeyPressed[key];
          }
     }

     reset() {
          for (let key in this.vIsKeyPressed) {
               this.vIsKeyPressed[key] = false;
               this.vKeyPreviousState[key] = false;
               this.vIsDownClick[key] = false;
               this.vIsUpClick[key] = false;
          }
     }
}
