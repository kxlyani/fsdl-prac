// const input = document.getElementById("note-input");
// const list = document.getElementById("notes-list");

// // Load notes when page opens
// window.onload = function () {
//     displayNotes();
// };

// function getNotes() {
//     return JSON.parse(localStorage.getItem("notes")) || [];
// }

// function saveNotes(notes) {
//     localStorage.setItem("notes", JSON.stringify(notes));
// }



// function deleteNote(index) {
//     const notes = getNotes();
//     notes.splice(index, 1);
//     saveNotes(notes);
//     displayNotes();
// }


window.onload = function (){
    displayNotes(); 
}

// function addNote() {
//     const noteText = input.value.trim();

//     if (noteText === "") return;

//     const notes = getNotes();
//     notes.push(noteText);
//     saveNotes(notes);

//     input.value = "";
//     displayNotes();
// }

function saveNotes(notes) {
    localStorage.setItem("notes", JSON.stringify(notes))
}

function getNotes(){
    return JSON.parse(localStorage.getItem("notes")) || [];
}

function addNote() {
  const userInput = document.getElementById("note-input").value.trim();

  if (userInput === "") return;

  const notes = getNotes();
  notes.push(userInput);

  saveNotes(notes);
  console.log(`note added ${userInput}`)

  document.getElementById("note-input").value = "";
  displayNotes();
}

function displayNotes() {
    const notes = getNotes();
    const list = document.getElementById("notes-list");
    list.innerHTML = "";

    notes.forEach((note, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${note}
            <button onclick="deleteNote(${index})">Delete</button>
        `;

        list.appendChild(li);
    });

}


// function displayNotes() {
//     const notes = getNotes();
//     list.innerHTML = "";

//     notes.forEach((note, index) => {
//         const li = document.createElement("li");

//         li.innerHTML = `
//             ${note}
//             <button onclick="deleteNote(${index})">Delete</button>
//         `;

//         list.appendChild(li);
//     });
// }

function deleteNote(index){
    const notes = getNotes();

    notes.splice(index, 1);
    saveNotes(notes);
    displayNotes();
}