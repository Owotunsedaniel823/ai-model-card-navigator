// Show and Hide Details

const buttons = document.querySelectorAll(".toggleBtn");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const details = button.nextElementSibling;

        if(details.style.display === "block"){
            details.style.display = "none";
            button.textContent = "Show Details";
        } else {
            details.style.display = "block";
            button.textContent = "Hide Details";
        }

    });

});


// Search Functionality

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {

    const searchValue = searchInput.value.toLowerCase();

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        const title = card.querySelector("h2")
                          .textContent
                          .toLowerCase();

        if(title.includes(searchValue)){
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});