const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");
    const menuAberto = navigation.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", menuAberto);
    menuToggle.innerHTML = menuAberto ? "X" : "☰";
});

// Fechar o menu após clicar em um link

const linksMenu = document.querySelectorAll(".navigation a");

linksMenu.forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuToggle.setAttribute("arial-expanded", "false");
        menuToggle.innerHTML = "☰";
    })
})