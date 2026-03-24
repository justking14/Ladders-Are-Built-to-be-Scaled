/*
Creates a bird shaped Puppet that flies across the sky and flaps its wings as it does so
*/

class Raven extends Puppet{
     constructor(moveX, moveY, increment, speedIncrement, isReversed) {
          let body = {}
          
          //if moving right, face forward
          if (isReversed === false) {
               body["nodes"] = {
                    "1": { x: 0, y: 25 },
                    "2": { x: 15, y: 40 },
                    "3": { x: 45, y: 35 },
                    "4": { x: 50, y: 0 },

                    "beakTip": { x: 85, y: 10, color: "RGB(255,165,0)" },  // Orange
                    "beakBase": { x: 60, y: 20 },

                    "tail": { x: -20, y: 40, type: "tail" },

                    "wingBase": { "x": 30, "y": 20 },
                    "node2": { "x": 20, "y": 15 },
                    "node3": { "x": 0, "y": 10, type: "wing1" },
                    "node4": { "x": -20, "y": 22.5, type: "wing1" },
                    "node5": { "x": -40, "y": 35, type: "wing1" },

                    "node2Back": { "x": 30, "y": 15 },
                    "node3Back": { "x": 10, "y": 10, type: "wing2" },
                    "node4Back": { "x": -10, "y": 22.5, type: "wing2" },
                    "node5Back": { "x": -30, "y": 35, type: "wing2" },
               }
          } else {
               body["nodes"] = { 
                    "1"  : { x: 0, y: 25 },  
                    "2"  : { x: -15, y: 40 },
                    "3"  : { x: -45, y: 35 },
                    "4": { x: -50, y: 0 },  

                    "beakTip": { x: -85, y: 10, color: "RGB(255,165,0)" },  // Orange
                    "beakBase": { x: -60, y: 20 },
     
                    "tail": { x: 20, y: 40, type: "tail" },

                    "wingBase": { "x": -30, "y": 20},
                    "node2": { "x": -20, "y": 15 },
                    "node3": { "x": 0, "y": 10, type: "wing1" },
                    "node4": { "x": 20, "y": 22.5, type: "wing1" },
                    "node5": { "x": 40, "y": 35, type: "wing1"},

                    "node2Back": { "x": -30, "y": 15 },
                    "node3Back": { "x": -10, "y": 10, type: "wing2" },
                    "node4Back": { "x": 10, "y": 22.5, type: "wing2" },
                    "node5Back": { "x": 30, "y": 35, type: "wing2" },
               }
          }

          body["edges"] = [
               ["node5Back", "node4Back", 0],
               ["node4Back", "node3Back", 0],
               ["node3Back", "node2Back", 0],
               ["node2Back", "wingBase", 0],

               ["wingBase", "3", 2], ["wingBase", "2", 2],
               ["wingBase", "4", 2],

               ["4", "beakTip", 3], ["3", "beakBase", 3],
               ["4", "beakBase", 3],
          
               ["1", "2", 4],
               ["2", "3", 4],
               ["beakBase", "beakTip", 4],

               ["wingBase", "1", 5],
               ["1", "tail", 5],

               ["wingBase", "node2", 7],
               ["node2", "node3", 7],
               ["node3", "node4", 7],
               ["node4", "node5", 7],
          ]
          
          body["movement"] = { x: moveX, y: moveY }
     
          super(body, "RGB(240,240,240)")
          this.name = "Raven"
  
          this.flapIncrement = increment * 6
          this.speedIncrement = 6///speedIncrement * 2
          this.initializePositions()

          this.lapCount = 0;
          this.birdPositionX = 0; // Initialize cumulative x-position
          this.isReversed = isReversed

          ee.addEvent(20, { actor: this, type: "step" })
     }

     initializePositions() {   
          this.originalFlapIncrement = this.flapIncrement//for resetting flap variable
          this.secondFlapIncrement = this.flapIncrement - 0.05//increment for back wing

          this.posIncrement = this.speedIncrement / 3
          this.originalPosIncrement = this.posIncrement;

          customForEach(this.nodes, (node) => {
               node.radius = c_ravenNodeSize
               node.edges.forEach((edge) => { edge.lineWidth = c_ravenEdgeSize })
               
               node.startPos.copy(node.pos)
               node.shadow.startPos.copy(node.pos)

               node.resetPos.copy(node.startPos)
               node.shadow.resetPos.copy(node.startPos)
          })
     }

     update(ctx, isGameRunning) {
          this.isGameRunning = isGameRunning
          this.updateFigure(isGameRunning)
          this.render(ctx)
     }

     flapAndFly() {
          let posChange = new Vector(0, 0)
          
          if (this.isGameRunning) {
               this.flapIncrement       += 0.005 * this.speed  
               this.secondFlapIncrement += 0.005 * this.speed  
               this.posIncrement += 0.0045 * this.speed  

               if (this.isReversed !== true) {
                    let deltaSpeed = this.speed * this.speedIncrement
                    posChange.x = deltaSpeed
                    this.birdPositionX += deltaSpeed

                    if (this.birdPositionX > c_EDGE_OF_WORLD) {
                         this.birdPositionX -= c_EDGE_OF_WORLD; // Wrap around
                    }
               } else {
                    let deltaSpeed = this.speed * this.speedIncrement * -1
                    posChange.x = deltaSpeed
                    this.birdPositionX += deltaSpeed

                    if (this.birdPositionX < -c_EDGE_OF_WORLD) {
                         this.birdPositionX += c_EDGE_OF_WORLD; 
                    }
               }


               this.nodes.forEach((node) => {
                    node.pos.x = node.startPos.x + this.birdPositionX 
                         //+= this.speed * this.speedIncrement
                    let yChange = (25 * Math.sin(this.posIncrement * 5))
                    let oldY = node.pos.y 
                    node.pos.y = node.startPos.y + this.calculateFlapPositions(node) + yChange
                    posChange.y = node.pos.y - oldY
               })
               

          }

          return posChange
     }

     //flap wings and tail
     calculateFlapPositions(node) {
          let offset = 0;
          if (node.type === "wing1") {
               offset += 15 * Math.sin(this.flapIncrement * 20)
          } else if (node.type === "wing2") {
               offset += 15 * Math.sin(this.secondFlapIncrement * 20)
          } else if (node.type === "tail") {
               offset += 3 * Math.sin(this.flapIncrement * 50) * -1
          }
          return offset
     }

          trigger(type) {
          switch (type) {
               case "step":
                    ee.addEvent(20, { actor: this, type: "step" })
                    break;
               
               case "startNode":
                    this.nodes[0].activated = true
                    this.nodes[0].shadow.activated = true

                    this.activateNodes()
                    break;
               
               case "updateNodes":
                    this.updateNodes()

                    break;
          }
     }   
}