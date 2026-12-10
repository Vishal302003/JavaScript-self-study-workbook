//Task 5: Dark/Light mode toggle: a button changes the page background, and the choice is saved in localStorage (it stays after refresh).
const toggle = document.querySelector("#toggle");


let theme = localStorage.getItem("theme");

if (theme === "dark") {
    document.body.classList.add("dark");
}

toggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }

});