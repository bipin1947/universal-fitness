(() => {

    const filters = document.querySelectorAll(".gallery-filter");

    const tiles = Array.from(
        document.querySelectorAll(".gallery-tile")
    );

    const count = document.getElementById("gallery-count");

    const lightbox = document.getElementById("gallery-lightbox");

    const viewerImage = document.getElementById("lightbox-image");

    const viewerTitle = document.getElementById("lightbox-title");

    const viewerCount = document.getElementById("lightbox-count");

    const download = document.getElementById("download-photo");

    let visibleTiles = tiles.slice();

    let currentIndex = 0;

    // Category Filtering

    function filterGallery(category) {

        tiles.forEach(tile => {

            tile.hidden =
                category !== "all" &&
                tile.dataset.category !== category;

        });

        visibleTiles = tiles.filter(tile => !tile.hidden);

        filters.forEach(button => {

            const active =
                button.dataset.filter === category;

            button.classList.toggle("selected", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

        count.textContent = visibleTiles.length +
            (visibleTiles.length === 1 ? " photo" : " photos");

    }

    filters.forEach(button => {

        button.addEventListener("click", () => {

            filterGallery(button.dataset.filter);

        });

    });

    // Full-Screen Image Viewer

    function showPhoto(index) {

        if (!visibleTiles.length) return;

        currentIndex =
            (index + visibleTiles.length) % visibleTiles.length;

        const tile = visibleTiles[currentIndex];

        const image = tile.querySelector("img");

        const source = image.getAttribute("src");

        viewerImage.src = source;

        viewerImage.alt = image.alt;

        viewerTitle.textContent =
            tile.querySelector(".gallery-title").textContent;

        viewerCount.textContent =
            (currentIndex + 1) + " / " + visibleTiles.length;

        // Save Image With Original Filename

        download.href = source;

        download.download = source.split("/").pop();

    }

    // Open Image Viewer

    tiles.forEach(tile => {

        tile.addEventListener("click", () => {

            showPhoto(visibleTiles.indexOf(tile));

            lightbox.showModal();

        });

    });

    // Previous Image

    document.getElementById("prev-photo")
        .addEventListener("click", () => {

            showPhoto(currentIndex - 1);

        });

    // Next Image

    document.getElementById("next-photo")
        .addEventListener("click", () => {

            showPhoto(currentIndex + 1);

        });

    // Close Image Viewer

    document.getElementById("close-lightbox")
        .addEventListener("click", () => {

            lightbox.close();

        });

    // Close When Clicking Outside

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {

            lightbox.close();

        }

    });

    // Keyboard Navigation

    document.addEventListener("keydown", event => {

        if (!lightbox.open) return;

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            showPhoto(currentIndex - 1);

        }

        if (event.key === "ArrowRight") {

            event.preventDefault();

            showPhoto(currentIndex + 1);

        }

    });

    // Show All Photos Initially

    filterGallery("all");

})();