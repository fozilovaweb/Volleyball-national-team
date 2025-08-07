// import
import uzTeam from "./main.js";

// get element
const btnWrapperEl = document.querySelector("#btn-wrapper");
const listEl = document.querySelector("#list-wrapper");
const inputEl = document.querySelector("input");
createPlayers(uzTeam);

inputEl.addEventListener("input", () => {
  const newData = uzTeam.filter((player) => {
    return player.name.toLowerCase().includes(inputEl.value.toLowerCase());
  });
  createPlayers(newData);
});
// create postions
const positions = ["All", ...new Set(uzTeam.map((player) => player.position))];

positions.forEach((p) => {
  const btn = document.createElement("button");
  btn.classList.add("btn", "btn-outline", "btn-warning");
  btn.textContent = p;
  btnWrapperEl.append(btn);
  btn.addEventListener("click", (e) => {
    const newData = uzTeam.filter((player) => {
      return p === "All" ? player : player.position === p;
    });

    for (let button of btnWrapperEl.children) {
      button.classList.add("btn-outline");
    }

    e.target.classList.remove("btn-outline");
    createPlayers(newData);
  });
});

// create cards
function createPlayers(uzTeam) {
  listEl.innerHTML = "";
  uzTeam.forEach((player) => {
    const liEl = document.createElement("li");
    liEl.classList.add("card", "bg-base-100", "shadow-sm");
    const nameEl = document.createElement("h2");
    nameEl.textContent = player.name;
    nameEl.classList.add("card-title");
    const ageEl = document.createElement("h3");
    ageEl.textContent = "age: " + player.age;
    ageEl.classList.add("card-title");
    const positionEl = document.createElement("h3");
    positionEl.textContent = player.position;
    positionEl.classList.add("card-title");
    liEl.append(nameEl, ageEl, positionEl);
    listEl.append(liEl);
  });
}
