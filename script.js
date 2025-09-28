const input = document.querySelector("input");
const list = document.getElementById("list");
const button = document.querySelector("button");

function add() {
  if (input.value.trim() === "") {
    alert("Please enter a task.");
  } else {
    let li = document.createElement("li");
    li.innerHTML = input.value;

    let span = document.createElement("span");
    span.innerHTML = "\u00d7"; 
    li.appendChild(span);

    list.appendChild(li);
    input.value = ""; 
  }
}

button.addEventListener("click", add);

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    add();
  }
});

list.addEventListener("click", function (e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
  }
});



