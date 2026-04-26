function createSkillBar(percentage, skillName) {
  const container = document.createElement("div");
  container.classList.add("container");

  const name = document.createElement("div");
  name.classList.add("class-name");
  name.innerText = skillName;

  const bar = document.createElement("div");
  bar.classList.add("class-bar");

  const bar2 = document.createElement("div");
  bar2.classList.add("class-bar2");
  bar2.innerText = percentage + "%";

  bar.appendChild(bar2);
  container.appendChild(name);
  container.appendChild(bar);

  document.getElementById("skill-container").appendChild(container);
  // Animate after render
  setTimeout(() => {
    bar2.style.width = percentage + "%";
  }, 100);
}

function getSkillBar() {
  const percentage = document.getElementById("input-percent").value;
  const skillName = document.getElementById("input-text").value;

  createSkillBar(percentage, skillName);
}
