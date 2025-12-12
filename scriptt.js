const offers = document.querySelectorAll('.offer'); 
const btnNext = document.getElementById('btn1'); 
const btnPrev = document.getElementById('btn2');  

let currentIndex = 0; 

function showOffer(index) {
    offers.forEach((offer, i) => {
        if(i === index) {
            offer.style.display = 'block';
        } else {
            offer.style.display = 'none'; 
        }
    });
}

btnNext.addEventListener('click', () => {
    currentIndex++;     
    if(currentIndex >= offers.length) {
        currentIndex = 0; 
    }
    showOffer(currentIndex);
});

btnPrev.addEventListener('click', () => {
    currentIndex--;     
    if(currentIndex < 0) {
        currentIndex = offers.length - 1
    }
    showOffer(currentIndex);
});

showOffer(currentIndex);

let menuItems = [
    { name: "LASAL CHEESE", price: "$18.00", img: "food1.png" },
    { name: "KOFTA MEAT", price: "$40.00", img: "food2.png" },
    { name: "JUMBO CRAB SHRIMP", price: "$24.00", img: "food3.png" },
    { name: "SPANISH PIES", price: "$14.00", img: "food4.png" },
    { name: "KOKTAIL JUICE", price: "$12.00", img: "food5.png" },
    { name: "CHEESE TOST", price: "$6.00", img: "food6.png" },
    { name: "CAPO STEAK", price: "$60.00", img: "food7.jpeg" },
    { name: "FRUIT SALAD", price: "$14.00", img: "food8.jpeg" },
    { name: "ORGANIC FRUIT SALAD", price: "$8.00", img: "food9.jpeg" },
    { name: "CHICKEN SHAWARMA", price: "$20.00", img: "food10.jpeg" },
    { name: "CHEESE PIZZA", price: "$18.00", img: "food11.jpeg" },
    { name: "MEGA CHEESE PIZZA", price: "$30.00", img: "food12.jpeg" }
];

let menuContainer = document.getElementById("menu");

menuItems.forEach(item => {
    menuContainer.innerHTML += `
        <div class="menu-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="menu-text">
                <h4>${item.name}</h4>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid, explicabo.</p>
            </div>
            <div class="price">${item.price}</div>
        </div>
    `;
});

document.getElementById("formm").addEventListener("submit",function(e){
    e.preventDefault();

let name=document.getElementById("name");
let Name=document.getElementById("Name");
let email=document.getElementById("email");
let gmail=document.getElementById("gmail");
let subject=document.getElementById("subject");
let SUB=document.getElementById("SUB");
let message=document.getElementById("message");
let mess=document.getElementById("mess");

Name.textContent = "";
gmail.textContent = "";
SUB.textContent = "";
mess.textContent = "";

let valid = true;

if(name===""){
    Name.textContent="please enter your name!"
    valid=false;
}else if(name.length<3 || name.length>15){
    Name.textContent="name must be 3-15 characters!"
    valid=false;
}
if(email===""){
    gmail.textContent="please enter your email!"
    valid=false;
}else if(email.indexOf("@")===-1 && email.indexOf(".")===-1){
    gmail.textContent="must your email contain of @ and ."
    valid=false;
}
if(subject==="" && subject.length<3){
    SUB.textContent="Subject must be at least 3 characters."
    valid=false;
}
if (message !== "" && message.length < 5) {
    mess.textContent = "Message must be at least 5 characters."
    valid = false;
}
if (valid) {
    alert("Form submitted successfully!");
}
})


var BtnClose = document.getElementById("close");
var nextBtn = document.getElementById("next");
var prevBtn = document.getElementById("prev");
var BoxContainer = document.getElementById("boxContainer");
var boxItem = document.getElementById("boxItem");
var images = document.querySelectorAll(".img-gallery img");
// Convert NodeList to array
var imagesArr = [];
for (var i = 0; i < images.length; i++) {
imagesArr.push(images[i]);
}
var currentIndeX = 0;
// Function to display image in popup
function showImage(index) {
boxItem.style.backgroundImage = "url(" + imagesArr[index].src + ")";
}

// When image is clicked → open popup
for (var j = 0; j < imagesArr.length; j++) {
(function (j) {
imagesArr[j].addEventListener("click", function () {
BoxContainer.style.display = "flex";
currentIndex = j;
showImage(currentIndeX = 0
);
});
})(j);
}
// Close popup
BtnClose.addEventListener("click", function () {
BoxContainer.style.display = "none";
});
// Next image
nextBtn.addEventListener("click", function () {
currentIndex++;
if (currentIndeX === imagesArr.length) {
currentIndex = 0;
}
showImage(currentIndeX);
});

// Previous image
prevBtn.addEventListener("click", function () {
currentIndex--;
if (currentIndeX < 0) {
currentIndeX = imagesArr.length - 1;
}
showImage(currentIndeX);
});
// Close popup when clicking outside
BoxContainer.addEventListener("click", function (event) {
if (event.target === BoxContainer) {
BoxContainer.style.display = "none";
}
});

