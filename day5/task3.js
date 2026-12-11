//Task 3: Get posts (/posts ) and show the first 10 titles. (Hint: data.slice(0, 10) )
const status = document.querySelector("#status");
const userList = document.querySelector("#userList");

async function getTitles() {
    status.textContent="Loading";
    try{
        const res= await fetch("https://jsonplaceholder.typicode.com/posts")
        if(!res.ok){
            throw new Error("Server Error");
        }
        const user = await res.json();
        status.textContent="";
        user.slice(0,10).forEach(u => {
            const li = document.createElement("li");
            li.textContent=u.title;
            userList.appendChild(li);
        });
    }
    catch(error){
        status.textContent="Something went wrong" + error.message;
    }
}

getTitles();