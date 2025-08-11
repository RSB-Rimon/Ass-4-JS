
function searchProducts() {
  let searchValue = document.getElementById("searchInput").value.toLowerCase();
  let cards = document.querySelectorAll("[data-name]");

  cards.forEach(function (card) {
    let name = card.getAttribute("data-name").toLowerCase();
    let location = card.getAttribute("data-location").toLowerCase();

    if (name.includes(searchValue) || location.includes(searchValue)) {
      card.style.display = "block"; //  mille show korbe
    } else {
      card.style.display = "none";  //  na  mille show korbe na 
    }
  });
}
const roomShow = document.getElementById("roomShow");
const total = document.getElementById("total");
const emptyImage = document.getElementById("emptyImage");
const noSelectionMessage = document.getElementById("noSelectionMessage");
const couponSection = document.getElementById("couponSection");
const couponInput = document.getElementById("couponInput");
const applyBtn = document.getElementById("applyBtn");
const discount = document.getElementById("discount");
const bookNowBtn = document.getElementById("bookNowBtn");

couponSection.hidden = true;
bookNowBtn.hidden = true;

let totalPrice = 0;

function hendleClick(card) {
  bookNowBtn.hidden = false;
  couponSection.hidden = false;
   const type = card.childNodes[1].src
   const name = card.childNodes[3].childNodes[1].innerText;
   const location = card.getAttribute("data-location");
   const price =card.childNodes[3].childNodes[5].innerText;
   const priceSplit = price.split(" ")[0];
    const priceNUmber = parseInt(priceSplit)
    // console.log(type)
    console.log(name)
    console.log(location)
    // console.log(priceSplit)
    console.log(priceNUmber)
    // console.log(type);



   totalPrice = totalPrice + priceNUmber;
   console.log(totalPrice);
   total.innerText = totalPrice + " tk";  


   emptyImage.style.display = "none";
   noSelectionMessage.style.display = "none";

const div = document.createElement("div");
  div.innerHTML =`
  <div class="flex gap-x-5 p-3 border-b border-gray-300">
    <div class="h-12 w-12 bg-gray-300 rounded-md flex justify-center items-center font-bold">
      <img src="${type}" alt="${name}" class="h-full w-full object-cover rounded-md" />
    </div>
    <div class="flex flex-col">
      <h1 class="font-semibold">${name}</h1>
      <p class="text-sm text-gray-500">${location}</p>
      <p class="text-green-500 font-bold">${priceNUmber} tk</p>
    </div>
  </div>
  `;
  roomShow.appendChild(div);
  total.innerText = totalPrice + " tk";
   // card.style.display = "none"; // card click korle hide hobe
  
};

bookNowBtn.addEventListener("click", function() {
  alert("Booking confirmed!");
  couponSection.hidden = true;
  roomShow.innerHTML = ""; // Clear the roomShow section
  total.innerText = "0 tk"; // Reset total price
  bookNowBtn.hidden = true;
});


  bookNowBtn.addEventListener("click", ()=>{

    
    if(couponInput.value=== "SELL5000") {
      alert("input id dose not match")
      return;
  
  }
  if(couponInput.value=== "SELL5000") {
    const discountRate = 0.2;
const discountAmount = totalPrice * discountRate;


   
  }else{
    alert("Invalid coupon code.");
  }

});
