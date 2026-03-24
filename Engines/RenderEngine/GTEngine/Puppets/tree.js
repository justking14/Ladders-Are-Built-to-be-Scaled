/*
Creates a meter stick figure 
represents the points at which the player must click to boost their speed
*/

class Tree extends Puppet{
     constructor(centerX, centerY, width, stepLength, stepCount) {
          let body = {
               nodes: {}, edges: [],
               movement: { x: 500, y: CANVAS_HEIGHT - 150 }
          } 

          let color = "brown"
          super(body, color, ee)

          for (var i = 0; i < stepCount; i++){
               this.addNode("left" + i, centerX, centerY + i * stepLength, nodeSize, false, color)
               if (i > 0) {
                    this.nodes[this.nodes.length - 1].attachEdge(this.nodes[this.nodes.length - 2])
               }
          }

          for (var i = 0; i < stepCount; i++){
               this.addNode("right" + i, centerX + width, centerY + i * stepLength, nodeSize, false, color)
               if (i > 0) {
                    this.nodes[this.nodes.length - 1].attachEdge(this.nodes[this.nodes.length - 2])
               }
          }

          for (var i = 0; i < stepCount; i++) { this.nodes[i].attachEdge(this.nodes[i + stepCount], 14) }

          this.setupBody(body)

          for (var i = 0; i < this.nodes.length; i++) {
               this.nodes[i].color = "RGB(161, 102, 47)"
               this.nodes[i].radius = 8
                        
               for (var j = 0; j < this.nodes[i].edges.length; j++) {
                    this.nodes[i].edges[j].lineWidth = 5
               }
          }

          this.nodes[0].activated = true;
          this.nodes[0].shadow.activated = true;

          this.nodes[stepCount - 1].activated = true;
          this.nodes[stepCount - 1].shadow.activated = true;

          this.nodes[this.nodes.length - 1].activated = true;
          this.nodes[this.nodes.length - 1].shadow.activated = true;

          this.name = "ladder"
     }

     update(ctx, endgame) {
          this.updateFigure(endgame)
          this.isGameRunning = endgame;

          this.render(ctx)
     }
     
     trigger(type) {
          switch (type) {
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