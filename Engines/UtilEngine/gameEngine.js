class GameEngine {
     constructor(game, ctx) {
          this.targetFPS = 60;// Target frames per second
          this.frameDuration = 1000 / this.targetFPS;    // Time per frame in milliseconds

          // Timing variables
          this.lastTick = 0;
          this.accumulatedLag = 0;

          this.isGameRunning = false;

          // Input and game objects
          this.input = new InputEngine();
          this.game = game;
          this.ctx = ctx;

          // FPS tracking
          this.fpsElement = document.getElementById('fps-value');
          this.fpsDisplay = document.getElementById('fps-display');
          this.framesThisSecond = 0;
          this.lastFPSUpdate = 0;
          this.fpsUpdateInterval = 1000; // Update FPS every second
          this.hideFPS = false
     }

     init() {
          // Initialize timing variables
          this.lastTick = performance.now();
          this.accumulatedLag = 0;
          this.isGameRunning = true;

          // Hide FPS display if not needed
          if (this.fpsElement && this.fpsDisplay && this.hideFPS === false) {
               this.fpsElement.hidden = true;
               this.fpsDisplay.hidden = true;
          }

          // Start the game loop
          this.runLoop();
     }

     runLoop() {
          const loop = (currentTime) => {
               if (!this.isGameRunning) return;

               // Calculate elapsed time since last frame
               const elapsedTime = currentTime - this.lastTick;
               this.lastTick = currentTime;
               this.accumulatedLag += elapsedTime;

               // Update FPS counter
               this.updateFPS(currentTime);

               // Update the game logic multiple times if lagging
               while (this.accumulatedLag >= this.frameDuration) {
                    this.update();
                    this.accumulatedLag -= this.frameDuration;
               }

               this.draw();
               requestAnimationFrame(loop);
          };

          // Start the loop
          requestAnimationFrame(loop);
     }

     updateFPS(currentTime) {
          // Increment the frame count
          this.framesThisSecond++;

          // Check if a second has passed
          if (currentTime - this.lastFPSUpdate >= this.fpsUpdateInterval) {
               const fps = this.framesThisSecond;
               if (this.fpsElement) { this.fpsElement.textContent = fps; }
               
               this.framesThisSecond = 0;
               this.lastFPSUpdate = currentTime;
          }
     }

     update() {
          this.input.update();
          this.game.update(this);
     }
     draw() {
          this.game.draw(this.ctx);
     }

     // Optionally, methods to start and stop the loop
     start() {
          if (!this.isGameRunning) {
               this.isGameRunning = true;
               this.lastTick = performance.now();
               this.runLoop();
          }
     }
     stop() {
          this.isGameRunning = false;
     }
}
