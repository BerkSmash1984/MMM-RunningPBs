Module.register("MMM-RunningPBs", {
    defaults: {
        personalBests: {}
    },

    getStyles: function () {
        return ["MMM-RunningPBs.css"];
    },

    start: function () {
        this.loaded = false;
    },

    getDom: function () {
        const wrapper = document.createElement("div");

        if (!this.loaded) {
            wrapper.innerHTML = "Loading personal bests...";
            return wrapper;
        }

        const pbTable = document.createElement("table");
        pbTable.className = "pb-table";

        // Add table header
        const headerRow = document.createElement("tr");
        ["Distance", "Time", "Date"].forEach((heading) => {
            const header = document.createElement("th");
            header.innerHTML = heading;
            headerRow.appendChild(header);
        });
        pbTable.appendChild(headerRow);

        // Add personal bests
        Object.entries(this.config.personalBests).forEach(([distance, record]) => {
            const row = document.createElement("tr");

            const distanceCell = document.createElement("td");
            distanceCell.innerHTML = distance;
            row.appendChild(distanceCell);

            const timeCell = document.createElement("td");
            timeCell.innerHTML = record.time;
            row.appendChild(timeCell);

            const dateCell = document.createElement("td");
            dateCell.innerHTML = record.date;
            row.appendChild(dateCell);

            pbTable.appendChild(row);
        });

        wrapper.appendChild(pbTable);
        return wrapper;
    },

    notificationReceived: function (notification) {
        if (notification === "MODULE_DOM_CREATED") {
            this.loaded = true;
            this.updateDom();
        }
    }
});
