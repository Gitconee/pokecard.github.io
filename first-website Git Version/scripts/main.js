const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/Mega Rayquaza ex.png") {
    myImage.setAttribute("src", "images/Kecleon.png");
  } else {
    myImage.setAttribute("src", "images/Mega Rayquaza ex.png");
  }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Favorite Cards of, ${myName}`;
  }
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Favorite Cards of, ${storedName}`;
}

myButton.addEventListener("click", () => {
  setUserName();
});
