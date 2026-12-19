const DIGIMON_API_URL = "https://digimon-api.vercel.app/api/digimon";
const DIGIMON_LIMIT = 24;
let digimonCollection = [];

$(function () {
  $("#load-digimon").on("click", loadDigimon);

  $("#digimon-search").on("input", function () {
    const query = $(this).val().trim().toLowerCase();
    const filteredDigimon = digimonCollection.filter(function (digimon) {
      return (
        digimon.name.toLowerCase().includes(query) ||
        digimon.level.toLowerCase().includes(query)
      );
    });

    renderDigimon(filteredDigimon);
    updateStatus(`Mostrando ${filteredDigimon.length} de ${digimonCollection.length} Digimon.`);
  });
});

function loadDigimon() {
  const $button = $("#load-digimon");
  $button.prop("disabled", true).text("Cargando...");
  $("#digimon-search").prop("disabled", true);
  $("#digimon-list").empty().attr("aria-busy", "true");
  updateStatus("Consultando la API de Digimon...");

  fetch(DIGIMON_API_URL)
    .then(function (response) {
      if (!response.ok) throw new Error(`La API respondió con estado ${response.status}.`);
      return response.json();
    })
    .then(function (data) {
      if (!Array.isArray(data)) throw new Error("La API devolvió datos con un formato inesperado.");

      digimonCollection = data.slice(0, DIGIMON_LIMIT).filter(function (digimon) {
        return (
          digimon &&
          typeof digimon.name === "string" &&
          typeof digimon.level === "string" &&
          typeof digimon.img === "string" &&
          digimon.img.trim() !== ""
        );
      });

      renderDigimon(digimonCollection);
      $("#digimon-search").prop("disabled", digimonCollection.length === 0);
      updateStatus(`Se cargaron ${digimonCollection.length} Digimon.`);
    })
    .catch(function (error) {
      console.error("No se pudieron cargar los datos de Digimon:", error);
      digimonCollection = [];
      updateStatus("No se pudieron cargar los datos. Revisa tu conexión e inténtalo de nuevo.");
    })
    .finally(function () {
      $button.prop("disabled", false).text("Cargar datos");
      $("#digimon-list").attr("aria-busy", "false");
    });
}

function renderDigimon(digimonList) {
  const $list = $("#digimon-list").empty();

  if (digimonList.length === 0) {
    $list.append(
      $("<p>").addClass("empty-state").text(
        digimonCollection.length === 0
          ? "Los Digimon aparecerán aquí cuando cargues los datos."
          : "No se encontraron Digimon con ese filtro."
      )
    );
    return;
  }

  digimonList.forEach(function (digimon) {
    const $card = $("<article>").addClass("digimon-card");
    const $image = $("<img>").attr({
      src: digimon.img,
      alt: `Imagen de ${digimon.name}`,
      loading: "lazy"
    });
    const $details = $("<div>").addClass("card-details");

    $details.append($("<p>").addClass("card-label").text("Digimon"));
    $details.append($("<h2>").text(digimon.name));
    $details.append($("<p>").addClass("level-badge").text(digimon.level));
    $card.append($image, $details);
    $list.append($card);
  });
}

function updateStatus(message) {
  $("#digimon-status").text(message);
}
