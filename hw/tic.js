let boxes=document.querySelector(".box");
let resetbtn=document.querySelector("#reset-btn");

let turnO=true; // player x, palayrO;
const winPatterns=[
    [0,1,2],[0,3,6],[0,4,8] 
,[3,4,5],[1,4,7,],[6,7,8],
[6,4,2],[2,5,8]];

// buton kuch action karne k liye .. 
boxes.forEach( (box) => {
    boxes.addEventListener("click",
        ()=>{ console.log("click ho gya");
            //box.innerText=""
        }
    )
     
});
