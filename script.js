const themeButton = document.getElementById("theme-toggle"); 

const profilePhoto = document.getElementById("profile-photo");

const imageDialog = document.getElementById("image-dialog");
const openImage = document.getElementById("open-project-image");
const closeImage = document.getElementById("close-image");

// Update the page and the button to match the selected mode.
// From the very start mode is set to light mode (null) and changes 
// depending when the addEventListener is triggered.
function setTheme(mode) {
  const isDark = mode === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
}

themeButton.addEventListener("click", function () {
  const mode = document.body.classList.contains("dark-mode") ? "light" : "dark";
  setTheme(mode);
});



profilePhoto.addEventListener("mouseenter", function () {
  profilePhoto.classList.add("hovered");
});

profilePhoto.addEventListener("mouseleave", function () {
  profilePhoto.classList.remove("hovered");
});



openImage.addEventListener("click", function () {
  imageDialog.showModal();
});

closeImage.addEventListener("click", function () {
  imageDialog.close();
});