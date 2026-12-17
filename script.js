const themeButton = document.getElementById("theme-toggle"); 

const profilePhoto = document.getElementById("profile-photo");
const projectImageButton = document.getElementById("open-project-image");
const certificateImageButtons = document.querySelectorAll(".certificate-card .image-button");

const imageDialog = document.getElementById("image-dialog");
const dialogImage = imageDialog.querySelector("img");
const closeImage = document.getElementById("close-image");

// Update the page and the button to match the selected mode.
// From the very start mode is set to light mode (null) and changes 
// depending when the addEventListener is triggered.
function setTheme(mode) {
  const isDark = mode === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
}

// Switch between dark mode and light mode when the theme button is clicked.
themeButton.addEventListener("click", function () {
  const mode = document.body.classList.contains("dark-mode") ? "light" : "dark";
  setTheme(mode);
});



// Add the hover style when the pointer enters the profile photo.
profilePhoto.addEventListener("mouseenter", function () {
  profilePhoto.classList.add("hovered");
});

// Remove the hover style when the pointer leaves the profile photo.
profilePhoto.addEventListener("mouseleave", function () {
  profilePhoto.classList.remove("hovered");
});



// Display the selected image and its description in the modal.
function showImage(image) {
  dialogImage.src = image.currentSrc || image.src;
  dialogImage.alt = image.alt;
  imageDialog.showModal();
}

// Open the project image in the modal when its button is clicked.
projectImageButton.addEventListener("click", function () {
  showImage(projectImageButton.querySelector("img"));
});

// Add a click handler to each certificate image button.
certificateImageButtons.forEach(function (button) {
  // Open this certificate's image in the modal when clicked.
  button.addEventListener("click", function () {
    showImage(button.querySelector("img"));
  });
});

// Open the profile photo in the modal when clicked.
profilePhoto.addEventListener("click", function () {
  showImage(profilePhoto);
});



// Close the image modal when its Close button is clicked.
closeImage.addEventListener("click", function () {
  imageDialog.close();
});
