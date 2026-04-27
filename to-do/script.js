// // Select root element
// const app = document.getElementById("app");

// // Utility function to render HTML
// function render(html) {
//   app.innerHTML = html;
// }

// // Example init
// function init() {
//   render(`<h2>App Loaded</h2>`);
// }

// init();

function addTask(){
    let input = document.getElementById("list-input")
    let task = input.value

    if(task === "") return;

    let li = document.createElement("li")
    li.innerHTML = `
        ${task}
        <button onclick="deleteTask(this)" id="delete-button">Delete</button>
    `

    document.getElementById("task-list").appendChild(li)
    console.log(`item ${task} added`)

    input.value = ""
    console.log("input cleared")
}

function deleteTask(btn){
    btn.parentElement.remove()
}