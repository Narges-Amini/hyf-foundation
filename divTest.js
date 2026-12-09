const getInput = document.getElementById("type-text");
const getDiv = document.getElementById("box");

getInput.addEventListener("input", (e) => {
  getDiv.textContent = e.target.value;
});

getDiv.addEventListener("mouseenter", () => {
  getDiv.style.backgroundColor = "pink";
});
getDiv.addEventListener("mouseleave", () => {
  getDiv.style.backgroundColor = "";
});

function coord(event) {
  let x = event.clientX; // relative to viewport
  let y = event.clientY; // relative to viewport
  return (x, y);
}
getDiv.addEventListener("mouseenter", (coord) => {
  getDiv.textContent = coord;
});
getDiv.addEventListener("mouseleave", (coord) => {
  getDiv.textContent = coord;
});
