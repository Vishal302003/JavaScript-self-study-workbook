//Task 8: Add debounce (500ms) to the search box

const userInput = document.querySelector("#userInput");
const userList = document.querySelector("#userList");

let allUsers = [];

async function loadUser() {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!res.ok) {
            throw new Error("Server error " + res.status);
        }

        allUsers = await res.json();
        displayUsers(allUsers);

    } catch (err) {
        console.log("Something went wrong: " + err.message);
    }
}

function displayUsers(users) {
    userList.innerHTML = "";

    users.forEach(u => {
        const li = document.createElement("li");
        li.textContent = u.name;
        userList.appendChild(li);
    });
}


function debounce(callback, delay) {
    let timer;

    return (...args) => {
        clearTimeout(timer);

        timer = setTimeout(() => {
            callback(...args);
        }, delay);
    };
}


const searchUsers = debounce(() => {
    const searchText = userInput.value.toLowerCase();

    const filteredUsers = allUsers.filter(u =>
        u.name.toLowerCase().includes(searchText)
    );

    displayUsers(filteredUsers);
}, 500);

userInput.addEventListener("input", searchUsers);

loadUser();
