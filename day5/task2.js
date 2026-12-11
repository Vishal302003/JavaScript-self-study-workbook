//Task 2: Get users from JSONPlaceholder and show a list of names.
const userList = document.querySelector("#userList");
const loading = document.querySelector("#loading");
async function getUserList(){
loading.textContent="Loading...";
try{
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if(!res.ok){
        throw new Error("Server Error");
    }
    const user = await res.json();
    loading.textContent="";

    user.forEach(u => {
        const li = document.createElement("li");
        li.textContent=u.name;
        userList.appendChild(li);
    });
}
catch(err){
    loading.textContent="Something went wrong" + err.message;
}
}

getUserList();
