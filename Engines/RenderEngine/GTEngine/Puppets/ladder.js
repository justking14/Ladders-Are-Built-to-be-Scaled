class Ladder extends Puppet{
     constructor(x, y, width, stepLength, stepCount) {
          let body = {
               nodes: {},
               edges: [],
               movement: { x: 500, y: CANVAS_HEIGHT - 150 }
          } 

          let color = "RGB(118,85,43)"
          super(body, color, ee)

          //let color = "rgb(213, 176, 124)"

          for (var i = 0; i < stepCount; i++){
               this.addNode("left" + i, x, y + i * stepLength, nodeSize, false, color)
               if (i > 0) {
                    this.nodes[this.nodes.length - 1].attachEdge(this.nodes[this.nodes.length - 2])
                    this.nodes[this.nodes.length - 1].shadow.hidden = true
               }
          }

          for (var i = 0; i < stepCount; i++){
               this.addNode("right" + i, x + width, y + i * stepLength, nodeSize, false, color)
               if (i > 0) {
                    this.nodes[this.nodes.length - 1].attachEdge(this.nodes[this.nodes.length - 2])
                    this.nodes[this.nodes.length - 1].shadow.hidden = true

               }
          }

          for (var i = 0; i < stepCount; i++) {
               this.nodes[i].attachEdge(this.nodes[i+stepCount], 14)
          }
          this.setupBody(body)

          for (var i = 0; i < this.nodes.length; i++) {
               this.nodes[i].color = color//"rgb(213, 176, 124)"
               this.nodes[i].radius = 8
                        
               for (var j = 0; j < this.nodes[i].edges.length; j++) {
                    this.nodes[i].edges[j].lineWidth = 5
               }
          }

          this.nodes[0].activated = true;
          //this.nodes[0].shadow.activated = true;

          this.nodes[stepCount - 1].activated = true;
          //this.nodes[stepCount - 1].shadow.activated = true;

          this.nodes[this.nodes.length - 1].activated = true;
          //this.nodes[this.nodes.length - 1].shadow.activated = true;

          this.name = "ladder"
     }

     update(ctx, endgame) {
          
          this.updateFigure(endgame)
          this.isGameRunning = endgame;

          this.render(ctx)
     }
     
     trigger(type) {
          switch (type) {
               case "step":
                    if (this.speed === 1) {
                         //sets base speed at start to ease player in
                         ee.addEvent(500, { actor: this, type: "step" })
                    } else {
                         ee.addEvent(200 / this.speed, { actor: this, type: "step" })
                    }
                    break;
               
               case "startNode":
                    this.nodes[0].activated = true;
                    this.nodes[0].shadow.activated = true;

                    this.nodes[this.nodes.length - 1].activated = true;
                    //this.nodes[this.nodes.length - 1].shadow.activated = true;

                    this.activateNodes()
                    break;
               
               case "updateNodes":
                    this.updateNodes()
                    break;
          }
     }
}