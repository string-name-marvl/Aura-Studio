  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactF");
    const button = document.getElementById("contactB");

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      button.textContent = "Sending...";

      setTimeout(() => {
        button.textContent = "Send Message";
        form.reset();
      }, 1000);
    });
  });


const button = document.getElementById("btt");

window.addEventListener("scroll", () => {
  if (window.scrollY > (900)) {
    button.classList.add("show");
  } else {
    button.classList.remove("show");
  }
});

button.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});