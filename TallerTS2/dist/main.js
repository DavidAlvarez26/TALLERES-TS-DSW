"use strict";
var seriesTable = document.getElementById("series");
var averageText = document.getElementById("average");
var detailDiv = document.getElementById("serie-detail");
function showSeries(seriesList) {
    for (var _i = 0, seriesList_1 = seriesList; _i < seriesList_1.length; _i++) {
        var serie = seriesList_1[_i];
        var row = document.createElement("tr");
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
function addClickEvents() {
    var names = document.querySelectorAll(".serie-name");
    names.forEach(function (nameElement) {
        nameElement.addEventListener("click", function () {
            var id = Number(nameElement.getAttribute("data-id"));
            var selectedSerie = findSerieById(id);
            if (selectedSerie !== undefined) {
                showDetail(selectedSerie);
            }
        });
    });
}
function findSerieById(id) {
    for (var _i = 0, series_1 = series; _i < series_1.length; _i++) {
        var serie = series_1[_i];
        if (serie.id === id) {
            return serie;
        }
    }
    return undefined;
}
function showDetail(serie) {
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
function getAverageSeasons(seriesList) {
    var total = 0;
    for (var _i = 0, seriesList_2 = seriesList; _i < seriesList_2.length; _i++) {
        var serie = seriesList_2[_i];
        total += serie.seasons;
    }
    return total / seriesList.length;
}
showSeries(series);
showDetail(series[0]);
averageText.innerHTML = "Seasons average: " + getAverageSeasons(series).toFixed(2);
