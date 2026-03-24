/*
Creates a Sun StickFigure
Follows the players progress as he moves up the mountain
*/
class Sun extends Puppet {
     constructor(centerX, centerY, color) {
          let body = { nodes: {}, edges: [], movement: { x: 0, y: 0 } }
          super(body, "black", ee)
          this.movementFraction = 0.0
          this.vel = 0;
          this.centerX = centerX;
          this.centerY = centerY
          
          this.movementFraction = 0.1
          
          createCircleBody("Boulder", this, color, centerX, centerY, 100, 10, 3)

          this.intervalCount = 0
          this.state = "rollingUp";

          if (color === "rgb(255, 255, 0)") {
               for (var i = 0; i < this.nodes.length; i++) {
                    this.nodes[i].useGradient = false
               }
          }

          ee.addEvent(1000, { actor: this, type: "startNode" })          
     }

     update(ctx, endgame) {
          this.isGameRunning = endgame;

          this.updateFigure(false)
          this.render(ctx)
     }

     render(ctx) {
          this.renderByIndex(ctx, false, this.color)
     }

     trigger(type) {
          switch (type) {
               case "step":
                    if (this.isGameRunning === true) {
                    }
                    ee.addEvent(2, { actor: this, type: "step" })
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