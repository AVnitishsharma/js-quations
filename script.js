// Quations of loop
// 9.--------------------------------
// let count = 0
// for(let i=1; i<=15; i++){
//   if(i>8){
//     count++
//   }
//   document.querySelector(".num").innerHTML= count 
// }

// 10.-----------------------------------
// let mypass = prompt("first pssword")
// let userpass = prompt("Type your password")

// while(mypass !== userpass){
//   userpass = prompt("worng password try again")
//   if(mypass !== userpass){
//     alert("wrong password")
//   }
// }
// alert("Password sahi ha")
// document.querySelector(".num").innerText= `your password = ${mypass}`

// 11.----------------------------------------
// let pass ="nitish"
// let yourpass = prompt("Type your Password")
// let atempt = 1
// while(pass !== yourpass && atempt < 3){
//   yourpass = prompt("Wrong Password Try again")
//   atempt++
// }
// document.querySelector(".num").innerText= `your attempt = ${atempt}`

// 12.-----------------------------
// let type = prompt("type any word").trim()
// let count = 0
// while(type !== "stop"){
//   type = prompt("type any word").trim()
//   if(type === "yes"){
//     count++
//   }
// }
// document.querySelector(".num").innerText= `Yes type in = ${count} time`

// 13.------------------------------------------
// for(let i=1; i<=50; i++){
//   if(i%7 === 0){
//     console.log(i)
//   }
// }

// 14.-------------------------
// let add = 0
// for(let i=1; i<=30; i++){
//   if(i%2 !== 0){
//     console.log(i)
//     document.querySelector(".num").innerText = `total sum of odd num in 1-30 = ${add = add+i}`
//   }
// }

// 15.-----------------------------------------
// let num = +prompt("Enter a Number")
// while(num%2 !==0){
//   num = +prompt("Enter a Number")
// }
// alert("you are type a even number so stop a loop")

// 16.-----------------------------------
// let start= +prompt("start number")
// let end= +prompt("end number")
// if(start>end) alert("phla number chota dalo or dusra bada dalte boss");
// for(let i=start; i<=end; i++){
//   console.log(i) 
// }

// 17.---------------------------------------
// let count = 0
// for(let i=1; i<=20; i++){
//   if(count=== 3){
//     break;
//   } 
//   if(i%2 !== 0){
//     console.log(i)
//     count++
//   }
// }

// 18.------------------------------
// let count = 0
// let num 
// while(count < 5){
//   num = prompt("number batao")
//   count++
//   if(num%2===0){
//     console.log(num)
//   }
// }

// 19.--------------------------------------------
// let amount ="1000"
// let count = 0
// let withdrawal 
// while(count<3 && amount>=0){
//   withdrawal = prompt("Enter withdrawal Amount")
//   count++
//   document.querySelector(".num").innerText = `Your Amount = ${amount -= withdrawal}`
//   if(amount<0){
//     alert("Insuficent Amount")
//     break
//   }
// }




// game -----------------------------------------------------
// let num = Math.floor(Math.random() * 9)+ 1;
// console.log(num)
// let gessnum = +prompt('Guess the Number(1-9). You have 4 attempt')
// let attempt = 0
// while(attempt < 3){

//   if(gessnum===null){
//     alert('Please enter numbers');
//     gessnum = +prompt('Guess the number (1-9)');
//     continue;
//   }else if (isNaN(gessnum)) {
//     alert('Please enter numbers only');
//     gessnum = +prompt('Guess the number (1-9)');
//     continue;
//   }else if( 0 > gessnum ){
//     alert('Please enter numbers only 1 to 9');
//     gessnum = +prompt('Guess the number (1-9)');
//     continue;
//   }
//   // else if(gessnum.trim() !==""){
//   //   alert('Please enter some numbers');
//   //   gessnum = +prompt('Guess the number (1-9)');
//   //   continue;
//   // }

//   attempt++

//   if(num === gessnum){
//     alert(`you guess right number Number is ${num}`);
//     break;
//   }else if(num > gessnum) {
//     gessnum = +prompt('you guess small number')
//   }else if(num < gessnum) {
//     gessnum = +prompt('you guess big number')
//   }else{
//     alert(`you loss the game, Number is ${num}`)
//   }
// }


// function, array and object Quations----------------------------------------------

// 1.---------------------
// function greeting(gest = Gest){
//   console.log(`wellcome ${gest}`);
  
// }
// greeting("Nitish");

// 2.---------------------------
// function unlimitedNuber(...num){
//   let sum = 0;
//   num.forEach((val) =>{
//     sum = sum+val
//   })
//   console.log(sum)
// }
// unlimitedNuber(1,2,3,4,4,5,9) //jitne margi daliye sub print ho jayege

// 5.---------------------
// (function(){
//   console.log("This is IFFE")
// })

// 6.------------------------
// let obj={
//   name:"nitish",
//   age:"22",
//   city:"gurugram"
// }
// for(let key in obj){
//   console.log(key,":", obj[key])
// }

// 7.------------------------
// setTimeout(() => {
//   console.log("ye 3s ke bad print hua")
// }, 3000);

// 8.----------------
// let arr = [1,2,,3,4,5]        // map ek nya arr bna kr deta ha pr
// let newarr = arr.map(function (val){
//   return val * val
// })
// console.log("newarr")

// 9.---------------------------
// let arr = [1,2,3,4,5,6,7,8,9]       //filter true hone pr hi return krta ha or ek nya arr bna kr deta ha
// let evenarr = arr.filter((val)=>{
//   return val%2 === 0
// })
// console.log(evenarr);

// 10.---------------------
// let sellary =[1000,2000,3000,]             //reduce ek number deta ha
// let allsellary = sellary.reduce((act , val)=>{
//   return act + val
// },0)               //ye 0 active value ha
// console.log(allsellary);

// 11.-----------------
// let names = ["nitish", "om", "sonu", "ram"]
// let ans = names.some((val)=>{              // some me ek bhi value ke sath condition true hui to return krega true
//   return val.length > 3
// })
// let ans2 = names.every((val)=>{           //every me har value ke sath condition true hui to return krega true
//   return val.length>3
// })
// console.log(ans,ans2);

// 12.-----------------------
// let info = {
//   name:"nitish",
//   age:23,
//   city:"dharbanga"
// }
// Object.freeze(info)  // isme na hi dusri value add kr skte ho na change kr skte ho
// Object.seal(info)  // isme dusri value add nhi kr skte ho pr change kr skte ho

// 13.--------------------------
// let obj = {             //nested object
//   name:"nitish",
//   age:22,
//   address:{
//     city:"dharbanga",
//     state:"bihar"
//   }
// }
// console.log(obj.address.state)