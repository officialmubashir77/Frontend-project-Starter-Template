// Product Page Dropdown Toggle Functionality Start
// function toggleDropdown(menuId) {
//     const dropdownMenu = document.getElementById(menuId);
//     if (dropdownMenu.style.display === "none" || dropdownMenu.style.display === "") {
//         dropdownMenu.style.display = "block";
//     } else {
//         dropdownMenu.style.display = "none";
//     }
// }


// Product Page Dropdown Toggle Functionality Start
function toggleDropdown(menuId) {
    const dropdownMenu = document.getElementById(menuId);
    if (dropdownMenu.style.display === "none" || dropdownMenu.style.display === "") {
        dropdownMenu.style.display = "block";
    } else {
        dropdownMenu.style.display = "none";
    }
}

// Close Dropdown on Outside Click
document.addEventListener("click", function(event) {
    const dropdown = document.getElementById("DD_Colors");
    const button = document.querySelector(".btndd");

    if (!dropdown.contains(event.target) && !button.contains(event.target)) {
        dropdown.style.display = "none";
    }
});

// Search Filter Functionality
function filterColors(inputId, listId) {
    const input = document.getElementById(inputId);
    const filter = input.value.toLowerCase();
    const listItems = document.querySelectorAll(`#${listId} li`);

    listItems.forEach((item) => {
        const text = item.textContent || item.innerText;
        if (text.toLowerCase().indexOf(filter) > -1) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    });
}
// Product Page Dropdown Toggle Functionality end


// Banner Slider
$('.banner-slider').owlCarousel({
    loop: true,
    margin: 10,
    autoplay: true,
    nav: false,
    dots: true,
    responsive: {
        0: {
            items: 1
        },
        600: {
            items: 1
        },
        1000: {
            items: 1
        }
    }
});
// Featured Stores Slider
$('.featured-stores-slider').owlCarousel({
    loop: false,
    margin: 10,
    nav: true,
    navText: ["<svg width=\"16\" height=\"26\" viewBox=\"0 0 16 26\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n" +
    "<path d=\"M1.85409 12.6738L11.3267 3.15234C11.815 2.71289 12.5475 2.71289 12.9869 3.15234L14.11 4.27539C14.5494 4.71484 14.5494 5.44727 14.11 5.93555L6.59042 13.4551L14.11 21.0234C14.5494 21.5117 14.5494 22.2441 14.11 22.6836L12.9869 23.8066C12.5475 24.2461 11.815 24.2461 11.3267 23.8066L1.85409 14.2852C1.41464 13.8457 1.41464 13.1133 1.85409 12.6738Z\" fill=\"#333333\"/>\n" +
    "</svg>\n", "<svg width=\"16\" height=\"26\" viewBox=\"0 0 16 26\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n" +
    "<path d=\"M14.49 14.2852L5.0173 23.8066C4.52902 24.2461 3.7966 24.2461 3.35715 23.8066L2.2341 22.6836C1.79465 22.2441 1.79465 21.5117 2.2341 21.0234L9.75363 13.4551L2.2341 5.93555C1.79465 5.44727 1.79465 4.71484 2.2341 4.27539L3.35715 3.15234C3.7966 2.71289 4.52902 2.71289 5.0173 3.15234L14.49 12.6738C14.9294 13.1133 14.9294 13.8457 14.49 14.2852Z\" fill=\"#333333\"/>\n" +
    "</svg>\n"],
    dots: false,
    responsive: {
        0: {
            items: 1
        },
        600: {
            items: 2
        },
        1000: {
            items: 4
        }
    }
});
// Top Selling Slider
$('.top-selling-slider').owlCarousel({
    loop: false,
    margin: 20,
    nav: true,
    // stagePadding: 40,
    navText: ["<svg width=\"16\" height=\"26\" viewBox=\"0 0 16 26\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n" +
    "<path d=\"M1.85409 12.6738L11.3267 3.15234C11.815 2.71289 12.5475 2.71289 12.9869 3.15234L14.11 4.27539C14.5494 4.71484 14.5494 5.44727 14.11 5.93555L6.59042 13.4551L14.11 21.0234C14.5494 21.5117 14.5494 22.2441 14.11 22.6836L12.9869 23.8066C12.5475 24.2461 11.815 24.2461 11.3267 23.8066L1.85409 14.2852C1.41464 13.8457 1.41464 13.1133 1.85409 12.6738Z\" fill=\"#333333\"/>\n" +
    "</svg>\n", "<svg width=\"16\" height=\"26\" viewBox=\"0 0 16 26\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n" +
    "<path d=\"M14.49 14.2852L5.0173 23.8066C4.52902 24.2461 3.7966 24.2461 3.35715 23.8066L2.2341 22.6836C1.79465 22.2441 1.79465 21.5117 2.2341 21.0234L9.75363 13.4551L2.2341 5.93555C1.79465 5.44727 1.79465 4.71484 2.2341 4.27539L3.35715 3.15234C3.7966 2.71289 4.52902 2.71289 5.0173 3.15234L14.49 12.6738C14.9294 13.1133 14.9294 13.8457 14.49 14.2852Z\" fill=\"#333333\"/>\n" +
    "</svg>\n"],
    dots: false,
    responsive: {
        0: {
            items: 1
        },
        600: {
            items: 2
        },
        1000: {
            items: 4
        }
    }
});
// Sportswear  Slider
$('.sportswear-slider').owlCarousel({
    loop: false,
    margin: 20,
    nav: true,
    // stagePadding: 40,
    navText: ["<svg width=\"56\" height=\"66\" viewBox=\"0 0 56 66\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n" +
    "<rect width=\"55\" height=\"65\" transform=\"translate(0 0.390076)\" fill=\"black\" fill-opacity=\"0.8\"/>\n" +
    "<path d=\"M21.8541 32.2338L31.3267 22.7123C31.815 22.2729 32.5475 22.2729 32.9869 22.7123L34.11 23.8354C34.5494 24.2748 34.5494 25.0073 34.11 25.4955L26.5904 33.0151L34.11 40.5834C34.5494 41.0717 34.5494 41.8041 34.11 42.2436L32.9869 43.3666C32.5475 43.8061 31.815 43.8061 31.3267 43.3666L21.8541 33.8452C21.4146 33.4057 21.4146 32.6733 21.8541 32.2338Z\" fill=\"white\"/>\n" +
    "</svg>\n", "<svg width=\"56\" height=\"66\" viewBox=\"0 0 53 61\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n" +
    "<rect width=\"55\" height=\"65\" transform=\"translate(0.5 0.390076)\" fill=\"black\" fill-opacity=\"0.8\"/>\n" +
    "<path d=\"M31.8047 30.5541L24.2266 38.1713C23.8359 38.5229 23.25 38.5229 22.8984 38.1713L22 37.2729C21.6484 36.9213 21.6484 36.3354 22 35.9448L28.0156 29.8901L22 23.8745C21.6484 23.4838 21.6484 22.8979 22 22.5463L22.8984 21.6479C23.25 21.2963 23.8359 21.2963 24.2266 21.6479L31.8047 29.2651C32.1562 29.6166 32.1562 30.2026 31.8047 30.5541Z\" fill=\"white\"/>\n" +
    "</svg>\n"],
    dots: false,
    responsive: {
        0: {
            items: 1
        },
        600: {
            items: 1
        },
        1000: {
            items: 1
        }
    }
});

// You May Like Slider
$('.you-may-like-slider').owlCarousel({
    loop: false,
    margin: 20,
    nav: true,
    dots: false,
    responsive: {
        0: {
            items: 1
        },
        600: {
            items: 2
        },
        1000: {
            items: 3
        }
    }
})
// // Brandlogos Slider
window.addEventListener('load', function () {
    var windowWidth = window.innerWidth;

    if (windowWidth <= 991) {
        $('.brandlogos-slider').addClass('owl-carousel owl-theme');

        $('.brandlogos-slider').owlCarousel({
            loop: true,
            nav: false,
            dots: false,
            autoplay: true,
            autoplayTimeout: 3000,
            autoplayHoverPause: true,
            responsive: {
                0: {
                    items: 2
                },
                600: {
                    items: 4
                },
                1000: {
                    items: 5
                }
            }
        });
    }
});


