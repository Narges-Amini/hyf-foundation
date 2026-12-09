const getInput = document.getElementById("type-text");
const getDiv = document.getElementById("box");

getInput.addEventListener("input", (e) => {
  getDiv.textContent = e.target.value;
});

getDiv.addEventListener("mouseenter", () => {
  getDiv.style.backgroundColor = "pink";
});
getDiv.addEventListener("mouseleave", () => {
  getDiv.style.backgroundColor = getInput;
});

function coord(event) {
  let x = event.clientX; // relative to viewport
  let y = event.clientY; // relative to viewport
  return [x, y];
}
getDiv.addEventListener("mouseenter", (event) => {
  getDiv.textContent = ` X: ${coord(event)[0]}; Y: ${coord(event)[1]}`;
});

getDiv.addEventListener("mouseleave", (event) => {
  getDiv.textContent = "";
});

getDive.addEventListener();
