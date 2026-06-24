

// const stu ={
//     name: 'Manish',
//     age: 23,
//     cgpa: 8.2,
//     eng: 90,
//     phy:43,

//     getAvg()
//     {
//         console.log(this);
//         let avg =(this. eng +this.phy)/3;
//         console.log(avg);
//     },

// } 
// function getAvg() {
//     console.log(this );
// }


// console.log("heloo");
// console.log("heloo");
// console.log("heloo");
// try{
// console.log(a)}
// catch(err){
//     console.log("A is not define ");
//     console.log(err);
// }
// console.log("heo");
// console.log("hel");
// console.log("he");

// Arrow fnx practice

// const funs =(a)=>{
//     // console.log(a+b);
//     return a*a*a;

//     }

// const add= (a,b)=>(
//     a+b

// );

// set timeout practice with arrow function
// console.log("Its start here ");
// setTimeout(()=> {
//     console.log("Apne Ram");
// },2000);

// console.log("Jai Shree Ramji");

// console.log("Its start here ");
//  let id =setInterval(()=> {
//     console.log("Apne Ram");
// },2000);

// console.log("Jai Shree Ramji ");
// clearInterval (id);

// const stud=(() =>{

// })

// const balak  ={
//     name: "Ram",
//     marks:95,
//     prop : this,

//     getName: function(){
//         return this.name ;
//     }, //use Arrow funtion 
//     getMarks: ()=>{
//         console.log(this);
//         return this.marks
//     },
//     getInfo1: function(){
//         setTimeout (()=>{
//             console.log(this);
//         },2000);
//     },
//     get2: function (){
//         setTimeout(() => {
//             console.log(this);
//         },3000);
//     },
// }; 

//for earch() pratice.
// let arr= [1,23,4,23,45,25];

// arr.forEach((el)=>{
//     console.log(el);
// });

// arr.forEach(function(el){
//     console.log(el);
// });
//  let print =function(el){
//     console.log(el);
//  };
//     arr.forEach(print);

// let arr =[
//     {
//         name: "Ramji",
//         age: 99,
//     },

//     {
//         name:'Hanumanji',
//         age:98,
//     },
// ];

// arr.forEach((arr) =>{
//     console.log(arr);

// });

// Map () pratice.
// let a =[1,2,4,5,6,45,233,8];

// let double = a.map((el)=>{
//     return el*el;
// });

//  let arr =[ 
//     {
//         name: "Ramji",
//         age: 99,
//     },

//     {
//         name:'Hanumanji',
//         age:98,
//     },
// ];

//  let marks =arr.map((el)=>{
//     return el.age/10;
//  });

//filter pratice.
// let n=[2,4,6,8,10,3,12,1,22,3,44,5,44,37,90 ];

// let even= n.filter((el)=>{
//     return el%2!=0;
// });

//Every () pratice 
// let  arr=[2,434,6];
// let evn=arr.every((el)=>{
//     return el%2==0;
// });

// Some practice here 
// let  arr=[22,434,6123];
// let evn=arr.some((el)=>{
//     return el%2!=0;
// });

// let nums =[ 1,2,3,4,7,8,9,10,12,11];
// let finalval=nums.reduce ((res,el)=> res+el);
// console.log(finalval);