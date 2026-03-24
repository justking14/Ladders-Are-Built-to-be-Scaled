const ee = new EventEngine();
let mousePos = new Vector(0, 0)
let g_sunPos = new Vector(1024, -100);
let bodyPartSelected1 = 0;
let bodyPartSelected2 = 0;

let username = "bob"

class MainMenu {
     constructor() {
          // Initialize properties
          this.figures = {};
          this.currentLevel = 1;

          // Initialize event listeners
          document.addEventListener('mousemove', (e) => {
               mousePos.x = e.clientX;
               mousePos.y = e.clientY;

               this.followNode.pos.x = mousePos.x;
               this.followNode.pos.y = mousePos.y;
          });

          document.addEventListener('mousedown', () => {
               //this.checkForGripInput();
          });

          // Initialize follow node
          this.followNode = new Node("follower", 0, 0, 25, false, "rgb(0, 128, 0)")
          this.followNode.activated = true;

          // Initialize texts
          this.titleText1 = new AlphanumericEntity(15, 75, 'white', 10, false);
          this.titleText2 = new AlphanumericEntity(150, 190, 'white', 10, false);

          this.levelText = new AlphanumericEntity(225, 375, 'white', 6, false);
          this.levelText2 = new AlphanumericEntity(100, 500, 'white', 6, false);
          this.levelText3 = new AlphanumericEntity(100, 625, 'white', 6, false);

          
          // Initialize color and load level
          [this.color, this.figures] = loadLevelMenu(this.currentLevel);

          // Add initial events
          ee.addEvent(20, { actor: this, type: 'step' });
     }

     update(engine) {
          if (engine) {
               if (engine.input.isDownClick('Space')) {

               }
               if (engine.input.isDownClick('1')) {
                    canvas.requestFullscreen().catch(err => { console.error('Fullscreen request failed:', err); });
                    this.engine.game = new SummitManager1()
                    ge.init()
               } else if (engine.input.isDownClick('2')) {
                    canvas.requestFullscreen().catch(err => { console.error('Fullscreen request failed:', err); });
                    this.engine.game = new SummitManager2()
                    ge.init()
               } else if (engine.input.isDownClick('3')) {
                    canvas.requestFullscreen().catch(err => { console.error('Fullscreen request failed:', err); });
                    this.engine.game = new SummitManager3()
                    ge.init()     
               } else if (engine.input.isDownClick("F") || engine.input.isDownClick("f")) {
                    canvas.requestFullscreen().catch(err => { console.error('Fullscreen request failed:', err); });
               }
          }

          // Loop through triggered events
          ee.update().forEach((eventItem) => {
               const actor = eventItem.actor;
               actor.trigger(eventItem.type, eventItem.classifier);
          });
     }

     draw(ctx) {
          ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
          ctx.fillStyle = this.color;
          ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

          this.drawFigures(ctx, true, false);
          this.titleText1.render(ctx, 'LADDERS ARE BUILT', false); 
          this.titleText2.render(ctx, 'TO BE SCALED', false); 

          this.levelText.render(ctx, 'PRESS 1 FOR FUN', false); 
          this.levelText2.render(ctx, 'PRESS 2 FOR FRUSTRATION', false); 
          this.levelText3.render(ctx, 'PRESS 3 FOR MULTIPLAYER', false); 

     }

     drawFigures(ctx) {
          for (const key in this.figures) {
               this.figures[key].entity.update(ctx, true);
          }
     }

     trigger(type, classifier) {
          switch (type) {
               case 'step':
                    ee.addEvent(100, { actor: this, type: 'step' });
                    break;

               case 'transition':
                    console.log(`The game has transitioned from state: ${this.state} to state: ${classifier}`);
                    this.state = classifier;
                    if (this.states[this.state]) { this.states[this.state].start(); }
                    
                    break;
          }
     }
}