//Task 1: On button click, change the heading color (red, then blue, then green).
const heading =document.querySelector("#heading");
const btn = document.querySelector("#btn");
let index=0;
let arr =["red","blue","green"];
btn.addEventListener("click",()=>{
    heading.style.color = arr[index];
    index++;

    if(index===arr.length){
        index=0;
    }
})



//Task 2: Type your name in an input, click a button, and show "Hello, name!" below.
const btn1 =document.querySelector("#btn1");
const display = document.querySelector("#display");

btn1.addEventListener("click",() => {
const name=document.querySelector("#name").value;
display.textContent=`Hello, ${name}`;
})



//Task 3: In the Counter, do not let the number go below 0
const inc=document.querySelector("#increase");
const dec=document.querySelector("#decrease");
const counter=document.querySelector("#counter");
let count =0;
dec.addEventListener("click",() => {
    if(count>0){
    count--;
    }
    counter.textContent = count;
})

inc.addEventListener("click",() => {
    count++;
    counter.textContent = count;
})



//Task 4: Form validation: name (not empty), email (contains @ ), password (more than 6characters). Show red error text for each mistake
const name1=document.querySelector("#name1");
const email=document.querySelector("#email");
const password=document.querySelector("#password");
const submit=document.querySelector("#submit");
const small1=document.querySelector("#small1");
const small2=document.querySelector("#small2");
const small3=document.querySelector("#small3");

submit.addEventListener("click",(e) => {
    e.preventDefault();
    if(name1.value ===""){
        small1.textContent="name field should not be empty";
        small1.style.color="red";
    }
    else{
        small1.textContent="";
    }

    if(!email.value.includes("@")){
        small2.textContent="Email must contain '@'";
        small2.style.color="red";
    }
    else{
        small2.textContent="";
    }

    if(password.value.length<=6){
        small3.textContent="Password must atleast contain 7 digits or characters";
        small3.style.color="red";
    }
    else{
        small3.textContent="";
    }
});

