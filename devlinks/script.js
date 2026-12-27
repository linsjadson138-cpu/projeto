const themeButton = document.querySelector("#theme-toggle");

themeButton?.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");

  themeButton.setAttribute(
    "aria-label",
    isLight ? "Ativar tema escuro" : "Ativar tema claro"
  );

  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", isLight ? "#e8e8e8" : "#0b0b0b");
});