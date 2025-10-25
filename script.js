const button = document.querySelector(".hire");
const menuButton = document.querySelector(".menuButton");
const menuItems = document.querySelector(".menuOption");
const menuNavItems = document.querySelector(".menuNavItems");
const exitMenuNavItems = document.querySelector(".exit");
button.addEventListener("click", () => {

    alert("Ouch I was clicked");
});
menuButton.addEventListener("click", () => {

    menuItems.style.display = "flex";
    menuNavItems.style.display = "flex";

});
exitMenuNavItems.addEventListener("click", () => {

    menuItems.style.display = "none";
    menuNavItems.style.display = "none";

});