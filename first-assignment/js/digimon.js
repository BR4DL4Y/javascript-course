const DIGIMON_URL = "https://digimon-api.vercel.app/api/digimon";
let digimonData = [];

$(function () {
  $("#load-digimon").on("click", function () {
    loadDigimon();
  });

  $("#digimon-search").on("input", function () {
    const query = $(this).val().toLowerCase().trim();
    const filtered = digimonData.filter(function (item) {
      return (
        item.name.toLowerCase().includes(query) ||
        item.level.toLowerCase().includes(query)
      );
    });

    renderDigimon(filtered);
    $("#digimon-status").text(
      `Showing ${filtered.length} of ${digimonData.length} Digimon.`
    );
  });
});

function loadDigimon() {
  $("#digimon-status").text("Loading data...");
  $("#digimon-list").empty();

  fetch(DIGIMON_URL)
    .then(function (res) {
      if (!res.ok) throw new Error("API error");
      return res.json();
    })
    .then(function (data) {
      digimonData = data.slice(0, 24);
      renderDigimon(digimonData);
      $("#digimon-status").text(`Loaded ${digimonData.length} Digimon.`);
    })
    .catch(function () {
      $("#digimon-status").text("Could not load Digimon data.");
    });
}

function renderDigimon(list) {
  const $list = $("#digimon-list");
  $list.empty();

  if (list.length === 0) {
    $list.append("<p>No matches found.</p>");
    return;
  }

  list.forEach(function (item) {
    const $card = $('<article class="digimon-card"></article>');
    $card.append($("<img>").attr({ src: item.img, alt: item.name }));
    $card.append($("<h3></h3>").text(item.name));
    $card.append($("<p></p>").text("Level: " + item.level));
    $list.append($card);
  });
}
