const themeButton = document.querySelector("#theme-toggle");
const profilePhoto = document.querySelector(".profile-photo");
const themeColor = document.querySelector('meta[name="theme-color"]');

const THEME_KEY = "jadson-devlinks-theme";

function applyTheme(theme, savePreference = true) {
  const isLight = theme === "light";

  document.body.classList.toggle("light", isLight);

  themeButton.setAttribute("aria-pressed", String(isLight));
  themeButton.setAttribute(
    "aria-label",
    isLight ? "Ativar tema escuro" : "Ativar tema claro"
  );

  if (themeColor) {
    themeColor.setAttribute(
      "content",
      isLight ? "#f5f1fa" : "#101015"
    );
  }

  const nextPhoto = isLight
    ? profilePhoto.dataset.lightSrc
    : profilePhoto.dataset.darkSrc;

  if (nextPhoto && profilePhoto.getAttribute("src") !== nextPhoto) {
    profilePhoto.src = nextPhoto;
  }

  if (savePreference) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      // O tema continua funcionando mesmo quando o navegador bloqueia o armazenamento.
    }
  }
}

themeButton.addEventListener("click", () => {
  const currentTheme = document.body.classList.contains("light")
    ? "light"
    : "dark";

  applyTheme(currentTheme === "light" ? "dark" : "light");
});

// Mantém a preferência escolhida quando a página é aberta novamente.
let initialTheme = "dark";

try {
  const savedTheme = localStorage.getItem(THEME_KEY);

  if (savedTheme === "light" || savedTheme === "dark") {
    initialTheme = savedTheme;
  }
} catch (error) {
  // Usa o tema escuro padrão se o armazenamento estiver indisponível.
}

applyTheme(initialTheme, false);

// Se uma das fotos externas sair do ar, usa a imagem pública do perfil GitHub.
profilePhoto.addEventListener("error", () => {
  if (profilePhoto.dataset.fallbackUsed === "true") return;

  profilePhoto.dataset.fallbackUsed = "true";
  profilePhoto.src = profilePhoto.dataset.fallbackSrc;
});