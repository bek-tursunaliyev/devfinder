import "./style.css";
import { getData } from "./request";
import { updateMainUI } from "./updateUI";

const input = document.getElementById("input") as HTMLInputElement;
const form = document.querySelector("form")!;
const userWrapper = document.getElementById("userWrapper")!;

if (input.value.trim() == "") {
  userWrapper.style.visibility = "hidden";
} else {
  userWrapper.style.visibility = "visibilty";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  getData("https://api.github.com/users/" + input.value)
    .then((data) => {
      updateMainUI(data);
    })
    .catch((error) => {
      console.log(error);
    });
});
