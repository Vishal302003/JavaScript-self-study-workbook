//Task 1: Use setTimeout to show "Welcome" on the page after 3 seconds.
const welcome=document.querySelector("#welcome");
setTimeout(() =>{
    welcome.textContent="Welcome";
},3000)