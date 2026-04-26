const userInput = document.getElementById("search-input")
const table = document.getElementById("tag-table")
const rows = table.getElementsByTagName("tr")

userInput.addEventListener("keyup", function () {
    const filter = userInput.value.toLowerCase();

    for(let i = 1; i < rows.length; i++){
        const text = rows[i].textContent.toLowerCase();

        if(text.includes(filter)){
            rows[i].style.display = ""
        } else {
            rows[i].style.display = "none"
        }
    }
})
