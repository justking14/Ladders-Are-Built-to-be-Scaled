class Flower extends Puppet {
     constructor(moveX, moveY) {
          let body = {
               nodes: { 
                    "nodeBase"  : { x: 0, y: 0, type: "base", locked: true },  
                    
                    "node2Back": { "x": 10, "y": -15 },
                    "node3Back": { "x": 10, "y": -30 },
                    "flowerCenter": { "x": 0, "y": -45, color: "rgb(255, 255, 0)" },
                    
                    "petal1": { "x": 13, "y": -45, color: "rgb(255, 192, 203)" },
                    "petal2": { "x": -13, "y": -45, color: "rgb(255, 192, 203)" },
                    "petal3": { "x": 0, "y": -58, color: "rgb(255, 192, 203)" },
                    "petal4": { "x": 0, "y": -32, color: "rgb(255, 192, 203)" },

                    "petal5": { "x": 7.5, "y": -51, color: "rgb(255, 192, 203)" },
                    "petal6": { "x": -7.5, "y": -51, color: "rgb(255, 192, 203)" },

                    "petal7": { "x": 7.5, "y": -39, color: "rgb(255, 192, 203)" },
                    "petal8": { "x": -7.5, "y": -39, color: "rgb(255, 192, 203)" },
               },

               edges: [
                    ["nodeBase", "node2Back", 0],
                    ["node2Back", "node3Back", 1],
                    ["node3Back", "flowerCenter", 2],

                    ["flowerCenter", "petal1", 3],
                    ["flowerCenter", "petal2", 3],
                    ["flowerCenter", "petal3", 3],
                    ["flowerCenter", "petal4", 3],

                    ["flowerCenter", "petal5", 4],
                    ["flowerCenter", "petal6", 4],
                    ["flowerCenter", "petal7", 4],
                    ["flowerCenter", "petal8", 4],
               ],
               movement: { x: moveX, y: moveY }
          }
               
          super(body, "rgb(0, 100, 0)")
          this.getNode("flowerCenter").lockedIndex = 500

          this.nodes.forEach((node) => {
               if (node.type !== "base") {
                    node.radius = 6
                    node.edges.forEach(edge => edge.lineWidth = 5)
               } else {
                    node.radius = 7
               }
          })
               
          this.nodes[0].activated = true //delete this
          this.name = "flower"
          this.flowerState = "idle"
          
          this.rotationInterval = 0;
          this.velX = 1
                         
          this.pos = new Vector(moveX, moveY)
          ee.addEvent(2, { actor: this, type: "step" })

     }

     update(ctx, endgame) {
          //this.finished = done;
          this.isGameRunning = endgame;

          if (this.isGameRunning) {
               if (this.flowerState === "hit") {
                    if (this.rotationInterval < 1.75) {
                         //consider adjusting with speed
                         this.rotationInterval += 0.025 * this.speed
                    } else {
                         this.flowerState = "fallingDown"
                    }
               }
          }
                              
          ctx.save()
          ctx.translate(this.pos.x, this.pos.y)
          ctx.rotate(this.rotationInterval);
          ctx.translate(-this.pos.x, -this.pos.y)

          this.updateFigure(false)
          this.render(ctx)          
          
          ctx.restore()
     }

     trigger(type) {
          switch (type) {
               case "step":
                    ee.addEvent(2, { actor: this, type: "step" })
                    break;
               case "fall":
                    if (this.flowerState === "fallingDown") {
                         this.velX += 0.1
                         //not centered because of rotation
                         this.nodes.forEach((node) => {
                              node.pos.y -= this.velX
                              node.pos.x += this.velX/2
                         })
                    }
                    ee.addEvent(100, { actor: this, type: "fall" })
                    break;
               case "startNode":
                    this.activateNodes();
                    break;
               case "updateNodes":
                    this.updateNodes();
                    break;
          }
     }
}