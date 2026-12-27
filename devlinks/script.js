const themeButton = document.querySelector("#theme-toggle");

themeButton?.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");

  themeButton.setAttribute(
    "aria-label",
    isLight ? "Ativar tema escuro" : "Ativar tema claro"
  );
});