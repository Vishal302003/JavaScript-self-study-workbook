//Task 6: Joke app: click a button to get a new joke (setup and punchline).
const setup = document.querySelector("#setup");
const punchline = document.querySelector("#punchline");
const button = document.querySelector("#button");

async function getJoke() {
    try{
        setup.textContent = "Loading...";
        punchline.textContent="";

        const res = await fetch("https://v2.jokeapi.dev/joke/Any?type=twopart")
        if(!res.ok){
            throw new Error("Server error " + res.status);
        }

        const data = await res.json();
        
            setup.textContent=data.setup;
            punchline.textContent=data.delivery;
        
    }
    catch(err){
        setup.textContent="Something went wrong";
        punchline.textContent=err.message;
    }
}

button.addEventListener("click",getJoke);