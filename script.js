//classes
/** section end **/

//global variables
/** section end **/

//functions
function resizeCanvas(){
  const ratioWidth = 3; 
  const ratioHeight = 4;
  const longestSideScreenRatio = 0.83;
  const canvasAspectRatio = ratioWidth / ratioHeight;
  const windowAspectRatio = window.innerWidth / window.innerHeight;
  let canvasWidth = 0; 
  let canvasHeight = 0;

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if(windowAspectRatio > canvasAspectRatio){
    canvasHeight = window.innerHeight * longestSideScreenRatio;
    canvasWidth = (canvasHeight / ratioHeight) * ratioWidth;
  } else {
    canvasWidth = window.innerWidth * longestSideScreenRatio;
    canvasHeight = (canvasWidth / ratioWidth) * ratioHeight;
  }

  //set canvas DOM height & width
  canvas.style.width = `${canvasWidth}px`;
  canvas.style.height = `${canvasHeight}px`;

  //set canvas resolution height & width
  const scale = 5;
  canvas.width = canvasWidth * scale;
  canvas.height = canvasHeight * scale;
  ctx.scale(scale, scale);
}

function draw(){}

function render(){
  resizeCanvas();
  draw();
}

//...initial render
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
render();
/** section end **/

//eventListeners

//...resize eventListener
window.addEventListener("resize", ()=>{
  render();
});
/** section end **/
