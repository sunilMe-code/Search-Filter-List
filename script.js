let search = document.getElementById("search");
let list = document.querySelectorAll("#list li");



search.addEventListener("input", () => {
    const value = search.value.toLowerCase();

    list.forEach((item) => {
        const text = item.textContent.toLowerCase();

        if (text.includes(value)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });

});


