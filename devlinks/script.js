const switchButton = document.querySelector("#switch");

switchButton.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");

  switchButton.setAttribute("aria-pressed", String(isLight));
  switchButton.setAttribute(
    "aria-label",
    isLight ? "Ativar tema escuro" : "Ativar tema claro"
  );

  document
    .querySelector('meta[name="theme-color"]')
    .setAttribute("content", isLight ? "#e8e8e8" : "#101010");
});