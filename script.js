const button = document.querySelector("#getQuotes");

button.addEventListener("click", function() {

    fetch("https://dummyjson.com/quotes")
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {

            const quotes = data.quotes;

            const container = document.querySelector("#quoteContainer");

            quotes.forEach(function(item) {

                const card = document.createElement("div");

                card.className = "quote-card";

                const quoteText = document.createElement("p");

                quoteText.textContent = item.quote;

                const author = document.createElement("p");

                author.textContent = "Author: " + item.author;

                card.appendChild(quoteText);

                card.appendChild(author);

                container.appendChild(card);

            });

        });

});