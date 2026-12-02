window.alert('welocme to my webPage');

let name="Amit";
let desihnation="Softeare Engineer";

// taking inputs through prompt box 
//let username=window.prompt("Enter Username :");
// dislaying the input 
//document.getElementById("para").textContent=`hello ${username}`;

// document.getElementById("myh1").textContent="Hello";
// document.getElementById("myP").textContent="World";

// event happening after clicking the submit button
// let username;
// document.getElementById("mySubmit").onclick=function(){
//   username= document.getElementById("myText").value;
//    document.getElementById("myh1").textContent=`hello ${username}`;
// }

// taking the radius as input and dispalying area and circumferaence
// const PI=3.14;
// let radius,circumFerence,area;
// document.getElementById("mySubmit").onclick=function(){
//     radius=document.getElementById("myText").value;
//     radius=Number(radius);

//     circumFerence=Number(2*PI*radius);
//     area=Number(PI*radius*radius);

//     document.getElementById("myh31").textContent=(`Cicumference of circle ${circumFerence}`)
//  document.getElementById("myh32").textContent=(`Area circle ${area}`)

// }

// javascript for counter programme 
// let count=0;
// const increase = document.getElementById("Increase");
// const  decrease=document.getElementById("Decrease");
// const  reset=document.getElementById("Reset");
// const label=document.getElementById("myLabel");

// increase.onclick=function(){
//     count++;
//     label.textContent=count;
// }
// decrease.onclick=function(){
//     count--;
//     label.textContent=count;
// }
// reset.onclick=function(){
//     count=0;
//     label.textContent=count;
// }

// if else condition for elegible check
let age;

let check=document.getElementById("mySubmit").onclick=function(){
  age = document.getElementById("myAge").value;
    if(age<18){
        document.getElementById("myh3").textContent="Not Elegible";
    }else {
         document.getElementById("myh3").textContent="You are  Elegible";
    }
}
