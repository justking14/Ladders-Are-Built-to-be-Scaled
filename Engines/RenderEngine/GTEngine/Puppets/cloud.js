

class Cloud extends Puppet {
     constructor(moveX, moveY, increment, speedIncrement) {
          let body;
          if (Math.random() <= 1.0) {
               /*
                body = {
                    nodes: {
                         "1": { x: 0, y: 20 },
                         "2": { x: 20, y: 40 },
                         "3": { x: 40, y: 40 },
                         "4": { x: 60, y: 20 },
                         "5": { x: 40, y: 0 },
                         "6": { x: 20, y: 0 },
                    },
                    edges: [["1", "2"], ["2", "3"], ["3", "4"],
                    ["4", "5"], ["5", "6"], ["6", "1"]
                    ],
                    movement: { x: moveX, y: moveY }
               }*/

               body = {
                    nodes: {
                         "1": { x: 0, y: 25 },
                                                  
                         "1a": { x: 10, y: 45 },

                         "2": { x: 30, y: 55 },



                         "3": { x: 60, y: 55 },
                                                  
                         "3a": { x: 80, y: 45 },

                         "4": { x: 90, y: 25 },
                                                  
                         "4a": { x: 80, y: 5 },

                         "5": { x: 60, y: 0 },


                         "1b": { x: 10, y: 5 },

                         "6": { x: 30, y: 0 },
                    },
                    edges: [["1", "1a"],["1a","2"], ["2", "3"], ["3","3a"],["3a", "4"],
                    ["4","4a"],["4a", "5"], ["5", "6"], ["6", "1b"], ["1b","1"]
                    ],
                    movement: { x: moveX, y: moveY }
               }
               
          } else {
          

               body = {
                    nodes: {
                         /*
                         "1": { x: 25, y: 50 },
                         "3": { x: 5, y: 38 },
                         "5": { x: 25, y: 26 },
                         "7": { x: 45, y: 38 },

                    
                         "2": { x: 65, y: 50 },
                         "4": { x: 85, y: 38 },
                         "6": { x: 65, y: 26 },
                         "8": { x: 45, y: 38 },
                         */
                          "1": { x: 0, y: 10 },
                         "2": { x: 20, y: 0 },
                         "3": { x: 40, y: 5 },
                         "4": { x: 60, y: 10 },
                         "5": { x: 70, y: 30 },
                         "6": { x: 60, y: 50 },
                         "7": { x: 40, y: 60 },
                         "8": { x: 20, y: 50 },
                         "9": { x: 0, y: 40 },

                    },
                    //edges: [["1", "2"], ["1", "3"], ["2", "4"], ["3", "5"], ["4", "6"], ["7", "5"], ["8", "6"], ["9","7"]
                                        
                    edges: [["1", "2"], ["2", "3"], ["3", "4"], ["4", "5"], ["5", "6"], ["6", "7"], ["7", "8"], ["8", "9"], ["9","1"]

                    
                    ],
                    movement: { x: moveX, y: moveY }
               }
          }
     
          super(body, "RGB(240,240,240)")
          this.name = "Raven"
  
          this.flapIncrement = increment
          this.speedIncrement = speedIncrement
          this.initializePositions()
          this.getNode("5").activated = true
          
          

          ee.addEvent(20, { actor: this, type: "step" })

     }

     initializePositions() {
          this.originalFlapIncrement = this.flapIncrement//for resetting flap variable
          this.secondFlapIncrement = this.flapIncrement - 0.05//increment for back wing

          this.posIncrement = this.speedIncrement / 3
          this.originalPosIncrement = this.posIncrement;
          

          customForEach(this.nodes, (node) => {
               node.radius = c_ravenNodeSize
               node.edges.forEach((edge) => {
                    edge.lineWidth = c_ravenEdgeSize
               })
               node.startPos.x = node.pos.x;
               node.startPos.y = node.pos.y;

               node.shadow.startPos.x = node.pos.x;
               node.shadow.startPos.y = node.pos.y;

               node.resetPos.x = node.startPos.x //+ this.posIncrement * 500 * this.speedIncrement
               node.resetPos.y = node.startPos.y //+ 25 * Math.sin(this.flapIncrement * 5)

               node.shadow.resetPos.x = node.startPos.x //+ this.posIncrement * 500 * this.speedIncrement
               node.shadow.resetPos.y = node.startPos.y //+ 25 * Math.sin(this.flapIncrement * 5)
          })
     }

     update(ctx, isGameRunning) {
          this.isGameRunning = isGameRunning
          this.updateFigure(isGameRunning)
          this.render(ctx)
     }


     trigger(type) {
          switch (type) {
               case "step":
                    this.flapAndFly();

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

     flapAndFly() {
          if (this.isGameRunning) {
               this.flapIncrement += 0.0015 * this.speed
               this.secondFlapIncrement += 0.0015 * this.speed
               this.posIncrement += 0.0045 * this.speed

               let returnToStart = false;

               this.nodes.forEach((node) => {
                    node.pos.x += this.speed * this.speedIncrement
                    node.pos.y = node.startPos.y + this.calculateFlapPositions(node) + (25 * Math.sin(this.posIncrement * 5))
                    
                    if (node.pos.x > 1200) { returnToStart = true }
               })
               
               if (returnToStart === true) {
                    this.nodes.forEach((node) => {
                         //node.pos.copy(node.startPos)
                         node.pos.x = node.startPos.x;
                    })
               }
          } else {
               this.nodes.forEach((node) => {
                    //node.shadow.pos = node.pos
               })
          }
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

}

/*
class Cloud extends Puppet{
     constructor(moveX, moveY, increment) {

          

     
          super(body, "rgb(255, 255, 255)")
          this.increment = increment//Math.random() * 100;


          customForEach(this.nodes, (node) => {
               //node.startPos.x = node.startPos.x + 1000 * Math.sin(this.increment);
               //node.startPos.y = node.pos.y;

               node.resetPos.x = node.startPos.x + 1200 * Math.sin(this.increment);
               node.resetPos.y = node.startPos.y + 25 * Math.sin(this.increment * 5)
          })

          this.speed = Math.random()*3
             this.flapIncrement      = 0
               this.secondFlapIncrement = 0
               this.posIncrement   = 0

                                        ee.addEvent(20, { actor: this, type: "step" })

     }
     update(ctx, isGameRunning) {
          //update nodes
          this.isGameRunning = isGameRunning
          this.updateFigure(isGameRunning)
          this.render(ctx)
          if (isGameRunning === true) {
               customForEach(this.nodes, (node) => {
                    node.pos.x = node.startPos.x + 1200 * Math.sin(this.increment);
                    node.pos.y = node.startPos.y + 25 * Math.sin(this.increment * 5)
               })
          }
     }

   
     trigger(type) {
          switch (type) {
               case "step":
                    this.flapAndFly();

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

     flapAndFly() {
          if (this.isGameRunning) {
               this.flapIncrement       += 0.0015 * this.speed  
               this.secondFlapIncrement += 0.0015 * this.speed  
               this.posIncrement        += 0.0045 * this.speed  

               let returnToStart = false;

               this.nodes.forEach((node) => {
                    node.pos.x += this.speed * this.speedIncrement
                    node.pos.y = node.startPos.y + this.calculateFlapPositions(node) + (25 * Math.sin(this.posIncrement * 5))
                    
                    if (node.pos.x > 1200) { returnToStart = true }
               })
               
               if (returnToStart === true) {
                    this.nodes.forEach((node) => {
                         //node.pos.copy(node.startPos)
                         node.pos.x = node.startPos.x;
                    })
               }
          } else {
               this.nodes.forEach((node) => {
                   //node.shadow.pos = node.pos
              })
          }
     }

     //flap wings and tail
     calculateFlapPositions(node) {
          let offset = 0;
               offset += 15 * Math.sin(this.flapIncrement * 20)
          return offset
     }
}
*/