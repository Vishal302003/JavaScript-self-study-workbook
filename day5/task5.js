//Task 5: Build a search box: as you type, the user list filters by name. (Hint:filter + includes + toLowerCase() )
const userInput = document.querySelector("#userInput");
const userList = document.querySelector("#userList")

let allUsers=[];

async function loadUser() {
   try{
     const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if(!res.ok){
        throw new Error("Server error "  + res.status);
    }
    allUsers= await res.json();
    displayUsers(allUsers)
   }
   catch(err){
    console.log("Something went wrong " + err.message)
   }
}

function displayUsers(users){
   userList.innerHTML="";

   users.forEach(u => {
    const li = document.createElement("li");
    li.textContent= u.name;
    userList.appendChild(li);
   });
}

userInput.addEventListener("input",() => {
    const searchText = userInput.value.toLowerCase();

    const filteredUsers = allUsers.filter((u) =>{
    return u.name.toLowerCase().includes(searchText);
    })
    displayUsers(filteredUsers);
});

loadUser();