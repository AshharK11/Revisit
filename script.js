const form = document.getElementById("problemForm");
form.addEventListener("submit", function(event){
    event.preventDefault();
    const name = document.getElementById("ProblemName").value;
    const link = document.getElementById("link").value;
    const difficulty = document.getElementById("Diff").value;
    const topic = document.getElementById("TN").value;
    const date = document.getElementById("date").value;
    const struggled = document.getElementById("Strug").checked;

    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    const nameLink = document.createElement("a");
    nameLink.href = link;
    nameLink.textContent = name;
    nameCell.append(nameLink);
    row.append(nameCell)

    const diffCell = document.createElement("td");
    diffCell.textContent = difficulty;
    row.append(diffCell);

    const topicCell = document.createElement("td");
    topicCell.textContent = topic;
    row.append(topicCell);

    const dateCell = document.createElement("td");
    dateCell.textContent = date;
    row.append(dateCell);

    const struggleCell = document.createElement("td");
    struggleCell.textContent = struggled ? "Yes" : "No";
    row.append(struggleCell);

    document.getElementById("problemList").append(row);
    form.reset();

console.log(name, link, difficulty, topic, date, struggled);
})