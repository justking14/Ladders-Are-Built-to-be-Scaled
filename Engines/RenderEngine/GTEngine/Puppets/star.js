/*
Creates a meter stick figure 
represents the points at which the player must click to boost their speed
*/

class Star extends Puppet{
     constructor(x, y) {
          let body = {
               nodes: {}, edges: [],
               movement: { x: 500, y: CANVAS_HEIGHT - 150 }
          } 

          super(body, "rgb(255, 215, 0)", ee)
          let color = "rgb(255, 215, 0)"

          this.addNode("center",     x,      y + 5, nodeSize * 5, false, color)
          this.addNode("top",        x,      y - 40, nodeSize, false, color)
          this.addNode("bottomLeft", x - 25, y + 40, nodeSize, false, color)
          this.addNode("topRight",   x + 40, y - 10, nodeSize, false, color)
          this.addNode("topLeft",    x - 40, y - 10, nodeSize, false, color)
          this.addNode("botRight",   x + 25, y + 40, nodeSize, false, color)



          this.nodes[0].attachEdge(this.nodes[1], 1)
          this.nodes[1].attachEdge(this.nodes[2], 2)
          this.nodes[2].attachEdge(this.nodes[3], 3)
          this.nodes[3].attachEdge(this.nodes[4], 4)
          this.nodes[4].attachEdge(this.nodes[5], 5)
          this.nodes[5].attachEdge(this.nodes[1], 6)

          /*
          this.nodes[1].attachEdge(this.nodes[4], 7)
          this.nodes[4].attachEdge(this.nodes[2], 8)
          this.nodes[2].attachEdge(this.nodes[5], 9)
          this.nodes[5].attachEdge(this.nodes[3], 10)
          this.nodes[3].attachEdge(this.nodes[1], 11)
          */

          this.setupBody(body)

          for (var i = 0; i < this.nodes.length; i++) {
               this.nodes[i].color = "rgb(255, 215, 0)"
               this.nodes[i].radius = 7
               this.nodes[i].useGradient = false

               if (this.nodes[i].name === "center") {
                    this.nodes[i].radius = 12
               }
                        
               for (var j = 0; j < this.nodes[i].edges.length; j++) {
                    this.nodes[i].edges[j].lineWidth = 4
               }
          }
               
          ee.addEvent(20, { actor: this, type: "step" })

          this.pulseIncrement = 0;
          this.name = "star"
     }

     update(ctx, endgame) {
          this.updateFigure(endgame)
          this.isGameRunning = endgame;

          this.render(ctx)
     }
     
     trigger(type) {
          switch (type) {
               case "step":
                    this.pulseIncrement += 0.2
                    for (var i = 0; i < this.nodes.length; i++) {
                         if (this.nodes[i].name !== "center") {
                              this.nodes[i].radius = 8 + (Math.sin(this.pulseIncrement) * 2)
                              for (var j = 0; j < this.nodes[i].edges.length; j++) {
                                   this.nodes[i].edges[j].lineWidth = 1 + this.nodes[i].radius/2
                              }
                         }
                        
                    }
                    
                    ee.addEvent(100, { actor: this, type: "step" })
                    break;
               
               case "startNode":
                    this.nodes[0].activated = true;
                    this.nodes[0].shadow.activated = true;

                    this.nodes[this.nodes.length - 1].activated = true;
                    this.nodes[this.nodes.length - 1].shadow.activated = true;

                    this.activateNodes()
                    break;
               
               case "updateNodes":
                    this.updateNodes()
                    break;
          }
     }
}