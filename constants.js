let initialSpeed = 1;
let humanSpeedBuffer = 8;
let humanStepDelay = 5;
let humanAnimationStepAmount = 15;

let c_DRAW_OUTLINE = true;

const DEFAULT_SPREAD = 0.35;
const DEFAULT_SHADOW_SPREAD = 0.25;

let c_spreadEdges = 0.35// 0.14;
let c_spreadShadowEdges = 0.25
let c_witherEdges = -0.015;

let nodeSize = 10
let c_lineSize = 14;

let c_sissyNodeSize = nodeSize - 3
let c_sissyEdgeSize = c_lineSize - 9

let c_ravenNodeSize = nodeSize - 3;
let c_ravenEdgeSize = c_lineSize - 8
          
let c_EDGE_OF_WORLD = 2200
let c_EDGE_OF_WORLD_LEFT = -500

const c_MAX_SPEED = 100;
const c_MIN_SPEED = 1;

//to do list
//do check for activated node in super

let c_SHADOW_DISTANCE = 20000;


const color_sun = "RGB(253, 184, 19)"
const color_ground_dirt = "RGB(160, 82, 45)"
const color_ground_grass = "RGB(50, 180, 50)"
const color_mountain = "RGB(70, 130, 180)"
const color_person = "RGB(320, 320, 320)"