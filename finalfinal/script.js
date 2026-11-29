// EXTRA 2: Custom JavaScript for Scroll to Top functionality
const scrollTopBtn = document.getElementById("scrollTopBtn");

// Show the button when the user scrolls down 300px from the top
window.onscroll = function () {
   if (
      document.body.scrollTop > 300 ||
      document.documentElement.scrollTop > 300
   ) {
      scrollTopBtn.style.display = "block";
   } else {
      scrollTopBtn.style.display = "none";
   }
};

// Scroll to the top when the button is clicked
scrollTopBtn.addEventListener("click", function () {
   window.scrollTo({
      top: 0,
      behavior: "smooth",
   });
});
