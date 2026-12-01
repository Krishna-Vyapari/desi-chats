var text = "IN A DESI STYLE.";
var i = 0;
var heading = document.getElementById("typed");
var buttons = document.querySelectorAll("#cat-nav .nav-link");
var categories = document.querySelectorAll(".category");
var message = document.getElementById("message");


setInterval(function () {
  i++;
  if (i > text.length + 10) {
    i = 0;
  }
  heading.textContent = text.slice(0, i);
}, 120);


function showCategory(name) {
  message.style.display = "none";

  categories.forEach(function (category) {
    if (category.id === name) {
      category.style.display = "block";
    } else {
      category.style.display = "none";
    }
  });
}

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    showCategory(button.getAttribute("data-target"));
  });
});