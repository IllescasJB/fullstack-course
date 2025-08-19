console.log("Hello Wolrd");

document.addEventListener("DOMContentLoaded", () => {
  const likeBtn = document.querySelector(".like-btn");
  const descriptionContainer = document.querySelector(".description-container");
  const toogleBtn = document.querySelector(".toggle-description-btn");

  likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("liked");
  });

  toogleBtn.addEventListener("click", () => {
    descriptionContainer.classList.toggle("expanded");

    if (descriptionContainer.classList.contains("expanded")) {
      toogleBtn.textContent = "Ver menos";
      toogleBtn.style.background = "none";
      toogleBtn.style.paddingLeft = "0";
    } else {
      toogleBtn.textContent = "Ver más";

      toogleBtn.style.background =
        "linear-gradient(to right, transparent 0%, #fff 50%)";
      toogleBtn.style.paddingLeft = "30px";
    }
  });
});
