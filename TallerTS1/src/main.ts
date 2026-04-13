let seriesTable: HTMLElement = document.getElementById("series")!;
let averageText: HTMLElement = document.getElementById("average")!;

function showSeries(seriesList: Serie[]): void {
  for (let serie of seriesList) {
    let row: HTMLElement = document.createElement("tr");

    row.innerHTML =
      "<th scope='row'>" +
      serie.id +
      "</th><td>" +
      serie.name +
      "</td><td>" +
      serie.channel +
      "</td><td>" +
      serie.seasons +
      "</td>";

    seriesTable.appendChild(row);
  }
}

function getAverageSeasons(seriesList: Serie[]): number {
  let total: number = 0;

  for (let serie of seriesList) {
    total += serie.seasons;
  }

  return total / seriesList.length;
}

showSeries(series);
averageText.innerHTML = "Seasons average: " + getAverageSeasons(series).toFixed(2);
