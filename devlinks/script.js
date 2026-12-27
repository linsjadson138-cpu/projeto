const themeButton = document.querySelector("#theme-toggle");
const profilePhoto = document.querySelector(".profile-photo");
const themeColor = document.querySelector('meta[name="theme-color"]');

const THEME_KEY = "jadson-devlinks-theme";

function updateProfilePhoto(theme) {
  const nextPhoto = theme === "light"
    ? profilePhoto.dataset.lightSrc
    : profilePhoto.dataset.darkSrc;

  if (!nextPhoto) return;

  // Libera uma nova tentativa sempre que o tema mudar.
  profilePhoto.dataset.showingFallback = "false";

  if (profilePhoto.getAttribute("src") !== nextPhoto) {
    profilePhoto.src = nextPhoto;
  }
}

function applyTheme(theme, savePreference = true) {
  const isLight = theme === "light";

  document.body.classList.toggle("light", isLight);
  document.documentElement.style.colorScheme = isLight ? "light" : "dark";

  themeButton.setAttribute("aria-pressed", String(isLight));
  themeButton.setAttribute(
    "aria-label",
    isLight ? "Ativar tema escuro" : "Ativar tema claro"
  );

  if (themeColor) {
    themeColor.setAttribute("content", isLight ? "#f5f1fa" : "#101015");
  }

  updateProfilePhoto(theme);

  if (savePreference) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      // A troca de tema continua funcionando sem armazenamento local.
    }
  }
}

themeButton.addEventListener("click", () => {
  const currentTheme = document.body.classList.contains("light")
    ? "light"
    : "dark";

  applyTheme(currentTheme === "light" ? "dark" : "light");
});

// Se uma foto não carregar, tenta a foto pública do perfil GitHub.
profilePhoto.addEventListener("error", () => {
  if (profilePhoto.dataset.showingFallback === "true") return;

  const fallback = profilePhoto.dataset.fallbackSrc;
  if (!fallback) return;

  profilePhoto.dataset.showingFallback = "true";
  profilePhoto.src = fallback;
});

// Restaura o tema escolhido anteriormente.
let initialTheme = "dark";

try {
  const savedTheme = localStorage.getItem(THEME_KEY);

  if (savedTheme === "light" || savedTheme === "dark") {
    initialTheme = savedTheme;
  }
} catch (error) {
  // Mantém o tema escuro como padrão.
}

applyTheme(initialTheme, false);