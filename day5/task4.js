//Task 4: Add a loading text/spinner and an error message. Test the error by using a wrong URL
const status = document.querySelector("#status");
const userList = document.querySelector("#userList");

async function loadUsers(){
    status.textContent = "Loading...";
    try{
        const res = await fetch("https://jsonplaceholder.typicode.com/invalid")
        if(!res.ok) {
            throw new Error("Server Error");
    }
    const users = await res.json();

    status.textContent="";
    users.forEach(u => {
        const li = document.createElement("li");
        li.textContent=`${u.name} (${u.email}) ${u.address.city}`;
        userList.appendChild(li);
    });
}
catch (err){
    status.textContent= "Something went wrong " + err.message;
}
}

loadUsers();