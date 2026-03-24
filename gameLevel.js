  function loadLevel1(level) {

       if (level === 1) {
               g_sunPos = new Vector(1024, -100);
               let color = "#448EE4"
               let figures = {
                    tree: { entity: new Tree(CANVAS_WIDTH / 2 - 245, 500, 75, 40, 7), isLadder: false },
                    sun: { entity: new Sun(CANVAS_WIDTH / 2 - 210, 425, "rgb(0, 128, 0)"), z: 0, background: false },

                    treeB: { entity: new Tree(CANVAS_WIDTH / 2 - 445, 500, 75, 40, 7), isLadder: false },
                    sunB: { entity: new Sun(CANVAS_WIDTH / 2 - 410, 425 , "rgb(0, 128, 0)"), z: 0, background: false },

                    tree2: { entity: new Tree(CANVAS_WIDTH / 2 + 180, 500, 75, 40, 7), isLadder: false },
                    sun2: { entity: new Sun(CANVAS_WIDTH / 2 + 215, 425, "rgb(0, 128, 0)"), z: 0, background: false },

                    tree2b: { entity: new Tree(CANVAS_WIDTH / 2 + 380, 500, 75, 40, 7), isLadder: false },
                    sun2b: { entity: new Sun(CANVAS_WIDTH / 2 + 415, 425, "rgb(0, 128, 0)"), z: 0, background: false },

               
                    flower1: { entity: new Flower(200, CANVAS_HEIGHT), z: 2, background: false },
                    flower2: { entity: new Flower(400, CANVAS_HEIGHT), z: 2, background: false },
                    flower4: { entity: new Flower(625, CANVAS_HEIGHT), z: 2, background: false },
                    flower5: { entity: new Flower(825, CANVAS_HEIGHT), z: 2, background: false },
                    
                    ladder: { entity: new Ladder(CANVAS_WIDTH / 2 - 50, 0, 100, 40, 20), isLadder: true },

                    star: { entity: new Star(CANVAS_WIDTH / 2 + 5, 175) },
                    
                    humanFront: {
                         entity: new Climber(new Vector(CANVAS_WIDTH / 2, 635), true, true), z: 1, background: false
                    },

               }
               return [color, figures]
       } else if (level === 2) {
            g_sunPos = new Vector(1024, 100);
               let color = "RGB(125, 188, 255)"
               let figures = {

                    mountains: { entity: new MountainB(), z: 6, background: false },

                    ladder: { entity: new Ladder(CANVAS_WIDTH / 2 - 50, 0, 100, 60, 14), isLadder: true },

                    star: { entity: new Star(CANVAS_WIDTH / 2 + 5, 175) },

                    humanFront: {
                         entity: new Climber(new Vector(CANVAS_WIDTH / 2, 635), true, true), z: 1, background: false
                    },
               }
               return [color, figures]
       } else if (level === 3) {
            g_sunPos = new Vector(1024, 300);
               let color = "RGB(165, 228, 255)"

               let figures = {
                    ladder2: { entity: new Ladder(200, 0, 100, 35, 23), isLadder: true  },
                    ladder: { entity: new Ladder(330, 0, 100, 60, 14), isLadder: true  },


                    ladder3: { entity: new Ladder(460, 250, 200, 20, 5), isLadder: true  },
                    ladder4: { entity: new Ladder(690, 150, 200, 30, 4), isLadder: true },

                                        star: { entity: new Star(CANVAS_WIDTH / 2 + 320, 215, 100, 40, 40) },
    
                    bird1: { entity: new Raven(-200,  150,  3, 3, false), z: 1, background: false, isLadder: false, isBird: true },
                    bird2: { entity: new Raven(-500,  300,  3, 3, false), z: 1, background: false, isLadder: false, isBird: true },
                    bird3: { entity: new Raven(-800,  450,  3, 3, false), z: 1, background: false, isLadder: false, isBird: true },


                    humanFront: {
                         entity: new Climber(new Vector(250, 565), true, true), z: 1, background: false
                    },
               }
                              
               return [color, figures]
       } else if (level === 4) {
            g_sunPos = new Vector(1024, 500);
               let color = "RGB(205, 255, 255)"

               let figures = {

                    ladder3: { entity: new Ladder(150, CANVAS_HEIGHT - 150, 150, 40, 5), isLadder: true  },
                    ladder4: { entity: new Ladder(330, CANVAS_HEIGHT - 200, 150, 30, 4), isLadder: true  },
                    ladder5: { entity: new Ladder(510, CANVAS_HEIGHT - 250, 150, 30, 4), isLadder: true  },
                    ladder6: { entity: new Ladder(690, CANVAS_HEIGHT - 660, 150, 50, 10), isLadder: true  },
                    ladder7: { entity: new Ladder(500, CANVAS_HEIGHT - 700, 150, 40, 3), isLadder: true  },
                    ladder8: { entity: new Ladder(310, CANVAS_HEIGHT - 640, 150, 40, 3), isLadder: true  },
                    ladder9: { entity: new Ladder(120, CANVAS_HEIGHT - 590, 150, 50, 5), isLadder: true  },
                    ladder10:{ entity: new Ladder(330, CANVAS_HEIGHT - 430, 250, 40, 3), isLadder: true  },

                                        
                    star: { entity: new Star(CANVAS_WIDTH / 2 + 10, 350, 100, 40, 40) },

                         
                    bird1: { entity: new Cloud(-1000,  25,  3, 3), z: 1, background: false },
                    bird2: { entity: new Cloud(-600,   40,  2, 2), z: 1, background: false },
                    bird3: { entity: new Cloud(-200,    0,  1, 1), z: 1, background: false },

                    humanFront: {
                         entity: new Climber(new Vector(250, 665), true, true), z: 1, background: false
                    },
               }

               return [color, figures]
       } else {
                        
            g_sunPos = new Vector(1024, 700);

               let color = "#F1E5AC"
               let figures = {
                    humanFront: {
                         entity: new Climber(new Vector(CANVAS_WIDTH/2, CANVAS_HEIGHT/2 + 100), true, true), z: 1, background: false
                    },
                                        
                    star: { entity: new Star(50, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    starX: { entity: new Star(150, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star2: { entity: new Star(250, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star3: { entity: new Star(350, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star4: { entity: new Star(450, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star5: { entity: new Star(550, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star6: { entity: new Star(650, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star7: { entity: new Star(750, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star8: { entity: new Star(850, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star9: { entity: new Star(950, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star0: { entity: new Star(1050, CANVAS_HEIGHT - 100, 100, 40, 40) },

               }

               return [color, figures]
          }

  }
       
  
function loadLevel2(level) {
      bodyPartSelected1 = 0;
      bodyPartSelected2 = 0;
     
     if (level === 1) {
                              g_sunPos = new Vector(1024, -100);

               let color = "#448EE4"
               let figures = {
                     treeB: { entity: new Tree(CANVAS_WIDTH / 2 - 445, 500, 75, 40, 7), isLadder: false },
                    sunB: { entity: new Sun(CANVAS_WIDTH / 2 - 410, 425, "rgb(0, 128, 0)"), z: 0, background: false },

                    tree2b: { entity: new Tree(CANVAS_WIDTH / 2 + 380, 500, 75, 40, 7), isLadder: false },
                    sun2b: { entity: new Sun(CANVAS_WIDTH / 2 + 415, 425, "rgb(0, 128, 0)"), z: 0, background: false },

               
                    flower1: { entity: new Flower(200, CANVAS_HEIGHT), z: 2, background: false },
                    flower2: { entity: new Flower(400, CANVAS_HEIGHT), z: 2, background: false },
                    flower4: { entity: new Flower(625, CANVAS_HEIGHT), z: 2, background: false },
                    flower5: { entity: new Flower(825, CANVAS_HEIGHT), z: 2, background: false },
                    
                    ladder: { entity: new Ladder(CANVAS_WIDTH / 2 - 245, 0, 100, 40, 20), z: 10, isLadder: true },
                    ladderB: { entity: new Ladder(CANVAS_WIDTH / 2 + 180, 0, 100, 40, 20), z: 10, isLadder: true },

                    star1: { entity: new Star(CANVAS_WIDTH / 2 - 195, 200), z:98 },
                    star2: { entity: new Star(CANVAS_WIDTH / 2 + 230, 200), z:98 },

                    tree3b: { entity: new Tree(CANVAS_WIDTH / 2 - 35, 500, 75, 40, 7), isLadder: false },
                    sun3b: { entity: new Sun(CANVAS_WIDTH / 2  - 0, 425, "rgb(0, 128, 0)"), z: 0, background: false },

               
                    
                    humanFront1: {
                         entity: new Climber(new Vector(CANVAS_WIDTH / 2 - 195, 635), true, true), z: 99, background: false
                    },
                    humanFront2: {
                         entity: new Climber(new Vector(CANVAS_WIDTH / 2 + 230, 635), false, true), z: 99, background: false
                    },

               }
               return [color, figures]
     } else if (level === 2) {
                         g_sunPos = new Vector(1024, 200);

               let color = "RGB(125, 188, 255)"
               let figures = {

                    sunB: { entity: new Sun(CANVAS_WIDTH, 0, "rgb(255, 255, 0)"), z: 0, background: false },


                    mountains: { entity: new MountainB(), z: 6, background: false },

                    ladder1: { entity: new Ladder(CANVAS_WIDTH / 2 - 275, 0, 75, 20, 40), z: 10, isLadder: true },
                    ladder2: { entity: new Ladder(CANVAS_WIDTH / 2 + 275, 0, 75, 60, 20), z: 10, isLadder: true },

                    star1: { entity: new Star(CANVAS_WIDTH / 2 - 240, 400), z:98 },
                    star2: { entity: new Star(CANVAS_WIDTH / 2 + 310, 200), z:98 },


                    humanFront1: {
                         entity: new Climber(new Vector(CANVAS_WIDTH / 2 - 230, 635 - 80), true, true), z: 99, background: false
                    },
                    
                    humanFront2: {
                         entity: new Climber(new Vector(CANVAS_WIDTH / 2 + 320, 635 - 20), false, true), z: 99, background: false
                    },
               }
               return [color, figures]
     } else if (level === 3) {
                         g_sunPos = new Vector(1024, 500);

               let color = "RGB(165, 228, 255)"

               let figures = {
                    ladder1: { entity: new Ladder(450, 50, 100, 35,9), z: 10, isLadder: true  },
                    ladder2: { entity: new Ladder(200, 300, 100, 35, 5), z: 10, isLadder: true  },


                    ladder3: { entity: new Ladder(650, 600, 100, 35, 5), z: 10, isLadder: true  },
                    ladder4: { entity: new Ladder(900, 350, 100, 35, 9), z: 10, isLadder: true },

                         
                    bird1: { entity: new Raven(-500,  250,  3, 3, false), z: 5, background: false, isLadder: true, isBird: true },
    
                    star1: { entity: new Star(CANVAS_WIDTH / 2 - 10, 150), z:98 },
                    star2: { entity: new Star(CANVAS_WIDTH / 2 + 440, 450), z:98 },


                    humanFront1: {
                         entity: new Climber(new Vector(CANVAS_WIDTH / 2 - 250, 400), true, true), z: 99, background: false
                    },
                    
                    humanFront2: {
                         entity: new Climber(new Vector(CANVAS_WIDTH / 2 + 200, 635 + 0), false, true), z: 99, background: false
                    },
               }
                              
               return [color, figures]
     } else if (level === 4) {
                         g_sunPos = new Vector(1024, 800);

               let color = "RGB(205, 255, 255)"

               let figures = {

                    ladder3: { entity: new Ladder(130, CANVAS_HEIGHT - 200, 100, 30, 6), z: 10, isLadder: true  },
                    ladder4: { entity: new Ladder(130, 250, 100, 30, 6), z: 10, isLadder: true  },

                                        
                    star1: { entity: new Star(CANVAS_WIDTH  - 100, 150), z:98 },
                    star2: { entity: new Star(CANVAS_WIDTH - 100, 550), z:98 },

                         
                    //bird1: { entity: new ReverseRaven(1800, 500, 3, 3), z: 1, background: false, isLadder: true, isBird: true },
                    
                    bird2: { entity: new Raven(-200,  150,  3, 3, false), z: 5, background: false, isLadder: true, isBird: true },
                    bird3: { entity: new Raven(-200,  450,  3, 3, false), z: 5, background: false, isLadder: true, isBird: true },

                    humanFront1: {
                         entity: new Climber(new Vector(CANVAS_WIDTH / 2 - 325, 300), true, true), z: 99, background: false
                    },
                    
                    humanFront2: {
                         entity: new Climber(new Vector(CANVAS_WIDTH / 2 - 325, 600 + 0), false, true), z: 99, background: false
                    },
               }

               return [color, figures]
     } else if (level === 5) {
               g_sunPos = new Vector(1024, 1100);

               let color = "RGB(205, 255, 255)"

               let figures = {

                    ladder3: { entity: new Ladder(130, CANVAS_HEIGHT - 200, 100, 30, 6), z: 10, isLadder: true  },
                    ladder4: { entity: new Ladder(CANVAS_WIDTH - 230, CANVAS_HEIGHT - 200, 100, 30, 6), z: 10, isLadder: true  },
                    ladder5: { entity: new Ladder(CANVAS_WIDTH/2 - 55, 150, 100, 30, 6), z: 10, isLadder: true  },

                    star1: { entity: new Star(CANVAS_WIDTH/2, 200), z:98 },
                    star2: { entity: new Star(CANVAS_WIDTH/2, 200), z:98 },
                    
                    humanFront1: {
                         entity: new Climber(new Vector(CANVAS_WIDTH / 2 - 325, 600), true, true), z: 99, background: false
                    },
                    
                    humanFront2: {
                         entity: new Climber(new Vector(CANVAS_WIDTH / 2 + 325, 600 + 0), false, true), z: 99, background: false
                    },
               }
               for (var i = 0; i < 3; i++){
                    for (var j = 0; j < 8; j++) {

                         let bString = "neobird" + i + "_" + j
                         figures[bString] = { entity: new Raven(-100 - (i * 400), 100 + j * 75, 3, 3, false), z: 5, background: false, isLadder: true, isBird: true }
                         let bString2 = "neobirdReverse" + i + "_" + j
                         figures[bString2] = { entity: new Raven(1150 + (i * 400), 100 + j * 75, 3, 3, true), z: 5, background: false, isLadder: true, isBird: true }

                    }
               }

               return [color, figures]
          } else {
               let color = "#F1E5AC"
               let figures = {
                    humanFront1: {
                         entity: new Climber(new Vector(CANVAS_WIDTH / 2 - 325, 600), true, true), z: 1, background: false
                    },
                    
                    humanFront2: {
                         entity: new Climber(new Vector(CANVAS_WIDTH / 2 + 325, 600 + 0), false, true), z: 1, background: false
                    },
                                        
                    star: { entity: new Star(50, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star1: { entity: new Star(150, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star2: { entity: new Star(250, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star3: { entity: new Star(350, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star4: { entity: new Star(450, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star5: { entity: new Star(550, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star6: { entity: new Star(650, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star7: { entity: new Star(750, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star8: { entity: new Star(850, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star9: { entity: new Star(950, CANVAS_HEIGHT - 100, 100, 40, 40) },
                    star0: { entity: new Star(1050, CANVAS_HEIGHT - 100, 100, 40, 40) },

               }

               return [color, figures]
          }
}
     

function loadLevelMenu() {
     let color = "#448EE4"
     let figures = {
          ladder0: { entity: new Ladder(-65, 0, 100, 20, 40), isLadder: true },
          ladder1: { entity: new Ladder(85, 0,  100, 30, 30), isLadder: true },
          ladder2: { entity: new Ladder(235, 0, 100, 40, 20), isLadder: true },
          ladder3: { entity: new Ladder(385, 0, 100, 50, 16), isLadder: true },
          ladder4: { entity: new Ladder(535, 0, 100, 50, 16), isLadder: true },
          ladder5: { entity: new Ladder(685, 0, 100, 40, 20), isLadder: true },
          ladder6: { entity: new Ladder(835, 0, 100, 30, 30), isLadder: true },
          ladder7: { entity: new Ladder(985, 0, 100, 20, 40), isLadder: true },

          

     }
     return [color, figures]
}





  function loadLevel3(level, isPlayerOne) {
     console.log(level, isPlayerOne)
       if (level === 1) {
               g_sunPos = new Vector(1024, -100);
            let color = "#448EE4"

            let playerXPosition = CANVAS_WIDTH / 2 - 300
            if (isPlayerOne === false) {
                    playerXPosition = CANVAS_WIDTH / 2 + 300
            }
               let figures = {
                    tree: { entity: new Tree(CANVAS_WIDTH / 2 - 245, 500, 75, 40, 7), isLadder: false },
                    sun: { entity: new Sun(CANVAS_WIDTH / 2 - 210, 425, "rgb(0, 128, 0)"), z: 0, background: false },

                    treeB: { entity: new Tree(CANVAS_WIDTH / 2 - 445, 500, 75, 40, 7), isLadder: false },
                    sunB: { entity: new Sun(CANVAS_WIDTH / 2 - 410, 425 , "rgb(0, 128, 0)"), z: 0, background: false },

                    tree2: { entity: new Tree(CANVAS_WIDTH / 2 + 180, 500, 75, 40, 7), isLadder: false },
                    sun2: { entity: new Sun(CANVAS_WIDTH / 2 + 215, 425, "rgb(0, 128, 0)"), z: 0, background: false },

                    tree2b: { entity: new Tree(CANVAS_WIDTH / 2 + 380, 500, 75, 40, 7), isLadder: false },
                    sun2b: { entity: new Sun(CANVAS_WIDTH / 2 + 415, 425, "rgb(0, 128, 0)"), z: 0, background: false },

               
                    flower1: { entity: new Flower(200, CANVAS_HEIGHT), z: 2, background: false },
                    flower2: { entity: new Flower(400, CANVAS_HEIGHT), z: 2, background: false },
                    flower4: { entity: new Flower(625, CANVAS_HEIGHT), z: 2, background: false },
                    flower5: { entity: new Flower(825, CANVAS_HEIGHT), z: 2, background: false },
                    
                    ladder1: { entity: new Ladder(CANVAS_WIDTH / 2 - 350, 0, 100, 30, 30), isLadder: true },
                    ladder2: { entity: new Ladder(CANVAS_WIDTH / 2 + 250, 0, 100, 30, 30), isLadder: true },

                    star1: { entity: new Star(CANVAS_WIDTH / 2 - 300, 250) },
                    star2: { entity: new Star(CANVAS_WIDTH / 2 + 300, 250) },

                    
                    humanFront1: {
                         entity: new Climber(new Vector(playerXPosition, 635), true, true), z: 1, background: false
                    },

               }
            console.log(color, figures)
               return [color, figures]
       } else if (level === 2) {
          g_sunPos = new Vector(1024, 100);
          let color = "RGB(125, 188, 255)"
            
          let playerXPosition = CANVAS_WIDTH / 2 - 300
          if (isPlayerOne === false) {
               playerXPosition = CANVAS_WIDTH / 2 + 300
          }

          let figures = {
               ladder1: { entity: new Ladder(60, 0, 100,  50, 16), isLadder: true },
               ladder2: { entity: new Ladder(160, 0, 100, 50, 16), isLadder: true },
               ladder3: { entity: new Ladder(260, 0, 100, 50, 16), isLadder: true },
               ladder4: { entity: new Ladder(360, 0, 100, 50, 16), isLadder: true },
               ladder5: { entity: new Ladder(460, 0, 100, 50, 16), isLadder: true },
               ladder6: { entity: new Ladder(560, 0, 100, 50, 16), isLadder: true },
               ladder7: { entity: new Ladder(660, 0, 100, 50, 16), isLadder: true },
               ladder8: { entity: new Ladder(760, 0, 100, 50, 16), isLadder: true },
               ladder9: { entity: new Ladder(860, 0, 100, 50, 16), isLadder: true },

               star1: { entity: new Star(CANVAS_WIDTH/2, 300) },
               star2: { entity: new Star(CANVAS_WIDTH/2, 300) },
               humanFront1: {
                    entity: new Climber(new Vector(playerXPosition, 635), true, true), z: 1, background: false
               },
          }
            console.log(color, figures)
          return [color, figures]
       } else if (level === 3) {
            
          let playerXPosition = CANVAS_WIDTH / 2 - 300
          if (isPlayerOne === false) {
               playerXPosition = CANVAS_WIDTH / 2 + 300
          }
            
            g_sunPos = new Vector(1024, 300);
               let color = "RGB(165, 228, 255)"

               let figures = {
                    ladder1: { entity: new Ladder(150, 500, 100, 35, 7), isLadder: true  },
                    ladder2: { entity: new Ladder(295, 360, 100, 35, 7), isLadder: true  },
                    ladder3: { entity: new Ladder(450, 115, 100, 35, 10), isLadder: true },
                    
                    ladder1a: { entity: new Ladder(750, 500, 100, 35, 7), isLadder: true  },
                    ladder2a: { entity: new Ladder(605, 360, 100, 35, 7), isLadder: true  },

                                        
                    star1: { entity: new Star(CANVAS_WIDTH / 2 - 10, 205, 100, 40, 40) },
                    star2: { entity: new Star(CANVAS_WIDTH / 2 - 10, 205, 100, 40, 40) },

        
                    humanFront1: {
                         entity: new Climber(new Vector(playerXPosition, 565), true, true), z: 1, background: false
                    },
               }
                              
               return [color, figures]
       } else {
          g_sunPos = new Vector(1024, 500);
          let color = "pink"

          let playerXPosition = CANVAS_WIDTH / 2 - 300
          if (isPlayerOne === false) { playerXPosition = CANVAS_WIDTH / 2 + 300 }
            
          let figures = {
               ladder1: { entity: new Ladder(150, 500, 100, 35, 7), isLadder: true  },
               ladder2: { entity: new Ladder(295, 360, 100, 35, 7), isLadder: true  },
               ladder3: { entity: new Ladder(450, 115, 100, 35, 10), isLadder: true },
               
               ladder1a: { entity: new Ladder(750, 500, 100, 35, 7), isLadder: true  },
               ladder2a: { entity: new Ladder(605, 360, 100, 35, 7), isLadder: true  },
                                   
               star1: { entity: new Star(CANVAS_WIDTH / 2 - 10, 205, 100, 40, 40) },
               star2: { entity: new Star(CANVAS_WIDTH / 2 - 10, 205, 100, 40, 40) },

               humanFront1: {
                    entity: new Climber(new Vector(playerXPosition, 565), true, true), z: 1, background: false
               },
          }
                         
          return [color, figures]
            
       }

  }
       