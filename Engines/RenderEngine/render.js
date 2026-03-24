//draw a line
function renderLine(ctx, x1, y1, x2, y2, lineWidth, color) {
     ctx.beginPath();
     ctx.strokeStyle = color || "black"
     ctx.lineWidth = lineWidth  || 0;
     
     ctx.moveTo(x1, y1);
     ctx.lineTo(x2, y2);
     ctx.stroke();
     ctx.closePath();
}

//draw a fraction of a line based on the value of the t variable 
function renderLineFraction(ctx, x1,y1,x2,y2, t, lineWidth, color) {
     ctx.beginPath();
     ctx.strokeStyle = "rgb(255, 192, 203)" || "black"
     ctx.lineWidth = lineWidth || 0;
     ctx.lineCap = "round"

     let deltaX = (x2 - x1) * t
     let deltaY = (y2 - y1) * t 

     if (c_DRAW_OUTLINE) {
          //give line a 1 px black outline
          renderLine(ctx, x1, y1, x1 + deltaX, y1 + deltaY, lineWidth + 2, "black")
          renderLine(ctx, x1, y1, x1 + deltaX, y1 + deltaY, lineWidth, color)
     } else {
          renderLine(ctx, x1, y1, x1 + deltaX, y1 + deltaY, lineWidth, color)
     }
}

function renderCircle(ctx, x, y, radius, fillStyle, useGradient = true) {
     ctx.beginPath();

     if (fillStyle === "Black") {
          ctx.fillStyle = "Black"
     } else if (useGradient === false) {
          ctx.fillStyle = fillStyle
     }else{
          // Calculate the vector from the light source to the circle
          const dx =  g_sunPos.x - x;
          const dy =  g_sunPos.y - y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          // Normalize the vector
          const unitX = dx / distance;
          const unitY = dy / distance;

          // Calculate the shadow's end point
          const shadowEndX = x + unitX * radius * 1.5;
          const shadowEndY = y + unitY * radius * 1.5;

          // Create a radial gradient for the shadow
          const gradient = ctx.createRadialGradient(x, y, radius, shadowEndX, shadowEndY, radius);

          gradient.addColorStop(0, shadeRGB(fillStyle)); // Color at the center
          gradient.addColorStop(1, fillStyle); // Color at the edge
          //gradient.addColorStop(1, fillStyle); // Color at the edge

          ctx.fillStyle = gradient
     }
     //ctx.fillStyle = fillStyle
     if (c_DRAW_OUTLINE) {
          ctx.strokeStyle = "black"
          ctx.lineWidth = 2
     } else {
          ctx.strokeStyle = fillStyle
     }
     //ctx.lineWidth = 0
     ctx.arc(x, y, radius, 0, Math.PI * 2);
     ctx.fill();
     ctx.stroke();
     ctx.closePath();
}

function shadeRGB(rgbString, shadeFactor = 0.45) {
     // Extract the RGB values using a regular expression
     rgbString = rgbString.toLowerCase()
     //console.log(rgbString)
    const rgbMatch = rgbString.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);

     if (!rgbMatch) {
         console.log(rgbString)
        throw new Error("Invalid RGB string format.", rgbString);
    }

    // Parse the RGB values
    let [_, r, g, b] = rgbMatch;
    r = parseInt(r, 10);
    g = parseInt(g, 10);
    b = parseInt(b, 10);

    // Apply the shade factor
    r = Math.max(0, Math.min(255, Math.round(r * shadeFactor)));
    g = Math.max(0, Math.min(255, Math.round(g * shadeFactor)));
    b = Math.max(0, Math.min(255, Math.round(b * shadeFactor)));

    // Return the new RGB string
    return `rgb(${r}, ${g}, ${b})`;
}

function renderChromaticAberrationCircle(ctx, x, y, radius, fillStyle) {
  const colorOffset = radius; // Adjust this value for the amount of chromatic aberration

  // Render the circle with red channel
  renderCircle(ctx, x - colorOffset, y, radius, `rgba(255, 0, 0, 0.7)`);
  
  // Render the circle with green channel
  renderCircle(ctx, x, y - colorOffset, radius, `rgba(0, 255, 0, 0.7)`);
  
  // Render the circle with blue channel
  renderCircle(ctx, x + colorOffset, y, radius, `rgba(0, 0, 255, 0.7)`);
  
  // Render the main circle
  renderCircle(ctx, x, y, radius, fillStyle);
}