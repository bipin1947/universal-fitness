// Training Program Filters

(() => {

    const buttons = document.querySelectorAll(".filter-btn");

    const cards = document.querySelectorAll(".training-card");

    const groups = document.querySelectorAll(".program-group");

    const status = document.getElementById("program-status");

    // Filter Programs

    function filterPrograms(category) {

        let count = 0;

        cards.forEach(card => {

            const visible =
                category === "all" ||
                card.dataset.category === category;

            card.hidden = !visible;

            if (visible) {
                count++;
            }

        });

        // Hide Empty Program Groups

        groups.forEach(group => {

            const visibleCard = group.querySelector(
                ".training-card:not([hidden])"
            );

            group.hidden = !visibleCard;

        });

        // Update Active Button

        buttons.forEach(button => {

            const active =
                button.dataset.filter === category;

            button.classList.toggle("selected", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

        // Update Program Count

        if (status) {

            status.textContent =
                count + (count === 1 ? " program" : " programs");

        }

    }

    // Button Click Events

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            filterPrograms(button.dataset.filter);

        });

    });

    // Show All Programs Initially

    filterPrograms("all");

})();