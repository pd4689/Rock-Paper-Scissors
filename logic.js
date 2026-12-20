function randomcolor(){
    const r= Math.floor(Math.random()*256);
    const g = Math.floor(Math.random()*256);
    const b = Math.floor(Math.random()*256);
    const t = Math.random();
    return `rgb(${r}, ${g}, ${b}, ${t+0.2})`;
}

function randomcolorw(){
    const r= Math.floor(Math.random()*256);
    const g = Math.floor(Math.random()*256);
    const b = Math.floor(Math.random()*256);
    return `rgb(${r}, ${g}, ${b})`;
}


let bgcolor= document.querySelector(".header");
let dialogue= document.querySelector(".dialogue");
let bordercolorl= document.querySelector('.choices #leftbutton img');
let bordercolorr= document.querySelector(".choices #rightbutton img");
let bordercolorm= document.querySelector(".choices #middlebutton img");
let wow = document.querySelector(".choices #middlebutton");
let wowwl = document.querySelector(".choices #leftbutton button");
let wowwm = document.querySelector(".choices #middlebutton button");
let wowwr = document.querySelector(".choices #rightbutton button");
let pyou = document.querySelector(".score #you p ");
let poppo = document.querySelector(".score #opponent p ");
let message = document.querySelector(".message p")


function changecolors(){
bgcolor.style.backgroundColor = randomcolor();
bgcolor.style.color = randomcolorw();
bgcolor.style.textDecoration = randomcolor() ;
dialogue.style.backgroundColor = randomcolor();
bordercolorl.style.borderColor = randomcolor();
bordercolorr.style.borderColor = randomcolor();
bordercolorm.style.borderColor = randomcolor();
dialogue.style.color= randomcolorw();
}

changecolors();
setInterval(changecolors, 1300);

wowwl.onmouseenter=()=>{
setInterval(clearInterval(changecolors));  
bordercolorl.style.borderColor= "black";

}
wowwm.onmouseenter=()=>{
setInterval(clearInterval(changecolors));  
bordercolorm.style.borderColor= "black";

}
wowwr.onmouseenter=()=>{
setInterval(clearInterval(changecolors));  
bordercolorr.style.borderColor= "black";

}

/** logic of the game **/
let userchoice =0;
let oppochoice=0;
let indx=0;
let userscore=0;
let opposcore =0;
let userwins = true;

/** userchoice & final decision */
wowwl.addEventListener("click", ()=>{
   userchoice = bordercolorl.getAttribute("id");
   oppochoice = opponentchoicemaker();
   if(userchoice === oppochoice){
    console.log("This is a draw");
     message.innerText = "This Was A Draw! Try Again!"
   }
   else if(oppochoice =="paper"){
    console.log("opponent wins");
    userwins = false;
   }
   else if(oppochoice == "scissors"){
    console.log("You win");
    userwins= true;
   }

   if(userwins == true && userchoice != oppochoice){
    pyou.innerText= `${userscore+1}`;
    userscore = userscore+1;
    message.innerText = "You Win! Opponent Chose Scissors"
   }
   if(userwins == false && userchoice != oppochoice){
    poppo.innerText= `${opposcore+1}`;
    opposcore = opposcore+1;
    message.innerText = "You Lose! Opponent Chose Paper! Try Again!"
   }
   console.log(userchoice);
   console.log(oppochoice);
} )
wowwm.addEventListener("click", ()=>{
   userchoice = bordercolorm.getAttribute("id"); 
   oppochoice = opponentchoicemaker();
   if(userchoice === oppochoice){
    console.log("This is a draw");
     message.innerText = "This Was A Draw! Try Again!"
   }
   else if(oppochoice =="scissors"){
    console.log("opponent wins");
    userwins = false;
   }
   else if(oppochoice =="rock"){
    console.log("You win");
    userwins = true;
   }

   if(userwins == true && userchoice != oppochoice){
    pyou.innerText= `${userscore+1}`;
    userscore = userscore+1;
     message.innerText = "You Win! Opponent Chose Rock"
   }
   if(userwins == false && userchoice != oppochoice){
    poppo.innerText= `${opposcore+1}`;
    opposcore = opposcore+1;
     message.innerText = "You Lose! Opponent Chose Scissors! Try Again!"
   }
   console.log(userchoice);
   console.log(oppochoice);
} )
wowwr.addEventListener("click", ()=>{
   userchoice = bordercolorr.getAttribute("id");
   oppochoice = opponentchoicemaker();
   if(userchoice === oppochoice){
    console.log("This is a draw");
     message.innerText = "This Was A Draw! Try Again!"
   }
   else if(oppochoice =="rock"){
    console.log("opponent wins");
    userwins = false;
   }
   else if(oppochoice == "paper"){
    console.log("You win")
    userwins = true;
   }
   if(userwins == true && userchoice != oppochoice){
    pyou.innerText= `${userscore+1}`;
    userscore = userscore+1;
     message.innerText = "You Win! Opponent Chose Paper"
   }
   if(userwins == false && userchoice != oppochoice){
    poppo.innerText= `${opposcore+1}`;
    opposcore = opposcore+1;
     message.innerText = "You Lose! Opponent Chose Rock! Try Again!"
   }
   console.log(userchoice);
   console.log(oppochoice); 
} )

/** opponentchoice */
function opponentchoicemaker(){
const paths = ["rock", "paper", "scissors"];
indx = Math.floor(Math.random()*3);
return paths[indx];}

