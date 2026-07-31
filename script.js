document.addEventListener("DOMContentLoaded", () => {
    const signature = document.querySelector(".signature");

    signature.style.opacity = "0";
    signature.style.transform = "translateY(30px)";

    setTimeout(() => {
        signature.style.transition = "all .8s ease";
        signature.style.opacity = "1";
        signature.style.transform = "translateY(0)";
    }, 200);
});