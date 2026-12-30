(() => {

    const buttons = document.querySelectorAll(".billing-btn");

    const cards = document.querySelectorAll(".plan-card");

    const status = document.getElementById("pricing-status");

    const durations = {

        monthly: "1 month",

        quarterly: "3 months",

        yearly: "12 months"

    };

    // Update Membership Prices

    function updatePrices(period) {

        if (!Object.hasOwn(durations, period)) return;

        cards.forEach(card => {

            const amount = Number(card.dataset[period]);

            const plan = card.dataset.plan;

            // Update Price

            card.querySelector(".plan-price").textContent =
                "₹" + amount.toLocaleString("en-IN");

            // Update Membership Duration

            card.querySelector(".plan-duration").textContent =
                "/ " + durations[period];

            // Update Choose Plan Link

            card.querySelector(".plan-button").href =
                "contact.html?plan=" + encodeURIComponent(plan) +
                "&duration=" + encodeURIComponent(period);

        });

        // Update Active Button

        buttons.forEach(button => {

            const active = button.dataset.period === period;

            button.classList.toggle("selected", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

        if (status) {

            status.textContent = "Showing " +
                durations[period] + " membership prices.";

        }

    }

    // Membership Duration Click Event

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            updatePrices(button.dataset.period);

        });

    });

    // Default Monthly Pricing

    updatePrices("monthly");

})();