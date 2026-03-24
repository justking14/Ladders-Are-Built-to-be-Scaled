// Edge class representing a connection between two nodes
class Edge {
     constructor(head, tail, index, lineWidth = 6, isShadow = false) {
          // Nodes at either end of the edge
          this.head = head;
          this.tail = tail;
          this.index = index;

          // Visual properties
          this.hidden = false;
          this.fraction = 0.0;
          this.color = '#f5476a';
          this.lineWidth = lineWidth;

          this.useGradient = false

          // Physics properties
          this.stiffness = 0.5; // Use 1 for a stiffer connection
          this.length = this.head.pos.distance(this.tail.pos);

          // Create a shadow edge for non-shadow instances
          if (!isShadow) {
               this.shadow = new Edge(head.shadow, tail.shadow, index, lineWidth, true);
          } else {
               this.shadow = null;
          }
     }

     update() {
          // Calculate the difference in positions
          const dx = this.tail.pos.x - this.head.pos.x;
          const dy = this.tail.pos.y - this.head.pos.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          // Avoid division by zero
          if (distance === 0) return;

          // Calculate the difference ratio
          const difference = (this.length - distance) / distance;
          const stiffnessFactor = this.stiffness * 0.5;

          // Calculate the offsets
          const offsetX = dx * difference * stiffnessFactor;
          const offsetY = dy * difference * stiffnessFactor;

          // Flags to determine if nodes should move
          const headCanMove = !this.head.locked && !this.head.stayAtStart;
          const tailCanMove = !this.tail.locked && !this.tail.stayAtStart;

          // Adjust positions if nodes can move
          if (headCanMove) {
               this.head.pos.x -= offsetX;
               this.head.pos.y -= offsetY;
          }
          if (tailCanMove) {
               this.tail.pos.x += offsetX;
               this.tail.pos.y += offsetY;
          }
     }

     render(ctx) {
          // Skip rendering if hidden or if the head's state prevents drawing
          if (this.hidden || this.head.hidden || ["beforeTheFall", "falling", "resetting"].includes(this.head.state)) return;

          //Prioritize priority color from head then tail then regular color from head then tail
          let renderColor = this.color;
          if (this.head.priorityColor || this.tail.priorityColor) {
               renderColor = this.head.priorityColor || this.tail.priorityColor;
          } else if (this.head.color || this.tail.color) {
               renderColor = this.head.color || this.tail.color;
          }

          // Render a fraction of the line to simulate progressive drawing
          renderLineFraction(
               ctx,
               this.head.pos.x, this.head.pos.y,
               this.tail.pos.x, this.tail.pos.y,
               this.fraction, this.lineWidth, renderColor
          );
     }

     // Clean up the edge
     destroy() {
          if (this.shadow) {
               this.shadow.destroy();
               this.shadow = null;
          }
               
          this.head = null;
          this.tail = null;
     }
}
