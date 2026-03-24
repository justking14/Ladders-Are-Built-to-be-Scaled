let primeBodyPart = new Vector(0, 0)

class SummitManager2 {
     constructor() {
          // Initialize properties
          this.state = 'idle';
          this.states = {};
          this.levelResetting = false;
          this.visualAidEnabled = true;
          this.figures = {};
          this.currentLevel = 1;

          // Initialize event listeners
          document.addEventListener('mousemove', (e) => {
               mousePos.x = e.clientX;
               mousePos.y = e.clientY;

               this.followNode.pos.x = mousePos.x;
               this.followNode.pos.y = mousePos.y;
          });
          document.addEventListener('mousedown', () => { this.checkForGripInput(); });

          this.instructionTextEnabled = true

          // Initialize follow node
          this.followNode = new Node("follower", 0, 0, 25, false, "rgb(0, 128, 0)")
          this.followNode.activated = true;

          // Initialize texts
          this.levelText = new AlphanumericEntity(25, 25, 'white', 6, false);
          this.text = [
               new AlphanumericEntity(5,  25, 'white', 6, false),
               new AlphanumericEntity(5, 125, 'white', 6, false),
               new AlphanumericEntity(5, 225, 'white', 6, false),
               new AlphanumericEntity(5, 325, 'white', 6, false),
               new AlphanumericEntity(5, 425, 'white', 6, false),
          ];

          // Initialize color and load level
          this.color = 'RGB(125, 188, 255)'; // Fixed missing parenthesis
          [this.color, this.figures] = loadLevel2(this.currentLevel);

          // Add initial events
          ee.addEvent(20, { actor: this, type: 'step' });
          ee.addEvent(20000, { actor: this, type: 'disableVisualAid' });
     }

     checkForGrip() {
          //get current limb from climber 
          const humanFront = this.figures['humanFront1'];
          const humanFront2 = this.figures['humanFront2'];

          if (!humanFront || !humanFront.entity) return false;
          const currentLimb = humanFront.entity.movingLimb;
          const currentLimb2 = humanFront2.entity.movingLimb;

          if (this.currentLevel >= 6) {
               console.log(currentLimb, currentLimb2)
               currentLimb.locked = true
               currentLimb2.locked = true

               for (let ladder in this.text) {
                    for (let letter in this.text[ladder].letterArray) {
                         let newWord = this.text[ladder].letterArray[letter]
                          for (let i = 0; i < newWord.nodes.length; i++){
                              for (let j = 0; j < newWord.nodes[i].edges.length; j++) {

                                   let edge = newWord.nodes[i].edges[j]
                                   if (lineCircleOverlap(edge.head.pos, edge.tail.pos, currentLimb.pos, currentLimb.radius)) {
                                        newWord.nodes[i].shouldFall = true  
                                   }
                                   if (lineCircleOverlap(edge.head.pos, edge.tail.pos, currentLimb2.pos, currentLimb2.radius)) {
                                        newWord.nodes[i].shouldFall = true  
                                   }
                              }
                         }
                    }
               }
          }
          

          const gripFound = Object.values(this.figures).some((figure) => {
               if (figure.isLadder) {
                    let returnedVar = this.checkSingleLadder(figure.entity, currentLimb, figure.isBird);
                    if (returnedVar === "Ladder") {
                         return true 
                    } else if (returnedVar === "Bird") {
                         return true;
                    }
               }

               return false;
          });

          if (!gripFound) {
               currentLimb.color = 'rgb(255, 0, 0)';
               currentLimb.priorityColor = 'rgb(255, 0, 0)';
          }
                    
          const gripFound2 = Object.values(this.figures).some((figure) => {
               if (figure.isLadder) {
                    let returnedVar = this.checkSingleLadder(figure.entity, currentLimb2, figure.isBird);
                    if (returnedVar === "Ladder") {
                         return true 
                    } else if (returnedVar === "Bird") {
                         return true;
                    }
               }
               return false;
          });

          if (!gripFound2) {
               currentLimb2.color = 'rgb(255, 0, 0)';
               currentLimb2.priorityColor = 'rgb(255, 0, 0)';
          }

          return gripFound && gripFound2;
     }

     checkForGripInput() {
          //if grip found, move to next body part

          //get current limb from climber 
          const humanFront = this.figures['humanFront1'];
          const humanFront2 = this.figures['humanFront2'];

          if (!humanFront || !humanFront.entity) return false;
          const currentLimb = humanFront.entity.movingLimb;
          const currentLimb2 = humanFront2.entity.movingLimb;

          const gripFound = Object.values(this.figures).some((figure) => {
               if (figure.isLadder) {
                    let returnedVar = this.checkSingleLadder(figure.entity, currentLimb, figure.isBird);
                    if (returnedVar === "Air") {
                         return false
                    } else if (returnedVar === "Ladder") {
                         humanFront.attachedToBird = false;
                         humanFront.attachedBird = undefined
                         return true 
                    } else if (returnedVar === "Bird") {
                         humanFront.attachedToBird = true;
                         humanFront.attachedBird = figure
                         humanFront.entity.attachedBird = figure
                         humanFront.attachedAtLap = figure.entity.lapCount

                         humanFront2.attachedToBird = true;
                         humanFront2.attachedBird = figure
                         humanFront2.entity.attachedBird = figure
                         humanFront2.attachedAtLap = figure.entity.lapCount

                         return true;
                    }
               }
               return false;
          });

          if (!gripFound) {
               currentLimb.color = 'rgb(255, 0, 0)';
               currentLimb.priorityColor = 'rgb(255, 0, 0)';
               playSound('sounds/hitC.wav');
          } else {
               playSound('sounds/step1.wav');

               bodyPartSelected1 += 1;
               if (bodyPartSelected1 > 4) {
                    bodyPartSelected1 = 0;
               }

               this.figures['humanFront1'].entity.resetLimbColor();
          }

                    
          const gripFound2 = Object.values(this.figures).some((figure) => {
               if (figure.isLadder) {
                    let returnedVar = this.checkSingleLadder(figure.entity, currentLimb2, figure.isBird);
                    if (returnedVar === "Air") {
                         return false
                    } else if (returnedVar === "Ladder") {
                         humanFront2.attachedToBird = false;
                         humanFront2.attachedBird = undefined
                         return true 
                    } else if (returnedVar === "Bird") {
                         humanFront.attachedToBird = true;
                         humanFront.attachedBird = figure
                         humanFront.entity.attachedBird = figure
                         humanFront.attachedAtLap = figure.entity.lapCount

                         humanFront2.attachedToBird = true;
                         humanFront2.attachedBird = figure
                         humanFront2.entity.attachedBird = figure
                         humanFront2.attachedAtLap = figure.entity.lapCount

                         return true;
                    }
               }
               return false;
          });

          if (!gripFound2) {
               currentLimb2.color = 'rgb(255, 0, 0)';
               currentLimb2.priorityColor = 'rgb(255, 0, 0)';
               playSound('sounds/hitC.wav');
          } else {
               playSound('sounds/step1.wav');
               
               bodyPartSelected2 += 1;
               if (bodyPartSelected2 > 4) {
                    bodyPartSelected2 = 0;
               }

               this.figures['humanFront2'].entity.resetLimbColor();
          }
     }


     checkSingleLadder(ladder, currentLimb, isBird) {
          //see if overlapping ladder rung and not ladder side
          for (const node of ladder.nodes) {
               for (const edge of node.edges) {
                    if ((edge.index === 14 || isBird) &&
                    lineCircleOverlap(edge.head.pos, edge.tail.pos, currentLimb.pos, currentLimb.radius * 1.5)) {
                         currentLimb.color = 'rgb(0, 128, 0)';
                         currentLimb.priorityColor = 'rgb(0, 128, 0)';
                         if (isBird) {
                              return "Bird"
                         } else {
                              return "Ladder"
                         }
                    }
               }
          }
          return "Air";
     }

     checkIfGoalHit() {
          if (this.levelResetting) return;
          const person = this.figures['humanFront1'].entity;
          const goal = this.figures['star1'].entity.getNode('center');
          //check for overlap between person's nodes and stars edges

          let check1 = false;
          for (const node of person.nodes) {
               for (const edge of node.edges) {
                    if (lineCircleOverlap(edge.head.pos, edge.tail.pos, goal.pos, goal.radius * 1.5)) {
                         check1 = true 
                         console.log("Star 1 hit")
                    }
               }
          }

          const person2 = this.figures['humanFront2'].entity;
          const goal2 = this.figures['star2'].entity.getNode('center');
          //check for overlap between person's nodes and stars edges

          let check2 = false;
          for (const node of person2.nodes) {
               for (const edge of node.edges) {
                    if (lineCircleOverlap(edge.head.pos, edge.tail.pos, goal2.pos, goal2.radius * 1.5)) {
                         check2 = true 
                         console.log("Star 2 hit")

                    }
               }
          }

          if (check1 && check2) {
               if (this.currentLevel >= 5) {
                    playSound('sounds/victorySound.wav');
               } else {
                    playSound('sounds/coin.wav');
               }
               this.levelResetting = true;
               ee.addEvent(1000, { actor: this, type: 'reset' });
          }
     }


     update(engine) {
          this.checkForGrip();
          this.checkIfGoalHit();

          this.figures.humanFront1.entity.ranking = 1;
          this.figures.humanFront2.entity.ranking = 2;

          if (engine) {
               if (engine.input.isDownClick('Space')) {
                    this.checkForGripInput();
               //cheat codes
               } else if (engine.input.isDownClick('R') || engine.input.isDownClick('r')) {
                    [this.color, this.figures] = loadLevel2(this.currentLevel);
               } else if (engine.input.isDownClick('Y') || engine.input.isDownClick('y')) {
                    location.reload()
               } else if (engine.input.isDownClick('N') || engine.input.isDownClick('n')) {
                    this.currentLevel += 1;
                    if (this.currentLevel > 6) { this.currentLevel = 1; };
                    [this.color, this.figures] = loadLevel2(this.currentLevel);
                    console.log(this.color, this.figures)
               } else if (engine.input.isDownClick("F") || engine.input.isDownClick("f")) {
                    canvas.requestFullscreen().catch(err => { console.error('Fullscreen request failed:', err); });
               }
          }

          
          let dist1 = this.followNode.pos.distance(this.figures.humanFront1.entity.nodes[0].pos)
          let dist2 = this.followNode.pos.distance(this.figures.humanFront2.entity.nodes[0].pos)
          if (dist1 < dist2) {
               this.figures.humanFront1.entity.isPrime = true
               this.figures.humanFront2.entity.isPrime = false
          } else {
               this.figures.humanFront1.entity.isPrime = false
               this.figures.humanFront2.entity.isPrime = true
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



          const humanFront1 = this.figures['humanFront1'];
          const humanFront2 = this.figures['humanFront2'];
          console.log(humanFront1, humanFront2)
          if (this.visualAidEnabled) {
               ctx.beginPath();
               ctx.lineWidth = 3;
               ctx.strokeStyle = 'black';
               ctx.moveTo(
                    this.followNode.pos.x - 20,
                    this.followNode.pos.y - 20
               );
               if (this.figures['humanFront1'].entity.isPrime) {
                    ctx.lineTo(
                         humanFront1.entity.movingLimb.pos.x,
                         humanFront1.entity.movingLimb.pos.y
                    );
               } else {
                    ctx.lineTo(
                         humanFront2.entity.movingLimb.pos.x,
                         humanFront2.entity.movingLimb.pos.y
                    );
               }
               ctx.stroke();

               if (humanFront1.attachedToBird === true) {
                    ctx.beginPath();
                    ctx.lineWidth = 3;
                    ctx.strokeStyle = 'rgb(255, 0, 0)';
                    ctx.moveTo(
                         humanFront1.attachedBird.entity.nodes[0].pos.x,
                         humanFront1.attachedBird.entity.nodes[0].pos.y,
                    );
                    ctx.lineTo(
                              humanFront1.entity.movingLimb.pos.x,
                              humanFront1.entity.movingLimb.pos.y
                    );
                    ctx.stroke();
               }
               if (humanFront2.attachedToBird === true) {
                    ctx.beginPath();
                    ctx.lineWidth = 3;
                    ctx.strokeStyle = 'rgb(255, 0, 0)';
                    ctx.moveTo(
                         humanFront2.attachedBird.entity.nodes[0].pos.x,
                         humanFront2.attachedBird.entity.nodes[0].pos.y,
                    );
                    ctx.lineTo(
                              humanFront2.entity.movingLimb.pos.x,
                              humanFront2.entity.movingLimb.pos.y
                    );
                    ctx.stroke();
               }

                
          }

          renderCircle(ctx, this.followNode.pos.x - 20, this.followNode.pos.y - 20, 10, 'rgb(0, 128, 0)');

               ctx.beginPath();
               ctx.lineWidth = 3;
               ctx.strokeStyle = 'rgb(255, 0, 0)';
               ctx.moveTo(
                    this.figures['humanFront1'].entity.movingLimb.pos.x,
                    this.figures['humanFront1'].entity.movingLimb.pos.y
               );
               ctx.lineTo(
                    this.figures['humanFront2'].entity.movingLimb.pos.x,
                    this.figures['humanFront2'].entity.movingLimb.pos.y
               );
          ctx.stroke();
          

                    this.drawFigures(ctx, true, false);

          if (this.instructionTextEnabled === true) {
               this.text[0].render(ctx, "  THE RED STRING BINDS YOU.")
               this.text[1].render(ctx, " USE THE MOUSE TO GUIDE THE")
               this.text[2].render(ctx, " SELECTED LIMB AND THE OTHER")
               this.text[3].render(ctx, "  WILL FOLLOW. CLICK TO LOCK")
               this.text[4].render(ctx, "   IT IN PLACE WHEN GREEN.")

          } else if (this.currentLevel >= 6) {
               this.text[0].render(ctx, ' THROUGH YOUR CONNECTION YOU');
               this.text[1].render(ctx, ' YOU HAVE INVADED THE REALM');
               this.text[2].render(ctx, '  OF THE GODS! THROUGH YOUR');
               this.text[3].render(ctx, '  CONNECTION ALL THINGS CAN');
               this.text[4].render(ctx, '      BE MADE POSSIBLE!');
          } else {
               this.levelText.render(ctx, 'LEVEL: ' + this.currentLevel, false);
          }
     }

     drawFigures(ctx, isGameRunning, isFalling) {
          // Collect figures into an array
          const figuresArray = Object.values(this.figures);

          // Sort the figures based on their z position
          figuresArray.sort((a, b) => a.z - b.z);

          // Draw the figures in order
          for (const figure of figuresArray) {
               figure.entity.update(ctx, true);
          }

          /*
          let textArray = ["","","GIVE UP", "IT IS POINTLESS", "YOU WILL NEVER ESCAPE", "TO TAKE BUT ONE STEP","TO TAKE BUT ONE STEP","TO TAKE BUT ONE STEP",]
          if (this.progressCounter < 5) {
               this.lectureTextTop.render(ctx, textArray[this.progressCounter], false)
          } else if(isFalling === true){
               this.lectureTextTop.size = 6; this.lectureTextBottom.size = 6;
               this.lectureTextTop.render(   ctx, textArray[5], false)
               this.lectureTextBottom.render(ctx, "FURTHER IS ALL I CAN ASK", false)
               this.lectureTextBottom2.render(ctx, "OF TODAY", false)
          }
          */
     }

     trigger(type, classifier) {
          switch (type) {
               case 'step':
                    const humanFront = this.figures['humanFront1'];
                    const humanFront2 = this.figures['humanFront2'];

                    for (const [key, figure] of Object.entries(this.figures)) {
                         if (figure.isBird) {
                              let posChange = figure.entity.flapAndFly()
                              if (humanFront.attachedToBird === true && humanFront.attachedBird === figure) {
                                   humanFront.entity.nodes.forEach((node) => {
                                        node.pos.x += posChange.x
                                        //node.pos.y += posChange.y

                                   })
                              }
                              if (humanFront2.attachedToBird === true && humanFront2.attachedBird === figure) {
                                   humanFront2.entity.nodes.forEach((node) => {
                                        node.pos.x += posChange.x
                                        //node.pos.y += posChange.y
                                   })
                              }
                         }
                    }
                    
                    ee.addEvent(20, { actor: this, type: 'step' });
                    break;

               case 'transition':
                    console.log(`The game has transitioned from state: ${this.state} to state: ${classifier}`);
                    this.state = classifier;
                    if (this.states[this.state]) {
                         this.states[this.state].start();
                    }
                    break;

               case 'bang':
                    playSound('sounds/explosion.wav');
                    break;

               case 'reset':
                    this.levelResetting = false;
                    this.currentLevel += 1;
                    [this.color, this.figures] = loadLevel2(this.currentLevel);
                    break;

               case 'disableVisualAid':
                    //this.visualAidEnabled = false;
                    this.instructionTextEnabled = false
                    break;
          }
     }
}
