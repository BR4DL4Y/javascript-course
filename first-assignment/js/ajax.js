const DOG_API_URL = "https://dog.ceo/api/breeds/image/random";
const dogImg = document.getElementById("dog-img");
const dogMsg = document.getElementById("dog-msg");
const loadDogBtn = document.getElementById("load-dog-btn");

function fetchRandomDog() {
  if (dogMsg) {
    dogMsg.textContent = "Fetching a random dog...";
  }

  fetch(DOG_API_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      if (dogImg && data.message) {
        dogImg.src = data.message;
        dogImg.hidden = false;
      }
      if (dogMsg) {
        dogMsg.textContent = "Image loaded from Dog CEO API.";
      }
    })
    .catch((error) => {
      console.error("Error fetching dog image:", error);
      if (dogMsg) {
        dogMsg.textContent = "Could not load dog image. Please try again.";
      }
    });
}

fetchRandomDog();

if (loadDogBtn) {
  loadDogBtn.addEventListener("click", fetchRandomDog);
}
