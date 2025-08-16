let next = document.querySelector("#nextbtn");
let previous = document.querySelector("#previous");
let viewimages =document.querySelector(".view")

let pic1 = document.querySelector("#pic1");
let pic2 = document.querySelector("#pic2");
let pic3 = document.querySelector("#pic3");
let pic4 = document.querySelector("#pic4");
let pic5 = document.querySelector("#pic5");

let pic6 = document.querySelector("#pic6");
let pic7 = document.querySelector("#pic7");
let pic8 = document.querySelector("#pic8");


let counterNext = 1;
let countPrev = 1;
let countView = 1;

viewimages.addEventListener("click", () => {
  if (countView === 1) {
    pic6.style.display = "block";
    pic7.style.display = "block";
    pic8.style.display = "block";
     viewimages.innerText="close all images";
    countView++;
  } else if (countView === 2) {
   pic6.style.display = "none";
    pic7.style.display = "none";
    pic8.style.display = "none";
      viewimages.innerText="view all listing  images";
    countView = 1;
  }
});

next.addEventListener("click", () => {
  if (counterNext === 1) {
    pic1.style.display = "none";
    pic4.style.display = "block";
    counterNext++;
    console.log(counterNext);
  } else if (counterNext === 2) {
    pic2.style.display = "none";
    pic5.style.display = "block";
    counterNext++;
    console.log(counterNext);
  } else if (counterNext === 3) {
    pic3.style.display = "none";
    pic1.style.display = "block";
    counterNext++;
    console.log(counterNext);
  } else if (counterNext === 4) {
    pic4.style.display = "none";
    pic2.style.display = "block";
    counterNext++;
    console.log(counterNext);
  } else if (counterNext === 5) {
    pic5.style.display = "none";
    pic3.style.display = "block";
    counterNext = 1;
    console.log(counterNext);
  }
});

previous.addEventListener("click", () => {
  if (countPrev === 1) {
    pic1.style.display = "none";
    pic5.style.display = "block";
    countPrev++;
    console.log(countPrev);
  } else if (countPrev === 2) {
    pic2.style.display = "none";
    pic4.style.display = "block";
    countPrev++;
    console.log(countPrev);
  } else if (countPrev === 3) {
    pic3.style.display = "none";
    pic1.style.display = "block";
    countPrev++;
    console.log(countPrev);
  } else if (countPrev === 4) {
    pic5.style.display = "none";
    pic2.style.display = "block";
    countPrev++;
    console.log(countPrev);
  } else if (countPrev === 5) {
    pic4.style.display = "none";
    pic3.style.display = "block";
    countPrev = 1;
    console.log(countPrev);
  }
});
