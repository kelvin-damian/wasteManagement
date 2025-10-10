document.addEventListener("DOMContentLoaded", function () {
  //navigation bootstrap pill style
  // const currentPagePath = window.location.pathname;
  // const navLinks = document.querySelectorAll("#active_pill .nav-link");

  // navLinks.forEach((link) => {
  //   // Check if the link's href matches the current page's path
  //   if (link.href.includes(currentPagePath)) {
  //     link.classList.add("active");
  //   }
  // });

  //Random fact generator
  const didYouKnowFacts = [
    "Recycling one aluminum can saves enough energy to power a TV for 3 hours!",
    "Glass containers can be recycled endlessly without losing purity or quality.",
    "Recycling paper uses 60% less energy than making new paper from trees.",
    "One recycled plastic bottle can be turned into 4 square feet of carpet.",
    "Composting organic waste reduces methane emissions by up to 50%.",
    "E-waste recycling recovers precious metals worth billions of dollars annually.",
    "Recycling cardboard uses 75% less energy than making new cardboard.",
    "Every ton of recycled plastic saves 2,000 pounds of CO2 from entering the atmosphere.",
  ];

  const randomFactBtn = document.getElementById("randomFactBtn");
  const toastElement = document.getElementById("factToast");
  const toastBody = toastElement.querySelector(".toast-body");
  const toast = new bootstrap.Toast(toastElement, {
    autohide: true,
    delay: 5000,
  });

  randomFactBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * didYouKnowFacts.length);
    toastBody.textContent = didYouKnowFacts[randomIndex];
    toast.show();
  });
});

