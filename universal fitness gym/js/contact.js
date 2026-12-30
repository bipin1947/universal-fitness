(() => {

    // Add Your Real Gym Email Here

    const gymEmail = "";

    // Select Form Elements

    const form = document.getElementById("contact-form");

    const interest = document.getElementById("interest");

    const plan = document.getElementById("plan");

    const duration = document.getElementById("duration");

    const trainer = document.getElementById("trainer");

    const planField = document.getElementById("plan-field");

    const durationField = document.getElementById("duration-field");

    const trainerField = document.getElementById("trainer-field");

    const result = document.getElementById("enquiry-result");

    const preview = document.getElementById("enquiry-preview");

    const emailLink = document.getElementById("email-enquiry");

    const status = document.getElementById("form-status");

    // Display Gym Email

    if (gymEmail) {

        document.getElementById("gym-email").textContent =
            gymEmail;

    }

    // Show Fields Based on User Selection

    function updateFields() {

        const membershipSelected =
            interest.value === "membership";

        const trainerSelected =
            interest.value === "trainer";

        planField.hidden = !membershipSelected;

        durationField.hidden = !membershipSelected;

        trainerField.hidden = !trainerSelected;

        plan.required = membershipSelected;

        plan.disabled = !membershipSelected;

        duration.disabled = !membershipSelected;

        trainer.disabled = !trainerSelected;

    }

    // Get Selected Membership or Trainer

    const params = new URLSearchParams(
        window.location.search
    );

    // Automatically Select Membership

    if (["basic", "standard", "premium"]
        .includes(params.get("plan"))) {

        interest.value = "membership";

        plan.value = params.get("plan");

        if (["monthly", "quarterly", "yearly"]
            .includes(params.get("duration"))) {

            duration.value = params.get("duration");

        }

    }

    // Automatically Select Trainer

    else if (["aarav", "riya", "kabir"]
        .includes(params.get("trainer"))) {

        interest.value = "trainer";

        trainer.value = params.get("trainer");

    }

    // Update Fields

    interest.addEventListener("change", updateFields);

    updateFields();

    function labelOf(select) {

        return select.options[select.selectedIndex].text;

    }

    // Form Submission

    form.addEventListener("submit", event => {

        event.preventDefault();

        const data = new FormData(form);

        const lines = [

            "Universal Fitness Enquiry",

            "Name: " + data.get("fullName"),

            "Email: " + data.get("email"),

            "Phone: " +
                (data.get("phone") || "Not provided"),

            "Interest: " + labelOf(interest)

        ];

        // Add Membership Information

        if (interest.value === "membership") {

            lines.push("Plan: " + labelOf(plan));

            lines.push("Duration: " + labelOf(duration));

        }

        // Add Trainer Information

        if (interest.value === "trainer") {

            lines.push("Trainer: " + labelOf(trainer));

        }

        lines.push(
            "",
            "Message:",
            data.get("message")
        );

        preview.value = lines.join("\n");

        // Prepare Email Draft

        if (gymEmail) {

            emailLink.href = "mailto:" + gymEmail +
                "?subject=" +
                encodeURIComponent("Universal Fitness Enquiry") +
                "&body=" +
                encodeURIComponent(preview.value);

            emailLink.hidden = false;

        } else {

            emailLink.hidden = true;

        }

        // Display Enquiry Result

        result.hidden = false;

        status.textContent =
            "Enquiry prepared. No message has been sent.";

        result.scrollIntoView({

            behavior: "smooth",

            block: "nearest"

        });

    });

    // Copy Enquiry

    document.getElementById("copy-enquiry")
        .addEventListener("click", async () => {

            try {

                await navigator.clipboard.writeText(
                    preview.value
                );

                status.textContent =
                    "Enquiry copied. You can now paste it into a message.";

            } catch {

                preview.focus();

                preview.select();

                status.textContent =
                    "Text selected. Press Ctrl+C or Copy to copy your enquiry.";

            }

        });

})();