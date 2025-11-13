// ====== Navigation Menu Toggle ======
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

//trial for mobile - not 100% working 
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-3-line");
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-3-line");
});

// ====== TEST Scroll Reveal Animations ====== fading in animation 
const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 2000,
  
};

ScrollReveal().reveal(".header__image img", { ...scrollRevealOption, origin: "right" });
ScrollReveal().reveal(".header__content h1", { ...scrollRevealOption, delay: 500 });
ScrollReveal().reveal(".header__content h2", { ...scrollRevealOption, delay: 1000 });
ScrollReveal().reveal(".header__btn", { ...scrollRevealOption, delay: 1500 });
ScrollReveal().reveal(".about__image img", { ...scrollRevealOption, origin: "left" });
ScrollReveal().reveal(".about__content .section__header", { ...scrollRevealOption, delay: 500 });
ScrollReveal().reveal(".about__content p", { ...scrollRevealOption, delay: 1000, interval: 500 });
ScrollReveal().reveal(".about__btn", { ...scrollRevealOption, delay: 2000 });
ScrollReveal().reveal(".motion__card", { duration: 1000, interval: 400 });
ScrollReveal().reveal(".motion__btn", { ...scrollRevealOption, delay: 2000 });
ScrollReveal().reveal(".contact__image img", { ...scrollRevealOption });
ScrollReveal().reveal(".contact__image img", { ...scrollRevealOption });


// ====== Portfolio Image Hover Zoom (Events + querySelector) ======
document.querySelectorAll(".portfolio__grid img").forEach((img) => {
  img.addEventListener("mouseenter", () => {
    img.style.transform = "scale(1.05)";//hover animation
    img.style.transition = "transform 0.5s ease";//hover animation
  });
  img.addEventListener("mouseleave", () => {//hover animation
    img.style.transform = "scale(1)";//hover animation
  });
});

// ====== Light/Dark Mode invert Toggle ======
const toggleBtn = document.createElement("button");
toggleBtn.textContent = "☾ / ☀ ";//name of button 
toggleBtn.className = "btn"; //button to invert
toggleBtn.style.position = "fixed";
toggleBtn.style.bottom = "20px";
toggleBtn.style.right = "20px";
document.body.appendChild(toggleBtn);

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
});

// ====== Design Inspiration Generator ====== cycles through movie quotes 
//array of quotes 
const tips = [
  "I dream my painting and I paint my dream. — F for Fake",
  "We all go a little mad sometimes. — Psycho",
  "Life is a box of chocolates. — Forrest Gump",
  "I want to talk to you. I want to share everything with you. — In the Mood for Love",
  "There's no place like home. — The Wizard of Oz",
  "Everything you see I owe to spaghetti. — La Dolce Vita",
  "You mustn't be afraid to dream a little bigger, darling. — Inception"
];

//New element 
const tipBox = document.createElement("div");
tipBox.className = "tip-box";
document.body.appendChild(tipBox);// new one to add to end of webpages' <body>
//Shows a random quote from the array 
function showRandomTip() {
  const randomIndex = Math.floor(Math.random() * tips.length);
  tipBox.textContent = tips[randomIndex];
}
showRandomTip();
setInterval(showRandomTip, 5000); // updates every 5s

// ====== Cinematic Mood Meter ======
const moodBtn = document.createElement("button");
moodBtn.textContent = "Generate My Mood";//button name
moodBtn.className = "mood-btn";//actual button
document.body.appendChild(moodBtn);

const moodResult = document.createElement("div");
moodResult.className = "mood-result";//displays the mood 
document.body.appendChild(moodResult);

moodBtn.addEventListener("click", () => {
  const moodScore = Math.floor(Math.random() * 101); // 0–100 so it randomises it and not 0-100
  let moodText = "";//not 0 

  if (moodScore > 80) {
    moodText = "Your energy mirrors the colors of Wong Kar-wai's neon nights.";
  } else if (moodScore > 50) {
    moodText = "You feel balanced — a scene from Tarkovsky's still waters.";
  } else if (moodScore > 30) {
    moodText = "A touch melancholic — echoes of Lost in Translation.";
  } else {
    moodText = "Quiet, introspective — like a moment in In the Mood for Love.";
  }

  moodResult.innerHTML = `<h3>${moodScore}% Mood</h3><p>${moodText}</p>`;
});


// Test

const images = [
    { src: 'assets/images/image1.jpg', name: 'image 1' }, // 0
    { src: 'assets/images/image2.jpg', name: 'image 2' }, // 1
    { src: 'assets/images/image3.jpg', name: 'image 3' }, // 2
    { src: 'assets/images/image4.jpg', name: 'image 4' }, // 3
    { src: 'assets/images/image5.jpg', name: 'image 5' }, // 4
    { src: 'assets/images/image6.jpg', name: 'image 6' }, // 5
    { src: 'assets/images/image7.jpg', name: 'image 7' }, // 6
];
// Photo Gallery 

let currentIndex = 0;


// get elements by id for selected-Image, image-name, left-arrow and right arrow
// get elements by query selector all for .thumbnail
const selectedImage = document.getElementById("selected-image") // element
const imageName = document.getElementById("image-name")
const leftArrow = document.getElementById("left-arrow")
const rightArrow = document.getElementById("right-arrow")

const thumbnails = document.querySelectorAll(".thumbnail") //[element, element, elemenet]



// to update the selected image and the displayed image name
function updateGallery() {
    selectedImage.src = images[currentIndex].src
    imageName.innerText = images[currentIndex].name
}


// to change current index to the next one
// if at end of gallery, start from begining again 
// call update gallery
function nextImage() {
    console.log("next image clicked")
    currentIndex++
    if(currentIndex === images.length){
        currentIndex = 0
    }
    console.log(currentIndex)
    updateGallery() //  selectedImage.src = images[currentIndex].src   imageName.innerText = images[currentIndex].name
}

// to change current index to the prevous one
// if at begining of gallery, change to end
// call update gallery
function prevImage() {
   console.log("previous image clicked")
   currentIndex--
   if (currentIndex === -1){
    currentIndex === images.length -1
   }
   console.log(currentIndex)
   updateGallery() //  selectedImage.src = images[currentIndex].src    imageName.innerText = images[currentIndex].name
}

// change current index to selected thumbnail index
// call updateGallery
function selectThumbnail(index){
   currentIndex = index
   updateGallery()
}


// add functions to elements by adding event listners or directly in the html
leftArrow.addEventListener("click", prevImage)
rightArrow.addEventListener("click", nextImage)

thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener("click", function(){
        selectThumbnail(index)})
})

