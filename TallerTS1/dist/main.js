"use strict";
var seriesTable = document.getElementById("series");
var averageText = document.getElementById("average");
function showSeries(seriesList) {
    for (var _i = 0, seriesList_1 = seriesList; _i < seriesList_1.length; _i++) {
        var serie = seriesList_1[_i];
        var row = document.createElement("tr");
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
function getAverageSeasons(seriesList) {
    var total = 0;
    for (var _i = 0, seriesList_2 = seriesList; _i < seriesList_2.length; _i++) {
        var serie = seriesList_2[_i];
        total += serie.seasons;
    }
    return total / seriesList.length;
}
showSeries(series);
averageText.innerHTML = "Seasons average: " + getAverageSeasons(series).toFixed(2);
