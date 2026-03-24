/*
Creates a climber and animates his movement up the ladder
*/
class Climber extends Puppet{
     constructor(pos, isPrime, front) {
          let body = {
               nodes: {
                    "node1": { x: 0, y: 50, radius: 8},
                    "node2": { x: 50, y: 0, radius: 8 },
                    "node3": { x: 100, y: -50, radius: 8 },
                    "node4": { x: 150, y: -100, radius: 8 },
                    "node5": { x: 200, y: -150, radius: 8 },
                    "node6": { x: 250, y: -200, radius: 8},
                    "node7": { x: 300, y: -250, radius: 8 },
                    "node8": { x: 350, y: -300, radius: 8 },
                    "node9": { x: 400, y: -350, radius: 8 },
                    "node10": { x: 450, y: -400, radius: 8 },
                                        
               },
          
               edges: [
                    ["node1", "node2", 0],
                    ["node2", "node3", 1],
                    ["node3", "node4", 2],
                    ["node4", "node5", 3],

                    ["node5", "node6", 4],
                    ["node6", "node7", 5],
                    ["node7", "node8", 6],
                    ["node8", "node9", 7],

                    ["node9", "node10", 8],



               ],
               movement: { x: pos.x, y: pos.y },
          }

          super(body, color_person, ee)

          this.isPrime = isPrime
                    
          this.numberOfNodes = 2;

          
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
          this.movingLimb = this.getNode("node1")
     }

     resetLimbColor() {

          customForEach(this.nodes, (CN) => {
               CN.color = "rgb(255, 255, 255)"
               CN.hidden = true 
               CN.shadow.hidden = true
               //CN.priorityColor = undefined
          })

          //remove all assigned colors from limbs after swapping selected limb
          for (var i = 0; i < this.numberOfNodes; i++) {
               let CN = this.nodes[i]
               CN.startPos.copy(CN.pos)//might be related to how limbs are moving
               CN.hidden = false
               CN.shadow.hidden = false;

               CN.color = "rgb(255, 131, 255)"
               CN.priorityColor = undefined
               CN.stayAtStart = true
          }


     }

     animate() {
          this.nodes.forEach((CN) => {
               if (CN !== this.movingLimb) {
                    //turn limbs back to white when not moving them 
                    //CN.color =  "rgb(255, 131, 255)"
                    CN.priorityColor = undefined 
               }
            
               //if climber1 and selectedBodyPart is current one
               if (this.ranking === 1 && ((bodyPartSelected1 === 0 && CN.name === "node1")
                    || (bodyPartSelected1 === 1 && CN.name === "node2")
                    || (bodyPartSelected1 === 2 && CN.name === "node3")
                    || (bodyPartSelected1 === 3 && CN.name === "node4")
                    || (bodyPartSelected1 === 4 && CN.name === "node5")
                    || (bodyPartSelected1 === 5 && CN.name === "node6")
                    || (bodyPartSelected1 === 6 && CN.name === "node7")
                    || (bodyPartSelected1 === 7 && CN.name === "node8")
                    || (bodyPartSelected1 === 8 && CN.name === "node9")
                    || (bodyPartSelected1 === 9 && CN.name === "node10")


               )
               ) {
                    this.handleLimbs(CN.name)
               } else if (CN.name !== "head" && CN.stayAtStart === false) {
                    //check if this does anything

                    CN.vel.multiply(CN.friction)
                    CN.vel.add(CN.gravity)
                    CN.pos.add(CN.vel)
               }                         
          })
     }

     handleLimbs(name) {
          let l1 = this.getNode(name)
          this.movingLimb = l1

          l1.stayAtStart = false
          
          let dx, dy;

          dx = mousePos.x - l1.pos.x
          dy = mousePos.y - l1.pos.y;
          primeBodyPart = new Vector(l1.pos.x, l1.pos.y)
         

          const distance = Math.sqrt(dx * dx + dy * dy);

          // Set a threshold distance to stop moving to avoid shaking
          const stopThreshold = 0.9;
          if (distance > stopThreshold) {
               // Calculate dynamic speed: faster when far, slower when near the target
               const maxSpeed = 10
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
               this.getNode("node1").activated = true

               this.getNode("node1").shadow.activated = true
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