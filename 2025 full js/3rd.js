// function sum(a=2,b){
//     console.log(a+b);
// }
// sum(a ,b);

// spread praictec 

// let arr= [2,4,5,5,6,445,67];
// // console.log(...arr);
// function expnd(...arr){
//  console.log(...arr);

// }

// expnd();

// object with literals spreads

// let data ={
//     email: "jarahatke68@gmail.com",
//      password: "2234",

// };

// let dataCopy = {...data, id: "new hai"};

// let arr =[2,34,3,2,22,55,6];
// let obj={ ...arr};
// let obj2 ={..."Hello wordkase ho "};       

// rest fnx 

// function sum (...args){
//     // return args.reduce((add,el)=>add+el);
//     for (let i=0; i<args.length; i++){
//         console.log("Yor gave us:",args[i]);
//     }
// }

//2nd way 
// function min(){
//     console.log(arguments);
//     console.log(arguments.length);

// }
 
// function sum(...args){
//     return args.reduce((sum,el) =>sum+el);
// }
// // sum();    

// function min(...args){
//     // console.log(msg);
//     return args.reduce((min,el)=> {
//         if(min>el){
//             return el;

//         } else {
//             return min;
//         }
//     })
// }

//Destruciton ing 

let ar=[ "Manish ", "23", "9.5"];
let newar=[name,age , cgpa]=ar;
console.log(newar);