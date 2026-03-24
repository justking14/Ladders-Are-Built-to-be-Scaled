function isAdjacent(firstPos, secondPos, numLines) {
     //return true is nodes are 1 apart or are the first and last node
     return Math.abs(firstPos - secondPos) <= 1 || Math.abs(firstPos - secondPos) === numLines - 1;
}

function canConnect(firstVert, secondVert, numLines) {
     if (firstVert.segmentPosition === 0 && secondVert.segmentPosition === 1) {
          //connect center to the first outer layer
          return true

     } else if (isAdjacent(firstVert.linePosition, secondVert.linePosition, numLines)) {
          //if first and second are neighbors
          //check if they're in the same segment or are one apart 
          return firstVert.segmentPosition === secondVert.segmentPosition ||
                   Math.abs(firstVert.segmentPosition - secondVert.segmentPosition) === 1;
     }
     return false 
}

function createCircleBody(name, parent, color, centerX, centerY, radius, numLines, numSegments) {
     const vertices = [];
     parent.centerX = centerX;
     parent.centerY = centerY;
     parent.name = name;
     parent.color = color
     
     for (let segmentPosition = 0; segmentPosition <= numSegments; segmentPosition++) {
          const segmentRadius = (radius * segmentPosition) / numSegments;
          if (segmentPosition === 0) {
               parent.addNode("boulder center", 0, 0, "none", nodeSize, false, color)
               parent.nodes[0].segment = 0
               vertices.push({ x: 0, y: 0, linePosition: 0, segmentPosition: 0 })
               continue;
          }
                    
          for (let linePosition = 0; linePosition < numLines; linePosition++){
               const angle = (Math.PI * 2 * linePosition) / numLines;

               const x = 0 + Math.cos(angle) * segmentRadius;//angle + 45
               const y = 0 + Math.sin(angle) * segmentRadius;//angle + 45
     
               vertices.push({ x: x, y: y, linePosition: linePosition, segmentPosition: segmentPosition })
               parent.addNode(name + linePosition, x, y, "none", nodeSize, false, color)
               parent.nodes[parent.nodes.length - 1].segment = segmentPosition
          }
     }

     //connect edges 
     for (let first = 0; first < vertices.length; first++) {
          for (let second = first + 1; second < vertices.length; second++) {
               if (canConnect(vertices[first],  vertices[second], numLines)) {
                    parent.addEdgeIndex(first, second)
               }
          }
     }

     //adjust nodes to circle's center
     for (let i = 0; i < parent.nodes.length; i++) {
          parent.nodes[i].pos.x += centerX;
          parent.nodes[i].pos.y += centerY

          parent.nodes[i].resetPos.x += centerX;
          parent.nodes[i].resetPos.y += centerY
     }

     return vertices
}


function createLineBody(name, parent, color,
     startX, startY, length, numberOfDots, isHorizontal = true) {

     let step = length / numberOfDots;
     for (let i = 0; i <= numberOfDots; i++) {
          let x = startX + (isHorizontal ? step * i : 0);
          let y = startY + (isHorizontal ? 0 : step * i);
          parent.addNode(name, x, y, "none", 7, false, color);
          if (i > 0) {
               parent.addEdgeIndex(parent.nodes.length - 1, parent.nodes.length - 2);
          }
     }
}


function LineBodyX(name, parent, color, startX, startY, length, numberOfDots) {
     console.log(name, parent)
     for (let i = 0; i <= numberOfDots; i++) {
          let x = length / numberOfDots      
          parent.addNode(name, startX + x * i, startY, "none", 7, false, color)
          if (i > 0) {
               parent.nodes[parent.nodes.length - 1].attachEdge(parent.nodes[parent.nodes.length - 2])
          }
     }
}

function LineBodyY(name, parent, color, startX, startY, length, numberOfDots) {
     console.log(name, parent)
     for (let i = 0; i <= numberOfDots; i++) {
          let y = length / numberOfDots      
          parent.addNode(name, startX, startY + y * i, "none", 7, false, color)
          if (i > 0) {
               parent.nodes[parent.nodes.length - 1].attachEdge(parent.nodes[parent.nodes.length - 2])
          }
     }
}

function createRectangleBody(name, parent, color, startX, startY, xLength, yLength, xDots, yDots) {
     let xDifference = xLength/xDots;
     let yDifference = yLength/yDots;

     //top line
     for (let i = 0; i <= xDots; i++) {
          let newX = startX + xDifference * i
          parent.addNode(name, newX, startY, "none", nodeSize, false, color)
          if (i > 0) {
               parent.nodes[parent.nodes.length - 2].attachEdge(parent.nodes[parent.nodes.length - 1])
          }
     }

     //right line
     for (let i = 1; i <= yDots; i++) {
          let newY = startY + yDifference * i
          parent.addNode(name, startX + xLength, newY, "none", nodeSize, false, color)
               
          parent.nodes[parent.nodes.length - 2].attachEdge(parent.nodes[parent.nodes.length - 1])
     }

     //bottomLine
     for (let i = 1; i <= xDots; i++) {
          let newX = startX + xLength - xDifference * i
          parent.addNode(name, newX, startY + yLength, "none", nodeSize, false, color)
          if (i > 0) {
               parent.nodes[parent.nodes.length - 1].attachEdge(parent.nodes[parent.nodes.length - 2])
          }
     }

     //left line
     for (let i = 1; i <= yDots; i++) {
          let newY = startY + yLength - yDifference * i
          parent.addNode(name, startX, newY, "none", nodeSize, false, color)
               
          parent.nodes[parent.nodes.length - 1].attachEdge(parent.nodes[parent.nodes.length - 2])
     }
}
