let seriesTable: HTMLElement = document.getElementById("series")!;
let averageText: HTMLElement = document.getElementById("average")!;
let detailDiv: HTMLElement = document.getElementById("serie-detail")!;

function showSeries(seriesList: Serie[]): void {
  for (let serie of seriesList) {
    let row: HTMLElement = document.createElement("tr");

    row.innerHTML =
      "<th scope='row'>" +
      serie.id +
      "</th><td><span class='serie-name' data-id='" +
      serie.id +
      "'>" +
      serie.name +
      "</span></td><td>" +
      serie.channel +
      "</td><td>" +
      serie.seasons +
      "</td>";

    seriesTable.appendChild(row);
  }

  addClickEvents();
}

function addClickEvents(): void {
  let names: NodeListOf<Element> = document.querySelectorAll(".serie-name");

  names.forEach(function (nameElement: Element): void {
    nameElement.addEventListener("click", function (): void {
      let id: number = Number(nameElement.getAttribute("data-id"));
      let selectedSerie: Serie | undefined = findSerieById(id);

      if (selectedSerie !== undefined) {
        showDetail(selectedSerie);
      }
    });
  });
}

function findSerieById(id: number): Serie | undefined {
  for (let serie of series) {
    if (serie.id === id) {
      return serie;
    }
  }

  return undefined;
}

function showDetail(serie: Serie): void {
  detailDiv.innerHTML =
    "<div class='card'>" +
    "<img class='card-img-top' src='" +
    serie.poster +
    "' alt='" +
    serie.name +
    "'>" +
    "<div class='card-body'>" +
    "<h5 class='card-title'>" +
    serie.name +
    "</h5>" +
    "<p class='card-text'>" +
    serie.description +
    "</p>" +
    "<a href='" +
    serie.webPage +
    "' target='_blank'>" +
    serie.webPage +
    "</a>" +
    "</div>" +
    "</div>";
}

function getAverageSeasons(seriesList: Serie[]): number {
  let total: number = 0;

  for (let serie of seriesList) {
    total += serie.seasons;
  }

  return total / seriesList.length;
}

showSeries(series);
showDetail(series[0]);
averageText.innerHTML = "Seasons average: " + getAverageSeasons(series).toFixed(2);
