const API_KEY = "9e419b8fb1cb451b89eda4fd7d186f56";

const categories = [
  "business",
  "entertainment",
  "general",
  "health",
  "science",
  "sports",
  "technology"
];

let lastCategory = null;

// ------------------------------------
// Escoger categoría aleatoria sin repetir
// ------------------------------------
function getRandomCategory() {
  let category;
  do {
    category = categories[Math.floor(Math.random() * categories.length)];
  } while (category === lastCategory);

  lastCategory = category;
  return category;
}

// ------------------------------------
// SKELETON LOADER
// ------------------------------------
function showSkeletonLoader(amount = 6) {
  const newsContainer = document.getElementById("news-container");
  newsContainer.innerHTML = "";

  for (let i = 0; i < amount; i++) {
    const skeleton = document.createElement("article");
    skeleton.className = "skeleton-card";

    skeleton.innerHTML = `
      <div class="skeleton image"></div>
      <div class="skeleton title"></div>
      <div class="skeleton text"></div>
      <div class="skeleton text"></div>
    `;

    newsContainer.appendChild(skeleton);
  }
}

function showLoader() {
  showSkeletonLoader();
}

// ------------------------------------
// Mostrar mensaje de error
// ------------------------------------
function displayError(message = "Error cargando noticias.") {
  const newsContainer = document.getElementById("news-container");
  newsContainer.innerHTML = `
    <p class="error">${message}</p>
  `;
}

// ------------------------------------
// Mostrar cuando no hay resultados
// ------------------------------------
function displayNoResults() {
  const newsContainer = document.getElementById("news-container");
  newsContainer.innerHTML = `
    <p class="no-results">No hay noticias disponibles en este momento.</p>
  `;
}

// ------------------------------------
// recortar textos largos
// ------------------------------------
function truncate(text, max = 140) {
  return text && text.length > max ? text.substring(0, max) + "..." : text;
}

// ------------------------------------
// Mostrar noticias reales
// ------------------------------------
function displayNews(articles) {
  const newsContainer = document.getElementById("news-container");
  newsContainer.innerHTML = "";

  articles.forEach(article => {
    const card = document.createElement("article");
    card.className = "news__card";
    console.log(article);
    const imageUrl = article.urlToImage || "https://placehold.co/600x400?text=Sin+Imagen+Disponible";

    card.innerHTML = `
      <h3 class="card__title">
        <a class="card__link" href="${article.url ?? "#"}" target="_blank" rel="noopener noreferrer">
          ${article.title}
        </a>
      </h3>

      <img class="card__image" src="${imageUrl}" alt="Imagen de noticia">

      <p class="card__content">
        ${truncate(article.description || "Sin descripción disponible.")}
      </p>
    `;

    newsContainer.appendChild(card);
  });
}

// ------------------------------------
// Lógica principal para cargar noticias
// ------------------------------------
async function fetchNews() {
  showLoader();

  const category = getRandomCategory();
  const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${API_KEY}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      displayError("La API no está disponible en este momento.");
      return;
    }

    const data = await response.json();

    if (!data.articles || data.articles.length === 0) {
      displayNoResults();
      return;
    }

    displayNews(data.articles);

  } catch (error) {
    console.error("Error cargando API:", error);
    displayError("Hubo un error de conexión. Intenta de nuevo.");
  }
}

// ------------------------------------
// Botón refresh sin recargar la página
// ------------------------------------
document
  .querySelector(".news__refresh-button")
  .addEventListener("click", fetchNews);

// cargar al inicio
fetchNews();
