// Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyBsCc6S_RNnUAK_NDmnwv0DhOGTA7ZfHng",
    authDomain: "dissertation-test-1dot1.firebaseapp.com",
    projectId: "dissertation-test-1dot1",
    storageBucket: "dissertation-test-1dot1.appspot.com",
    messagingSenderId: "748027080209",
    appId: "1:748027080209:web:a6517114ccb45b2e090bb0",
    measurementId: "G-J7KCHMRMD5"
};

firebase.initializeApp(firebaseConfig);// Initialize Firebase app
const db = firebase.database();

class SummitManager3 {
     constructor() {
          // ───── instance state ─────
          this.gameId          = 1
          this.playerId        = "player_" + Math.floor(Math.random()*1e6);
          this.currentLevel    = 1;
          this.isLevelResetting= false;
          this.hasWon          = false;
          this.score           = 0;
          this.remoteScores    = {};
          this.remotePositions = {};
          this.gameStarted     = false;
          this.isPlayer1 = false;

          // ───── Firebase refs ─────
          this.gameRef           = db.ref(`games/${this.gameId}`);
          this.playersRef        = this.gameRef.child("players");
          this.playerRef         = this.playersRef.child(this.playerId);
          this.currentStateRef   = this.gameRef.child("state");
          this.scoresRef         = this.gameRef.child("scores");

          //cleanup
          this.playerRef.set({ joinedAt: firebase.database.ServerValue.TIMESTAMP }).catch(err => {
               console.error("🔥 failed to set playerRef:", err.code, err.message);
          });;
          this.playerRef.onDisconnect().remove();
          this.gameRef.onDisconnect().remove();

          this.scoresRef.child(this.playerId).onDisconnect().remove();

          this.playersRef.on("child_added", snap => {
               // whenever someone new arrives, re‑check the count and if count reached, change state
               this.playersRef.once("value").then(listSnap => {
                    if (listSnap.numChildren() === 2) {
                         this.currentStateRef.transaction(curr => curr || "started");
                    }
               });

               ///set the node positions when a new player is added
               const val = snap.val();
               if (Array.isArray(val.nodes)) {this.remotePositions[snap.key] = val.nodes;}
          });
          //if someone leaves, end session and delete node positions 
          this.playersRef.on("child_removed", snap => {
               if (!this.gameStarted) return;
               delete this.remotePositions[snap.key];

               this.currentStateRef.transaction(_ => "ended");
               this.gameRef.remove().then(() => {
                    window.reload()
               })
               .catch(err => console.error("cleanup failed:", err));
          });

          //when a player's position changes, update remotepositions
          this.playersRef.on("child_changed", snap => {
               const val = snap.val();
               if (Array.isArray(val.nodes)) {this.remotePositions[snap.key] = val.nodes;}
          });
 
          //react to state changes 
          this.currentStateRef.on("value", snap => {
               const st = snap.val();
               ///if state is started and haven't started, start
               if (st === "started" && !this.gameStarted) {
                    this.gameStarted = true;
                    this.startGame();
               }
               ///if state is ended and have started, end
               if (st === "ended" && this.gameStarted) {
                    this.gameStarted = false;
                    this.endGame();
               }
          });

          ////update scores for FB
          this.scoresRef.on("value", snap => { this.remoteScores = snap.val() || {}; });
          
          console.log(`Joined room ${this.gameId} as ${this.playerId}`);

          // ───── input & game loop hooks ─────
          document.addEventListener("mousemove", e => {
               mousePos.x = e.clientX;
               mousePos.y = e.clientY;
               this.followNode.pos.x = mousePos.x;
               this.followNode.pos.y = mousePos.y;
          });
          //document.addEventListener("mousedown", () => this.checkForGripAfterInput());
          document.addEventListener("mousedown", e => {
               e.preventDefault();                // 🛑 stop browser selection
               this.checkForGripAfterInput();
          }, { passive: false });


          ee.addEvent(20, { actor: this, type: "step" });

          // ───── UI entities ─────
          this.figures    = {};
          this.color      = "rgb(125,188,255)";
          this.followNode = new Node("follower", 0,0,25,false,"rgb(0,128,0)");
          this.followNode.activated = true;
          this.levelText = new AlphanumericEntity(25,25,"rgb(255,255,255)",6,false);
          this.text = Array(5).fill(0).map((_, i) => new AlphanumericEntity(25, 25 + 100 * i, "rgb(255,255,255)", 6, false));
          
          this.visualAidEnabled     = true;
          this.instructionTextEnabled=true;
          ee.addEvent(20000, { actor: this, type: "disableVisualAid" });

          //slot counter, add to it every time a player joins
          this.slotRef = this.gameRef.child("nextSlot");

          // 2) Atomically bump it, using the callback form
          this.slotRef.transaction(current => (current || 0) + 1, (error, committed, snapshot) => {
               if (error) { console.error("Slot transaction failed:", error); return; }
               if (!committed) { console.warn("Slot transaction aborted—retry?"); return; }
               
               const slot = snapshot.val();
               this.playerIndex = slot;
               this.isPlayer1   = (slot === 1);
               console.log("Assigned to position:", slot);

               // once set, set up firebase 
               this.playerRef.set({ joinedAt: firebase.database.ServerValue.TIMESTAMP, slot })
               .then(() => this.setUpFirebase()).catch(err => console.error("Join failed:", err));
          }, false);

          
          // When someone writes `/games/{gameId}/roundWinner`, both clients react:
          this.gameRef.child("roundWinner").on("value", snap => {
               const winnerId = snap.val();
               if (!winnerId) return; 

               //set the winner & pause game logic
               this.roundWinner = winnerId;
               this.isLevelResetting = true; 

               // after 3 seconds, clear the message and reset the level
               setTimeout(() => {
                    this.roundWinner = null;
                    this.gameRef.child("roundWinner").remove();  // clear the flag
                    this.resetLevel();                          // advance both players
               }, 3000);
          });
     }
     
     startGame() {
          // load level and start stepping
          [this.color, this.figures] = loadLevel3(this.currentLevel, this.isPlayer1);
          ee.addEvent(20, { actor: this, type: "step" });

          window.addEventListener("beforeunload", () => {
               // best effort removal before the page actually navigates away
               this.playerRef.remove();
               //this.gameRef.remove()
          });
     }
     endGame() {
          console.log("Game ended; cleaning up…");
          // remove the entire game node
          this.gameRef.remove();
     }
  


     setUpFirebase() {
          setInterval(() => {
          const human = this.figures["humanFront1"]?.entity;
          if (!human) return;

          //every call, update node positions
          const nodes = Object.entries(human.nodes).map(([key, node]) => ({
               id: key, x: node.pos.x, y: node.pos.y, radius: node.radius, type: node.type
          }));
               
          ///games/1/players/<yourId>/nodes
          this.playerRef.update({ nodes }).catch(err => console.error("❌ push failed:", err));
          }, 250);
     }

     update(engine) {
          //don't update if not started
          if (!this.gameStarted) return;

          //console.log("⏱ update()", this.gameStarted, Object.keys(this.figures).length);

          this.checkForPotentialGrip();//passive overlap check
          this.checkIfGoalHit();
          this.checkForInput(engine)

          // Loop through triggered events
          ee.update().forEach((eventItem) => {
               const actor = eventItem.actor;
               actor.trigger(eventItem.type, eventItem.classifier);
          });
     }

     //passive check to see if limb should change colors
     checkForPotentialGrip() {
          let entity = this.figures["humanFront1"].entity
          let currentLimb = entity.movingLimb
          this.figures["humanFront1"].entity.ranking = 1
          
          //check for ladder rung within reach
          for (let ladder in this.figures) {
               if (this.figures[ladder].isLadder) {
                    if (this.checkForRung(this.figures[ladder].entity, currentLimb)) {
                         return true
                    }
               }
          }
          ///if there's no ladder rung within reach, turn red
          currentLimb.color = "rgb(255, 0, 0)"
          currentLimb.priorityColor = "rgb(255, 0, 0)"
     }

     checkForInput(engine) {
          if (engine) { 
               if (engine.input.isDownClick("Space")) {
                    this.checkForGripAfterInput()
               } else if (engine.input.isDownClick("R") || engine.input.isDownClick("r")) {
                    //[this.color, this.figures] = loadLevel3(this.currentLevel, this.isPlayer1)
               } else if (engine.input.isDownClick('Y') || engine.input.isDownClick('y')) {
                    location.reload()

               } else if (engine.input.isDownClick("N") || engine.input.isDownClick("n")) {
                    this.currentLevel = this.currentLevel + 1;
                    // wrap‐around if you only have 3 levels
                    //if (this.currentLevel > 3) this.currentLevel = 3;

                    const payload = loadLevel3(this.currentLevel, this.isPlayer1);
                         if (Array.isArray(payload)) {
                              this.color   = payload[0];
                              this.figures = payload[1];
                         } else {
                              console.error("couldn't advance to level", this.currentLevel, payload);
                         }
                    
               } else if (engine.input.isDownClick("F") || engine.input.isDownClick("f")) {
                    canvas.requestFullscreen().catch(err => { console.error('Fullscreen request failed:', err); });
               }
          }
     } 

     //look to see if there's a rung when clicking
     checkForGripAfterInput() {
          const humanFront = this.figures['humanFront1'];
          if (!humanFront || !humanFront.entity) return false;
          const currentLimb = humanFront.entity.movingLimb;

          //check if currently selected limb overlaps with ladder
          const gripFound = Object.values(this.figures).some((figure) => {
               if (figure.isLadder) {
                    let returnedVar = this.checkForRung(figure.entity, currentLimb, figure.isBird);
                    if (returnedVar === true) {return true }
               }
               return false;
          });

          //if there was no ladder rung when you clicked, turn red and ding
          if (!gripFound) {
               currentLimb.color = 'rgb(255, 0, 0)';
               currentLimb.priorityColor = 'rgb(255, 0, 0)';
               playSound('sounds/hitC.wav');
          } else {
               //if there was a rung, move to the next limb
               playSound('sounds/step1.wav');

               bodyPartSelected1 += 1
               if (bodyPartSelected1 > 4) {
                    bodyPartSelected1 = 0
               }

               this.figures['humanFront1'].entity.resetLimbColor();
          }
     }

     //check for overlap between limb and ladder
     checkForRung(ladder, currentLimb) {
          for (const node of ladder.nodes) {
               for (const edge of node.edges) {
                    if (edge.index === 14 && lineCircleOverlap(edge.head.pos, edge.tail.pos, currentLimb.pos, currentLimb.radius)) {
                         currentLimb.color = "rgb(0, 128, 0)"
                         currentLimb.priorityColor = "rgb(0, 128, 0)"
                         return true
                    }
               }
          }
     }

     //look if star was hit 
     checkIfGoalHit() {
          if (this.isLevelResetting === true) { return }          
          const person = this.figures["humanFront1"].entity
          const goals = ["star1", "star2"].map(k => this.figures[k].entity.getNode("center"));

          for (const node of person.nodes) {
               for (const edge of node.edges) {
                    if (goals.some(g => lineCircleOverlap(edge.head.pos, edge.tail.pos, g.pos, g.radius*1.5))) {
                         this.isLevelResetting = true;
                         this.hasWon = true
                         this.score++
                         this.scoresRef.child(this.playerId).transaction(n => (n||0) + 1);

                         // announce who won this round
                         this.gameRef.child("roundWinner").set(this.playerId).catch(err => {
                         console.error("🔥 failed to set roundWinner:", err.code, err.message);
                         });;


                         if (this.currentLevel >= 3) {
                              playSound("sounds/victorySound.wav")
                         } else {
                              playSound("sounds/coin.wav")
                         }
                         ///ee.addEvent(10000, { actor: this, type: "reset" })
                         return true
                    }
               }
          }
     }


     draw(ctx) {
          ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
          ctx.fillStyle = this.color;
          ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
          
          if (this.gameStarted === false) { this.text[0].render(ctx, "WAITING FOR PLAYER 2"); return; }               
          //console.log("Draw ", this.color)

          const humanFront1 = this.figures['humanFront1'];

          this.drawFigures(ctx, true, false);

          this.renderRemotePlayers(ctx)

          //draw connection current limb
          if (this.visualAidEnabled) {
               ctx.beginPath();
               ctx.lineWidth = 3;
               ctx.strokeStyle = 'black';
               ctx.moveTo(this.followNode.pos.x - 20, this.followNode.pos.y - 20);
               ctx.lineTo(humanFront1.entity.movingLimb.pos.x, humanFront1.entity.movingLimb.pos.y);
               ctx.stroke();
          }
          renderCircle(ctx, this.followNode.pos.x - 20, this.followNode.pos.y - 20, 10, 'rgb(0, 128, 0)');


          //this.drawText(ctx)
     }

     drawFigures(ctx, isGameRunning, isFalling) {
          // Collect figures into an array
          const figuresArray = Object.values(this.figures);
          // Sort the figures based on their z position
          figuresArray.sort((a, b) => a.z - b.z);
          // Draw the figures in order
          for (const figure of figuresArray) { figure.entity.update(ctx, true); }
     }

     renderRemotePlayers(ctx) {
          let edges = [
               ["leftLegL", "leftLeg"], ["leftLeg", "pelvis"], ["pelvis", "rightLeg"],  ["rightLeg", "rightLegL"],
               ["leftArm", "f"],      ["lowerLeftArm", "leftArm"], ["pelvis", "f"], ["f", "head"], 
               ["f", "rightArm"], ["rightArm", "lowerRightArm"]
          ]
          
           Object.entries(this.remotePositions).forEach(([pid, data]) => {
                const nodes = data;
                if (!Array.isArray(nodes)) return; // skip partial updates
                if (pid === this.playerId) return;
                //console.log(pid, data)

               const nodeMap = {};
               nodes.forEach(node => { nodeMap[node.type] = node; });
                
               // Loop through each edge and draw
               edges.forEach(([fromId, toId]) => {
                    const from = nodeMap[fromId];
                    const to = nodeMap[toId];
                    if (from && to) {
                         renderLineFraction(ctx, from.x, from.y, to.x, to.y, 1.0, c_sissyEdgeSize, "red");
                    }
               });
               nodes.forEach(node => { renderCircle(ctx, node.x, node.y, c_sissyNodeSize, "red", false) });
          })
                
          // if roundWinner is set, show it and skip drawing the rest
          if (this.currentLevel > 3) {
               this.text[2].render(ctx, "    FINAL SCORE: " + this.score + " TO " + (3 - this.score));
               if (this.score > 1) {
                    this.text[3].render(ctx, "          YOU WIN!");
               } else {
                    this.text[3].render(ctx, "          YOU LOSE");
               }
               this.text[4].render(ctx, " PRESS Y TO RETURN TO MENU");

          } else if (this.roundWinner) {
               const msg = (this.roundWinner === this.playerId) ? "     YOU WON THIS ROUND!" : "   OPPONENT WON THIS ROUND!";
               // draw centered on screen (adjust coords as needed)
               this.text[2].render(ctx, msg);
               return;
          }

     }

     drawText(ctx) {
          if (this.instructionTextEnabled === true) {
               this.text[1].render(ctx, " USE THE MOUSE TO GUIDE THE")
               this.text[2].render(ctx, " SELECTED LIMB AND CLICK TO")
               this.text[3].render(ctx, "  LOCK IT IN PLACE WHEN IT")
               this.text[4].render(ctx, "IS SECURED ON A LADDER RUNG.")
          } else if (this.currentLevel >= 5) {
               this.text[0].render(ctx, "YOU HAVE SCALED THE HIGHEST")
               this.text[1].render(ctx, "LADDER MAN HAS EVER BUILT")
               this.text[2].render(ctx, "AND INVADED THE REALM OF")
               this.text[3].render(ctx, "THE GODS! THEY BOW TO YOUR")
               this.text[4].render(ctx, "POWER. ")
          } else {
               this.levelText.render(ctx, "LEVEL: " + this.currentLevel, false)
          }
     }

     resetLevel() {

          this.hasWon = false
          this.isLevelResetting = false;
          this.currentLevel += 1;
               [this.color, this.figures] = loadLevel3(this.currentLevel, this.isPlayer1)
          
     }

     trigger(type, classifier) {
          switch (type) {
               case "step":
                    ee.addEvent(20, { actor: this, type: "step" })
                    break;
               case "bang":
                    playSound("sounds/explosion.wav")
                    break;
               
               case "disableVisualAid":
                    this.visualAidEnabled = false;
                    this.instructionTextEnabled = false
                    break;
               
               case "reset":
                    this.hasWon = false
                    this.isLevelResetting = false;
                    this.currentLevel += 1
                    if(this.currentLevel > 5){this.currentLevel = 1}
                    [this.color, this.figures] = loadLevel3(this.currentLevel, this.isPlayer1)
                    break;
               
               case "reload":
                    location.reload()
                    break;
          }
     }
}
