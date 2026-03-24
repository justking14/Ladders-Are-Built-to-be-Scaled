class SummitManager1 {
     constructor() {
          document.addEventListener("mousemove", e => {
               mousePos.x = e.clientX;
               mousePos.y = e.clientY

               this.followNode.pos.x = mousePos.x;
               this.followNode.pos.y = mousePos.y;
          })
          document.addEventListener('mousedown', (e) => { this.checkForGripInput() });
          ee.addEvent(20, { actor: this, type: "step" })

          this.figures = {}

          this.followNode = new Node("follower", 0, 0, 25, false, "rgb(0, 128, 0)")
          this.followNode.activated = true

          this.levelText = new AlphanumericEntity(25, 25, "rgb(255, 255, 255)", 6, false)

          this.text = [
               new AlphanumericEntity(25, 25, "rgb(255, 255, 255)", 6, false),
               new AlphanumericEntity(25, 125, "rgb(255, 255, 255)", 6, false),
               new AlphanumericEntity(25, 225, "rgb(255, 255, 255)", 6, false),
               new AlphanumericEntity(25, 325, "rgb(255, 255, 255)", 6, false),
               new AlphanumericEntity(25, 425, "rgb(255, 255, 255)", 6, false)
          ]

          this.color = "RGB(125, 188, 255"
          this.currentLevel = 1;
          this.levelResetting = false;
          [this.color, this.figures] = loadLevel1(this.currentLevel)

          this.visualAidEnabled = true
          this.instructionTextEnabled = true;
          ee.addEvent(20000, { actor: this, type: "disableVisualAid" })
     }

     checkForGrip() {
          let currentLimb = this.figures["humanFront"].entity.movingLimb
          this.figures["humanFront"].entity.isPrime = true
          this.figures["humanFront"].entity.ranking = 1

          if (this.currentLevel >= 5) { this.knockLettersDown(currentLimb) }
          
          for (let ladder in this.figures) {
               if (this.figures[ladder].isLadder) {
                    if (this.checkSingleLadder(this.figures[ladder].entity, currentLimb)) {
                         return true
                    }
               }
          }

          currentLimb.color = "rgb(255, 0, 0)"
          currentLimb.priorityColor = "rgb(255, 0, 0)"
     }

     checkSingleLadder(ladder, currentLimb) {
           for (let i = 0; i < ladder.nodes.length; i++){
               for (let j = 0; j < ladder.nodes[i].edges.length; j++) {
                    let edge = ladder.nodes[i].edges[j]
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
          if (this.levelResetting === true) { return }
          
          let person = this.figures["humanFront"].entity
          let goal = this.figures["star"].entity.getNode("center")

          for (let i = 0; i < person.nodes.length; i++){
               for (let j = 0; j < person.nodes[i].edges.length; j++) {
                    let edge = person.nodes[i].edges[j]
                    if (lineCircleOverlap(edge.head.pos, edge.tail.pos, goal.pos, goal.radius)) {
                         if (this.currentLevel >= 4) {
                              playSound("sounds/victorySound.wav")
                         } else {
                              playSound("sounds/coin.wav")
                         }
                         this.levelResetting = true;
                         ee.addEvent(1000, { actor: this, type: "reset" })
                         return true
                    }
               }
          }
     }

     checkForGripInput() {
          //if hit on rung, play sound and move to next limb
          if (this.checkForGrip()) {
               playSound("sounds/step1.wav")
               bodyPartSelected1 += 1
               if (bodyPartSelected1 > 4) {
                    bodyPartSelected1 = 0
               }
               this.figures["humanFront"].entity.resetLimbColor()
          } else {
               playSound("sounds/hitC.wav")
          }
     }

     update(engine) {
          this.counter += 0.01
          
          this.checkForGrip()
          this.checkIfGoalHit()

          if (engine) { 
               if (engine.input.isDownClick("Space")) {
                    this.checkForGripInput()
               } else if (engine.input.isDownClick("R") || engine.input.isDownClick("r")) {
                    [this.color, this.figures] = loadLevel1(this.currentLevel)
               } else if (engine.input.isDownClick('Y') || engine.input.isDownClick('y')) {
                    location.reload()
               } else if (engine.input.isDownClick("N") || engine.input.isDownClick("n")) {
                    this.currentLevel += 1
                    if(this.currentLevel > 5){this.currentLevel = 1}
                    [this.color, this.figures] = loadLevel1(this.currentLevel)
               } else if (engine.input.isDownClick("F") || engine.input.isDownClick("f")) {
                    canvas.requestFullscreen().catch(err => { console.error('Fullscreen request failed:', err); });
               }
          }

          //loop through triggered events
          ee.update().forEach((eventItem) => {
               const actor = eventItem.actor;
               actor.trigger(eventItem.type, eventItem.classifier);
          });  
     }

     draw(ctx) {
          ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
          
          ctx.fillStyle = this.color//this.bgColor.returnColor()
          ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

          this.drawFigures(ctx, true)
                         
          if (this.instructionTextEnabled === true) {
               this.text[1].render(ctx, " USE THE MOUSE TO GUIDE THE")
               this.text[2].render(ctx, " SELECTED LIMB AND CLICK TO")
               this.text[3].render(ctx, "  LOCK IT IN PLACE WHEN IT")
               this.text[4].render(ctx, "IS SECURED ON A LADDER RUNG.")
               //this.text[4].render(ctx, " ")

          } else if (this.currentLevel >= 5) {
               this.text[0].render(ctx, "YOU HAVE SCALED THE HIGHEST")
               this.text[1].render(ctx, "LADDER MAN HAS EVER BUILT")
               this.text[2].render(ctx, "AND INVADED THE REALM OF")
               this.text[3].render(ctx, "THE GODS! THEY BOW TO YOUR")
               this.text[4].render(ctx, "POWER. ")
          } else {
               this.levelText.render(ctx, "LEVEL: " + this.currentLevel, false)
          }

          if (this.visualAidEnabled === true) {
               ctx.beginPath();
               ctx.lineWidth = 3
               ctx.strokeStyle = 'black';
               ctx.moveTo(this.followNode.pos.x - 20, this.followNode.pos.y - 20);
               ctx.lineTo(this.figures["humanFront"].entity.movingLimb.pos.x, this.figures["humanFront"].entity.movingLimb.pos.y);

               // Draw the Path
               ctx.stroke();
          }
          renderCircle(ctx, this.followNode.pos.x - 20, this.followNode.pos.y - 20, 10, "rgb(0, 128, 0)")


     }

     drawFigures(ctx, isGameRunning, isFalling) {
          for (let obj in this.figures) {
               let figure = this.figures[obj]
               figure.entity.update(ctx, true)
          }
          
          let textArray = ["","","GIVE UP", "IT IS POINTLESS", "YOU WILL NEVER ESCAPE", "TO TAKE BUT ONE STEP","TO TAKE BUT ONE STEP","TO TAKE BUT ONE STEP",]
          if (this.progressCounter < 5) {
               this.lectureTextTop.render(ctx, textArray[this.progressCounter], false)
          } else if(isFalling === true){
               this.lectureTextTop.size = 6; this.lectureTextBottom.size = 6;
               this.lectureTextTop.render(   ctx, textArray[5], false)
               this.lectureTextBottom.render(ctx, "FURTHER IS ALL I CAN ASK", false)
               this.lectureTextBottom2.render(ctx, "OF TODAY", false)
          }
     }

     knockLettersDown(currentLimb) {
          //knock letters down
          currentLimb.locked = true
          for (let word in this.text) {
               for (let letter in this.text[word].letterArray) {
                    let newWord = this.text[word].letterArray[letter]
                    for (let i = 0; i < newWord.nodes.length; i++){
                         for (let j = 0; j < newWord.nodes[i].edges.length; j++) {
                              let edge = newWord.nodes[i].edges[j]
                              if (lineCircleOverlap(edge.head.pos, edge.tail.pos, currentLimb.pos, currentLimb.radius)) {
                                   newWord.nodes[i].shouldFall = true
                              }
                         }
                    }
               }
          }
     }


     trigger(type, classifier) {
          switch (type) {
               case "step":
                    for (const [key, figure] of Object.entries(this.figures)) {
                         if (figure.isBird) { figure.entity.flapAndFly() }
                    }
                    ee.addEvent(20, { actor: this, type: "step" })
                    break;
               
               case "transition":
                    console.log("The game has transitioned from state: " + this.state + " to state: " + classifier)
                    this.state = classifier;
                    this.states[this.state].start();
                    break;
               
               case "bang":
                    playSound("sounds/explosion.wav")
                    break;
               
               case "updateAltitude":
                    let currentY = (CANVAS_HEIGHT - this.figures.humanFront.entity.nodes[0].pos.y) - 150
                    if (Math.abs(currentY - this.altitude) > 20) {
                         this.altitude = currentY
                         g_maxAltitude = Math.floor(Math.max(g_maxAltitude, currentY))
                    }
                    ee.addEvent(3000, { actor: this, type: "updateAltitude" })
                    break;
               case "reset":
                    this.levelResetting = false;
                    this.currentLevel += 1
                    if(this.currentLevel > 5){this.currentLevel = 1}
                    [this.color, this.figures] = loadLevel1(this.currentLevel)

                    break;
               
               case "disableVisualAid":
                    this.visualAidEnabled = false;
                    this.instructionTextEnabled = false
                    break;
          }
     }
}

