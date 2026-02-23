const box = document.getElementById("box");
const btn = document.getElementById("btn");
const dbtn = document.getElementById("del-btn");
const ul = document.getElementById("ul");
const tab = document.getElementById("tab-btn");
let myData = [];

const items = JSON.parse(localStorage.getItem("myData"));

if (items) {
  myData = items;
  render(myData);
}

function render(data) {
  ul.innerHTML = "";
  for (let i = 0; i < data.length; i++) {
    ul.innerHTML += `
    <li>
    <a href=" ${data[i]}" target="_blank">
    ${data[i]}
    </a>
    </li>
    `;
  }
  localStorage.setItem("myData", JSON.stringify(myData));
}

btn.addEventListener("click", function add() {
  myData.push(box.value);
  render(myData);
  box.value = "";
});

dbtn.addEventListener("click", function delet() {
  myData = [];
  localStorage.removeItem("myData");
  render(myData);
});

tab.addEventListener("click", function saveTab () {
 chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    myData.push(tabs[0].url);
    localStorage.setItem("myData", JSON.stringify(myData));
    render(myData);
  });
});
