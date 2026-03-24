/*
Creates a climber and animates his movement up the ladder
*/
class Climber extends Puppet{
     constructor(pos, isPrime, front) {
          let body = {
               nodes: {
                    "head": { x: 0, y: -10, radius: 8, type: "head"},

                    "bodyTop":    { x: 0, y: 10, type: "f" },
                    "bodyBottom": { x: 0, y: 50, type: "pelvis" },
               
                    "leftArm":       { x: 15, y: 20, type: "leftArm" },
                    "lowerLeftArm":  { x: 35, y: -20, type: "lowerLeftArm" },
                    
                    "rightArm":      { x: -15, y: 20, type: "rightArm" },
                    "lowerRightArm": { x: -35, y: -20, type: "lowerRightArm" },

                    "leftLeg":        { x: -20, y: 75, type: "leftLeg" },
                    "lowerLeftLeg":   { x: -15, y: 110, type: "leftLegL" },
                    "rightLeg":       { x:  20, y: 75, type: "rightLeg" },
                    "lowerRightLeg":  { x: 15, y: 110, type: "rightLegL" },
               },
          
               edges: [
                    ["lowerLeftLeg", "leftLeg", 0], ["leftLeg", "bodyBottom", 1],
                    ["bodyBottom", "rightLeg", 2],  ["rightLeg", "lowerRightLeg", 3],
                    ["leftArm", "bodyTop", 4],      ["lowerLeftArm", "leftArm", 3],

                    ["bodyBottom", "bodyTop", 5],

                    ["bodyTop", "head", 7], 
                    ["bodyTop", "rightArm", 8], ["rightArm", "lowerRightArm", 9],
                       
               ],
               movement: { x: pos.x, y: pos.y },
          }

          super(body, color_person, ee)


          this.limbNodes = {
               "leftArm" : this.getNode("lowerLeftArm"), "rightArm": this.getNode("lowerRightArm"),
               "leftLeg" : this.getNode("leftLeg"),      "rightLeg": this.getNode("rightLeg"),
               "head": this.getNode("head"),
          }
          this.isPrime = isPrime
          
          customForEach(this.nodes, (node) => {
               //make body smaller than head
               if (node.type !== "head") {
                    node.radius = c_sissyNodeSize
                    node.shadow.radius = c_sissyNodeSize
                    node.edges.forEach((edge) => {        edge.lineWidth = c_sissyEdgeSize })
                    node.shadow.edges.forEach((edge) => { edge.lineWidth = c_sissyEdgeSize })
               }
          })
          
          this.resetLimbColor()
          this.handleAnimation()

          customForEach(this.nodes, (node) => { node.resetPos.copy(node.pos) })
          
          this.audio_Step1 = new Audio("sounds/step1.wav")
          this.audio_Step2 = new Audio("sounds/step2.wav")

          this.name = "sissy"
          this.movingLimb = this.getNode("lowerRightArm")
     }

     resetLimbColor() {
          //remove all assigned colors from limbs after swapping selected limb
          for (const [key, i] of Object.entries(this.limbNodes)) {
               i.startPos.copy(i.pos)//might be related to how limbs are moving

               i.stayAtStart = true
               i.color = "rgb(255, 255, 255)"
               i.priorityColor = undefined
          }

          customForEach(this.nodes, (CN) => {
               CN.color = "rgb(255, 255, 255)"
               CN.priorityColor = undefined
          })

          this.getNode("lowerLeftLeg").color = "rgb(255, 255, 255)"
          this.getNode("lowerLeftLeg").priorityColor = undefined

          this.getNode("lowerRightLeg").color = "rgb(255, 255, 255)"
          this.getNode("lowerRightLeg").priorityColor = undefined 
     }

     animate() {
          this.nodes.forEach((CN) => {
               if (CN !== this.movingLimb) {
                    //turn limbs back to white when not moving them 
                    CN.color = "rgb(255, 255, 255)"
                    CN.priorityColor = undefined 
               }
            
               //if climber1 and selectedBodyPart is current one
               if (this.ranking === 1 && ((bodyPartSelected1 === 0 && CN.name === "lowerRightArm")
                    || (bodyPartSelected1 === 1 && CN.name === "lowerLeftArm")
                    || (bodyPartSelected1 === 2 && CN.name === "rightLeg")
                    || (bodyPartSelected1 === 3 && CN.name === "leftLeg")
                    || (bodyPartSelected1 === 4 && CN.name === "head"))
               ) {
                    this.handleLimbs(CN.name)
               }else if(this.ranking === 2 && ((bodyPartSelected2 === 0 && CN.name === "lowerRightArm")
                    || (bodyPartSelected2 === 1 && CN.name === "lowerLeftArm")
                    || (bodyPartSelected2 === 2 && CN.name === "rightLeg")
                    || (bodyPartSelected2 === 3 && CN.name === "leftLeg")
                    || (bodyPartSelected2 === 4 && CN.name === "head"))
               ) {
                    this.handleLimbs(CN.name)
               } else if (CN.name !== "head" && CN.stayAtStart === false) {
                    //check if this does anything

                    CN.vel.multiply(CN.friction)
                    CN.vel.add(CN.gravity)
                    CN.pos.add(CN.vel)

                    /*
                    CN.vel.x *= CN.friction//
                    CN.vel.y *= CN.friction

                    CN.vel.x += CN.gravity.x;
                    CN.vel.y += CN.gravity.y;

                    CN.pos.x += CN.vel.x;
                    CN.pos.y += CN.vel.y;
                    */
               }                         
          })

          //if over world s edge, return to start
          let returnToStartRight = false;
          let returnToStartLeft = false;

          //reset position if over the edge 
          this.nodes.forEach((node) => {
               if (node.pos.x > c_EDGE_OF_WORLD) {
                    this.attachedAtLap += 1
                    returnToStartRight = true
               }
               if (node.pos.x < c_EDGE_OF_WORLD_LEFT) {
                    this.attachedAtLap += 1
                    returnToStartLeft = true
               }
          })
     
          if (returnToStartRight === true) {
               this.nodes.forEach((node) => { node.pos.x -= c_EDGE_OF_WORLD })
          }
          if (returnToStartLeft === true) {
               this.nodes.forEach((node) => { node.pos.x += c_EDGE_OF_WORLD })
          }
     }

     handleLimbs(name) {
          let l1;
          
          this.getNode("lowerLeftLeg").stayAtStart = true;
          this.getNode("lowerRightLeg").stayAtStart = true;

          if (name === "lowerRightArm") {
               l1 = this.getNode("lowerRightArm")
               this.movingLimb = l1
          } else if (name === "lowerLeftArm"){
               l1 = this.getNode("lowerLeftArm")
               this.movingLimb = l1
          } else if (name === "leftLeg"){
               l1 = this.getNode("leftLeg")
               this.movingLimb = this.getNode("lowerLeftLeg")
               this.getNode("lowerLeftLeg").stayAtStart = false;
          } else if (name === "rightLeg") {
               l1 = this.getNode("rightLeg")
               this.movingLimb = this.getNode("lowerRightLeg")
               this.getNode("lowerRightLeg").stayAtStart = false;
          }else if (name === "head"){
               l1 = this.getNode("head")
               this.movingLimb = this.getNode("head")
          }

          l1.stayAtStart = false
          
          let dx, dy;
          if (this.isPrime) {
               dx = mousePos.x - l1.pos.x
               dy = mousePos.y - l1.pos.y;
               primeBodyPart = new Vector(l1.pos.x, l1.pos.y)
          } else {
               dx = mousePos.x - primeBodyPart.x
               dy = mousePos.y - primeBodyPart.y 
          }

          const distance = Math.sqrt(dx * dx + dy * dy);

          // Set a threshold distance to stop moving to avoid shaking
          const stopThreshold = 0.9;
          if (distance > stopThreshold) {
               // Calculate dynamic speed: faster when far, slower when near the target
               const maxSpeed = 7
               const speed = Math.min(maxSpeed, distance * 0.05);

               // Calculate movement vector based on angle and dynamic speed
               const angle = Math.atan2(dy, dx);
               l1.vel = new Vector(Math.cos(angle) * speed, Math.sin(angle) * speed);

               // Update node position
               l1.pos.x += l1.vel.x;
               l1.pos.y += l1.vel.y;
          } else {
               // Stop the node when it's close enough to the target
               l1.vel = new Vector(0, 0);
          }
     }

     trigger(type) {
          if (type === "step") {
               this.handleStep()
          } else if (type === "animate") {
               this.handleAnimation()
          } else if (type === "startNode") {
               this.getNode("lowerLeftLeg").activated = true
               this.getNode("lowerLeftArm").activated = true

               this.getNode("lowerLeftLeg").shadow.activated = true
               this.getNode("lowerLeftArm").shadow.activated = true
               this.nodes[0].shadow.activated = true
               this.activateNodes()
          }else if (type === "updateNodes") {
               this.updateNodes()
          }
     }

     handleStep() {
          ee.addEvent(20, { actor: this, type: "animate" })
          ee.addEvent(humanStepDelay, { actor: this, type: "step" })
     }

     handleAnimation() {
          this.animate();//move body parts
          ee.addEvent(20, { actor: this, type: "animate" })
     }
}