function years(startYear, endYear) {
    let mainSelect = document.createElement("select");
    for (let year = startYear; year <= endYear; year++) {
        let opt = document.createElement("option");
        opt.setAttribute("value", year);
        opt.textContent = year;
        mainSelect.append(opt);
    }

    document.body.appendChild(mainSelect);
}

years(2000, 2026);