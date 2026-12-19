const POKEMON_API = "https://pokeapi.co/api/v2/pokemon";
const POKEMON_PAGE_SIZE = 20;

const pokemonStatus = document.querySelector("#pokemon-status");
const pokemonList = document.querySelector("#pokemon-list");
const searchForm = document.querySelector("#pokemon-search-form");
const searchInput = document.querySelector("#pokemon-search");
const resetButton = document.querySelector("#pokemon-reset");
const previousButton = document.querySelector("#pokemon-previous");
const nextButton = document.querySelector("#pokemon-next");
const pageLabel = document.querySelector("#pokemon-page");

let currentOffset = 0;
let totalPokemon = 0;
let isSearching = false;

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const query = searchInput.value.trim().toLowerCase();
  if (query) searchPokemon(query);
});

resetButton.addEventListener("click", function () {
  searchInput.value = "";
  isSearching = false;
  currentOffset = 0;
  loadPokemonPage();
});

previousButton.addEventListener("click", function () {
  if (currentOffset >= POKEMON_PAGE_SIZE) {
    currentOffset -= POKEMON_PAGE_SIZE;
    loadPokemonPage();
  }
});

nextButton.addEventListener("click", function () {
  if (currentOffset + POKEMON_PAGE_SIZE < totalPokemon) {
    currentOffset += POKEMON_PAGE_SIZE;
    loadPokemonPage();
  }
});

async function loadPokemonPage() {
  isSearching = false;
  setLoading(true, "Loading Pokémon...");
  pokemonList.replaceChildren();
  pageLabel.textContent = "";

  try {
    const response = await fetch(
      `${POKEMON_API}?limit=${POKEMON_PAGE_SIZE}&offset=${currentOffset}`
    );
    if (!response.ok) throw new Error("Could not retrieve the Pokémon list.");
    const data = await response.json();
    totalPokemon = data.count;

    const pokemon = await Promise.all(
      data.results.map(async function (item) {
        const detailResponse = await fetch(item.url);
        if (!detailResponse.ok) throw new Error(`Could not load ${item.name}.`);
        return detailResponse.json();
      })
    );

    renderPokemon(pokemon);
    const firstPokemon = currentOffset + 1;
    const lastPokemon = Math.min(currentOffset + pokemon.length, totalPokemon);
    pokemonStatus.textContent = `Showing Pokémon ${firstPokemon}–${lastPokemon} of ${totalPokemon}.`;
    pageLabel.textContent = `Page ${Math.floor(currentOffset / POKEMON_PAGE_SIZE) + 1}`;
    previousButton.disabled = currentOffset === 0;
    nextButton.disabled = currentOffset + POKEMON_PAGE_SIZE >= totalPokemon;
  } catch (error) {
    showError(error);
  } finally {
    setLoading(false);
  }
}

async function searchPokemon(query) {
  isSearching = true;
  setLoading(true, `Searching for "${query}"...`);
  pokemonList.replaceChildren();

  try {
    const response = await fetch(`${POKEMON_API}/${encodeURIComponent(query)}`);
    if (response.status === 404) {
      pokemonStatus.textContent = `No Pokémon found for "${query}". Try an exact name or Pokédex number.`;
      pageLabel.textContent = "";
      previousButton.disabled = true;
      nextButton.disabled = true;
      return;
    }
    if (!response.ok) throw new Error("Could not search Pokémon right now.");

    const pokemon = await response.json();
    renderPokemon([pokemon]);
    pokemonStatus.textContent = `Found ${formatName(pokemon.name)}.`;
    pageLabel.textContent = "Search result";
    previousButton.disabled = true;
    nextButton.disabled = true;
  } catch (error) {
    showError(error);
  } finally {
    setLoading(false);
  }
}

function renderPokemon(pokemon) {
  const cards = pokemon.map(function (item) {
    const card = document.createElement("article");
    card.className = "pokemon-card";

    const image = document.createElement("img");
    image.src =
      item.sprites.other?.["official-artwork"]?.front_default ||
      item.sprites.front_default ||
      "";
    image.alt = formatName(item.name);
    image.loading = "lazy";

    const number = document.createElement("p");
    number.className = "pokemon-number";
    number.textContent = `#${String(item.id).padStart(3, "0")}`;

    const name = document.createElement("h2");
    name.textContent = formatName(item.name);

    const types = document.createElement("p");
    types.className = "pokemon-types";
    types.textContent = item.types.map((entry) => formatName(entry.type.name)).join(" · ");

    card.append(image, number, name, types);
    return card;
  });

  pokemonList.replaceChildren(...cards);
}

function formatName(name) {
  return name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function setLoading(isLoading, message) {
  if (message) pokemonStatus.textContent = message;
  searchInput.disabled = isLoading;
  searchForm.querySelector('button[type="submit"]').disabled = isLoading;
  resetButton.disabled = isLoading;
  previousButton.disabled = isLoading || isSearching || currentOffset === 0;
  nextButton.disabled =
    isLoading || isSearching || currentOffset + POKEMON_PAGE_SIZE >= totalPokemon;
}

function showError(error) {
  console.error(error);
  pokemonStatus.textContent =
    "Could not load Pokémon. Check your internet connection and try again.";
  pageLabel.textContent = "";
}

loadPokemonPage();
