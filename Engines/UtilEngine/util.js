function customForEach(arr, arrowFunction) {
          arr.forEach((element) => arrowFunction(element))
}
function recreateArrowFunction(arrowFunction, argument){
     return () => arrowFunction(argument);
};

function customObjectForEach(obj, arrowFunction) {
     for (let key in obj) {
          if (obj.hasOwnProperty(key)) {
               arrowFunction(key, obj[key]);
          }
     }
}

function customObjectForEachAndFilter(obj, filter, arrowFunction) {
     if (filter) { obj = Object.filter(obj, filter) }
     for (let key in obj) {
          if (obj.hasOwnProperty(key)) {
               arrowFunction(key, obj[key]);
          }
     }
}

function removeNulls(array) {
     return array.filter(Boolean)//removes false, "", null, undefined, 0, etc.
}

//keep value between mix and max 
function constrain(value, min, max) {
     return Math.min(Math.max(value, min), max);
}

// * Maps a value from one range to another.
function map(value, start1, stop1, start2, stop2) {
     // Ensure the value is within the current range
     const constrainedValue = constrain(value, start1, stop1);

     // Map the constrained value to the target range
     const mappedValue = ((constrainedValue - start1) / (stop1 - start1)) * (stop2 - start2) + start2;

     return mappedValue;
}

//allows objects to be filtered like arrays
//ex Object.filter(this.figures, figure => figure.background === false)
Object.filter = (obj, predicate) => 
    Object.keys(obj)
          .filter( key => predicate(obj[key]) )
          .reduce((res, key) => (res[key] = obj[key], res), {});

function noise(x, y) {
  const n = x + y * 57;
  const nn = (n << 13) ^ n;
  return (1.0 - ((nn * (nn * nn * 15731 + 789221) + 1376312589) & 0x7fffffff) / 1073741824.0);
}

const clamp = (val, min, max) => Math.min(Math.max(val, min), max)

function deleteAllProperties(obj) {
    for (const prop in obj) {
        if (obj.hasOwnProperty(prop)) {
            delete obj[prop];
        }
    }
}
          
// Initialize the Audio Context
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

// Function to play a sound with a randomly modified pitch
function playSound(url) {
  // Create an AudioBufferSourceNode
    const source = audioContext.createBufferSource();

  // Fetch and decode the audio file
  fetch(url)
    .then(response => response.arrayBuffer())
    .then(buffer => audioContext.decodeAudioData(buffer))
    .then(decodedData => {
      // Set the buffer for the AudioBufferSourceNode
      source.buffer = decodedData;

      // Random pitch shift between -0.5 and 0.5
      const pitchShift = Math.random() - 0.5;

      // Create an AudioBufferSourceNode with a custom pitch shifter
      const pitchShifterNode = audioContext.createBufferSource();
      pitchShifterNode.buffer = source.buffer;
      pitchShifterNode.detune.value = pitchShift * 100; // Adjust the detune value for pitch shift

      // Connect nodes
      pitchShifterNode.connect(audioContext.destination);

      // Start playing the sound
      pitchShifterNode.start();

      // Stop the sound and disconnect nodes after it finishes playing
      pitchShifterNode.onended = () => {
        pitchShifterNode.stop();
        pitchShifterNode.disconnect();
        source.disconnect();
      };
    })
    .catch(error => console.error('Error loading or playing sound:', error));
  
}

function playSoundWav(url) {
    var jump_sound = new Audio(url);
    jump_sound.play();

    jump_sound.onended = function(){
        this.currentSrc = null;
        this.src = "";
        this.srcObject = null;
        this.remove();
    };
}

const soundPool = {}; // Store a pool of audio elements
const maxSimultaneousSounds = 3; // Adjust this to fit your needs

function playSound2(soundId) {
    if (!soundPool[soundId]) {
        soundPool[soundId] = []; // Create a sound pool for this sound
    }

    const audioElements = soundPool[soundId];
    
    // Stop the oldest sound if too many are playing
    if (audioElements.length >= maxSimultaneousSounds) {
        const oldest = audioElements.shift(); // Remove the first sound from the pool
        oldest.pause();
        oldest.currentTime = 0;
    }

    const originalSound = document.getElementById(soundId);
    if (!originalSound) return;

    const newAudio = new Audio(originalSound.src);
    newAudio.volume = originalSound.volume;
    
    audioElements.push(newAudio); // Add new sound to the pool

    newAudio.play().catch(error => console.warn("Audio play blocked:", error));
    
    newAudio.onended = () => {
        // Remove finished sounds from the pool
        const index = audioElements.indexOf(newAudio);
        if (index !== -1) {
            audioElements.splice(index, 1);
        }
    };
}



// Helper function
function lineCircleOverlap(lineStart, lineEnd, circleCenter, circleRadius) {
     const x1 = lineStart.x;
     const y1 = lineStart.y;
     const x2 = lineEnd.x;
     const y2 = lineEnd.y;
     const cx = circleCenter.x;
     const cy = circleCenter.y;
     const r = circleRadius;

     // Line segment vector
     const dx = x2 - x1;
     const dy = y2 - y1;

     // Vector from line start to circle center
     const fx = cx - x1;
     const fy = cy - y1;

     // Calculate the projection of the circle center onto the line
     const t = (fx * dx + fy * dy) / (dx * dx + dy * dy);

     let closestX, closestY;
     if (t < 0) {
          // Closest point is at the start of the segment
          closestX = x1;
          closestY = y1;
     } else if (t > 1) {
          // Closest point is at the end of the segment
          closestX = x2;
          closestY = y2;
     } else {
          // Closest point is within the segment
          closestX = x1 + t * dx;
          closestY = y1 + t * dy;
     }

     // Distance from circle center to closest point
     const distance = Math.hypot(cx - closestX, cy - closestY);

     return distance <= r;
}

function removeUndefined(obj, seen = new Set()) {
    if (obj === null || typeof obj !== 'object') return obj;

    if (seen.has(obj)) {
        return '[Circular]'; // or null, or just skip
    }

    seen.add(obj);

    if (Array.isArray(obj)) {
        return obj.map(item => removeUndefined(item, seen));
    }

    const cleaned = {};
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            const value = obj[key];
            if (value !== undefined) {
                cleaned[key] = removeUndefined(value, seen);
            }
        }
    }

    seen.delete(obj); // important: allow object to appear again in another branch
    return cleaned;
}
/*
function lineCircleOverlap(lineStart, lineEnd, circleCenter, circleRadius) {
    // Extract coordinates
    const x1 = lineStart.x;
    const y1 = lineStart.y;
    const x2 = lineEnd.x;
    const y2 = lineEnd.y;
    const cx = circleCenter.x;
    const cy = circleCenter.y;
    const r = circleRadius;

    // Calculate the A, B, and C coefficients for the line equation Ax + By + C = 0
    const A = y2 - y1;
    const B = x1 - x2;
    const C = x2 * y1 - x1 * y2;

    // Calculate the distance from the circle center to the line
    const dist = Math.abs(A * cx + B * cy + C) / Math.sqrt(A * A + B * B);

    // Check if the distance is less than or equal to the radius
    if (dist <= r) {
        // The line might intersect the circle, but we also need to check if the intersection is within the line segment
        const t1 = ((cx - x1) * (x2 - x1) + (cy - y1) * (y2 - y1)) / ((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
        const t2 = ((cx - x2) * (x1 - x2) + (cy - y2) * (y1 - y2)) / ((x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2));
        
        // If t1 or t2 is between 0 and 1, the segment intersects the circle
        if (t1 >= 0 && t1 <= 1 || t2 >= 0 && t2 <= 1) {
            return true; // There is an overlap
        }
    }
    
    return false; // No overlap
}
    */