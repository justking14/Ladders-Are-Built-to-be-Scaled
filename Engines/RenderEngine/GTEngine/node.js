class Node {
//constructor({ name, x, y, type = 'default', radius = 10, locked = false, color = 'black', isShadow = false }) {
     constructor(name, posX, posY, type, radius = 10, locked = false, color = "black", isShadow = false) {
          // Basic properties
          this.name = name;
          this.type = type;
          this.radius = radius;
          this.color = color;
          this.priorityColor = undefined;
          this.locked = locked;
          this.isShadow = isShadow;

          this.pos = new Vector(posX, posY);
          this.resetPos = new Vector(posX, posY)
          this.startPos = new Vector(posX, posY)
          this.vel = new Vector(0, 0);

          // Physics properties
          this.mass = 1;
          this.friction = 0.35;
          this.gravity = new Vector(0, 0.5);
          this.speed = (Math.random() * 10) + 2.5
          this.gravityApplied = false
          this.shouldFall = false;

          this.useGradient = true

          this.isShadow = isShadow 
          if (this.isShadow === false) {
               this.shadow = new Node(name, posX, posY, type, radius, locked, "Black", true)
          }

          this.edges = [];
          this.index = 0;
          this.activated = false;
     }

     // Method to attach an edge to another node
     attachEdge(tailNode, index = 0, lineWidth = c_lineSize) {
          this.edges.push(new Edge(this, tailNode, index, lineWidth, this.isShadow));
          if (this.shadow && tailNode.shadow) {
               this.shadow.edges.push(new Edge(this.shadow, tailNode.shadow, index, lineWidth, true));
          }
     }

     // Update the node's state
     update() {
          if (this.shouldFall && !this.locked) {
               this.vel.add(this.gravity);// Apply gravity
               this.pos.add(this.vel);// Update position
          }
     }

     // Render the node
     render(ctx, color = this.color) {
          if (this.hidden === true) { return }
          renderCircle(ctx, this.pos.x, this.pos.y, this.radius, this.color || color, this.useGradient)
     }

     // Clean up the node
     destroy() {
          this.stateManager.destroy()
          this.edges = [];
          if (this.shadow) {
               this.shadow.destroy();
               this.shadow = null;
          }
     }
}
