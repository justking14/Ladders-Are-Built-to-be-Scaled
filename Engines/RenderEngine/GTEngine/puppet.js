// Constants (assuming these are defined elsewhere in your codebase)
const DEFAULT_DELAY_START = 100;
const DEFAULT_DELAY_UPDATE = 1000;



const DEFAULT_NODE_SIZE = 10; // Assuming a default node size

class Puppet {
     constructor(body = {}, color = 'black') {
          // Initialize properties
          this.nodes = [];
          this.color = color;

          this.speed = 1;
          this.state = 'idle';
          this.states = ['idle', 'falling', 'merging', 'crossedThreshold', 'endgame'];

          // Edge indices for spreading activation
          this.edgeIndex = 0;
          this.shadowEdgeIndex = 0;

          // Control flags
          this.isGameRunning = true;
          this.putToRest = false;//used to clear out letters when transitioning to new text

          // Parameters for spreading activation
          this.spread = DEFAULT_SPREAD;
          this.shadowSpread = DEFAULT_SHADOW_SPREAD;

          // Variables for wave animation
          this.startPosForShake = 0;
          this.waveHarmony = 0;

          // Setup nodes and edges if body is provided
          if (Object.keys(body).length > 0) {
               this.setupBody(body);
               this.moveElements(body.movement.x, body.movement.y);
               this.nodes.forEach((node) => { node.resetPos = new Vector(node.pos.x, node.pos.y); });
          }

          // Schedule initial update of nodes
          ee.addEvent(DEFAULT_DELAY_START, { actor: this, type: 'updateNodes' });
     }

     // Setup nodes and edges from the provided body data
     setupBody(body) {
          this.setupNodes(body);
          this.setupEdges(body);
          ee.addEvent(DEFAULT_DELAY_UPDATE, { actor: this, type: 'startNode' });
     }
     // Initialize nodes based on body data
     setupNodes(body) {
          for (const [name, obj] of Object.entries(body.nodes)) {
               this.addNode(name, obj.x, obj.y, obj.type, obj.radius || DEFAULT_NODE_SIZE, obj.locked, obj.color || this.color);
          }
     }
     // Initialize edges based on body data
     setupEdges(body) {
          for (const [headName, tailName, index, lineWidth] of body.edges) {
               const headNode = this.getNode(headName);
               const tailNode = this.getNode(tailName);
               if (headNode && tailNode) { headNode.attachEdge(tailNode, index, lineWidth); };
          }
     }

     // Method to move all nodes and their shadows by a given offset
     moveElements(x, y) {
          this.nodes.forEach((node) => {
               node.pos.add(x, y);
               node.startPos.add(x, y);

               //move shadow, might not be needed
               if (node.shadow) {
                    node.shadow.pos.add(x, y);
                    node.shadow.startPos.add(x, y);
               }
          });
     }
     
     //~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~GETTER FUNCTIONS~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     // Retrieve a node by its name
     getNode(name) { return this.nodes.find((node) => node.name === name) };
     
     // Retrieve a shadow node by its name
     getShadowNode(name) {
          const node = this.getNode(name);
          return node ? node.shadow : null;
     }

     // Get all shadow nodes
     getShadowNodes() { return this.nodes.map((node) => node.shadow).filter(Boolean) };

     // Get all edges, either normal or shadow edges
     getAllEdges(isShadow = false) {
          const allEdges = [];
          this.nodes.forEach((node) => {
               const edges = isShadow ? node.shadow?.edges : node.edges;
               if (edges) {
                    allEdges.push(...edges);
               }
          });
          return allEdges;
     }

     //~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~SETTERS~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     addNode(name, x, y, type, radius, locked, color) {
          this.nodes.push(
               new Node(name, x, y, type, radius, locked, color)
          )
     }
     addEdge(head, tail, index, lineWidth) {
          //console.log(head, tail, this.nodes[head], this.nodes[tail])
          //head.attachEdge(tail, index, lineWidth, false)
          this.getNode(head).attachEdge(this.getNode(tail), index, lineWidth, false)
     }
     addEdgeIndex(head, tail, index, lineWidth) {
          this.nodes[head].attachEdge(this.nodes[tail], index, lineWidth, false)
     }
     setColor(color) {
          this.color = color
          customForEach(this.nodes, (node) => { node.color = color })
     }
          
     //~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~MANAGE NODES~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

     // Activate the first and last nodes to start the edge spreading process
     activateNodes() {
          if (this.nodes.length > 0) {
               const firstNode = this.nodes[0];
               const lastNode = this.nodes[this.nodes.length - 1];

               firstNode.activated = true;
               lastNode.activated = true;

               if (firstNode.shadow) firstNode.shadow.activated = true;
               if (lastNode.shadow) lastNode.shadow.activated = true;
          }
     }

     // Update nodes by spreading activation through edges
     updateNodes() {
          if (this.isGameRunning) {
               this.exploreEdges(this.spread, false);
               if (!this.exploreEdges(this.shadowSpread, true)) {
                    //If shadows are not fully explored, schedule the next update
                    ee.addEvent(50, { actor: this, type: 'updateNodes' });
               }
          }
     }

     // Explore edges to spread activation
     exploreEdges(change, isShadow) {
          let currentDepthEdgesExplored = true;
          let allEdgesChecked = true;
          const edgeIndex = isShadow ? this.shadowEdgeIndex : this.edgeIndex;

          const allEdges = this.getAllEdges(isShadow);
          //returns either all activated nodes or all shadow activated nodes
          const activatedNodes = new Set(
               this.nodes.filter((node) => node.activated).map((node) => (isShadow ? node.shadow : node)).filter(Boolean)
          );

          allEdges.forEach((edge) => {
               //if edge's index is currently being explored and it's head is activated, add to its fraction
               if (edge.index === edgeIndex && activatedNodes.has(edge.head)) {
                    edge.fraction = Math.min(1.0, edge.fraction + change);
                    if (edge.fraction === 1.0) {
                         edge.tail.activated = true;
                    }
               }

               //if current edge index isn't fully activated 
               if (edge.index === edgeIndex && edge.fraction < 1.0) {
                    currentDepthEdgesExplored = false;
               }

               //if there exists some edge that isn't fully activated 
               if (edge.fraction < 1.0 || !edge.tail.activated) {
                    allEdgesChecked = false;
               }
          });

          //if current index has been fully explored, increment index by 1
          if (currentDepthEdgesExplored) {
               if (isShadow) {
                    this.shadowEdgeIndex += 1;
               } else {
                    this.edgeIndex += 1;
               }
          }

          return allEdgesChecked;
     }



     //~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~UPDATES~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

     // Main update method called each frame
     update(ctx, isGameRunning) {
          this.isGameRunning = isGameRunning;
          this.updateFigure();
          this.render(ctx);
     }

     // Update the figure by updating nodes and edges
     updateFigure() {
          this.nodes.forEach((node) => {
               node.update();
               node.shadow?.update();

               node.edges.forEach((edge) => {
                    edge.update();
                    edge.shadow?.update();
               });
          });
          if (this.state === 'idle') { this.updateShadows() };
     }

     // Update shadow positions based on light source
     updateShadows() {
          this.nodes.forEach((node) => {
               const shadow = node.shadow;
               if (shadow) {
                    //move shadow away from sun
                    const direction = Vector.getNormalizedDirection(node.pos, g_sunPos);
                    const distance = node.pos.distance(g_sunPos);
                    const shadowLength = Math.min(c_SHADOW_DISTANCE / distance, node.radius);

                    shadow.edges.forEach((edge) => { edge.lineWidth = shadowLength; });
                    shadow.radius = shadowLength / 8;

                    shadow.pos.x = node.pos.x - direction.x * shadowLength;
                    shadow.pos.y = node.pos.y - direction.y * shadowLength;
               }
          });
     }

     // Render the puppet
     render(ctx) {
          this.renderByIndex(ctx, true, 'black');
          this.renderByIndex(ctx, false, this.color);
     }

     // Render nodes and edges, either shadows or normal
     renderByIndex(ctx, isShadow, color) {
          const allEdges = this.getAllEdges(isShadow);

          if (!isShadow) {
               const itemsToRender = [...allEdges, ...this.nodes];
               itemsToRender.forEach((item) => { item.render(ctx, color) });
          } else {
               //if shadow, render the shadow edges and then the nodes as black
               allEdges.forEach((edge) => { edge.render(ctx, 'black'); });
               this.nodes.forEach((node) => {
                    if (node.shadow) {
                         node.shadow.radius = node.radius;
                         node.shadow.render(ctx, 'black');
                    }
               });
          }
     }

     // Handle events triggered by the event engine
     trigger(event) {
          if (this.putToRest) return;
          if (event.type === 'updateNodes') {
               //update fractions and activations
               this.updateNodes();
          } else if (event.type === 'startNode') {
               //start activating nodes
               this.activateNodes();
          }
     }

     //Creates   a wave effect on nodes
     doTheWave(start, shakeHeight, shakeAmount) {
          this.startPosForShake = start;
          this.waveHarmony += shakeAmount;
          this.nodes.forEach((node) => {
               node.pos.y = node.startPos.y + Math.sin(this.startPosForShake + this.waveHarmony) * shakeHeight;
          });
     }

     // Clean up resources and remove events
     destroy() {
          this.nodes.forEach((node) => {
               node.putToRest = true;
               node.shadow.putToRest = true;

               ee.removeEvents(node.shadow);
               ee.removeEvents(node);

               node.shadow.destroy();
               node.destroy();
          });
          ee.removeEvents(this);

          this.nodes = [];
     }
}
