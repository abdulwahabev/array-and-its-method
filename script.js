//  for simple alert
document.getElementById("simpleAlert").addEventListener("click", () => {
  alertUserName();
});

//  for print
document.getElementById("printName").addEventListener("click", () => {
  printUserName();
});

//  for print city
document.getElementById("printCities").addEventListener("click", () => {
  printCity();
});

// add for city
document.getElementById("addCity").addEventListener("click", () => {
  addCity();
});

// for table
document.getElementById("generateTable").addEventListener("click", () => {
  generateTable();
});

// make the button for clear inputs
document.getElementById("clearButton").addEventListener("click", () => {
  document.getElementById("textInput").value = "";
});

// only clear ouptput result
document.getElementById("clearOutput").addEventListener("click", () => {
  document.getElementById("outputResult").innerHTML = "";
});

// make for simple alert
function alertUserName() {
  let textInputUser = document.getElementById("textInput").value;
  console.log(textInputUser);

  if (textInputUser === "") {
    alert("Please type your name");
    return;
  }
  document.getElementById("outputResult").innerHTML = textInputUser;
  document.getElementById("outputResult").style.textAlign = "center";
}

// make for userName
function printUserName() {
  let textInputUser = document.getElementById("textInput").value;
  console.log(textInputUser);

  if (textInputUser === "") {
    alert("Please type your name");
    return;
  }
  document.getElementById("outputResult").innerHTML = textInputUser;
  document.getElementById("outputResult").style.textAlign = "center";
}

// make for print city
function printCity() {
  let originalString = document.getElementById("originalString").innerHTML;
  document.getElementById("outputResult").innerHTML = originalString;
  document.getElementById("outputResult").style.textAlign = "center";
}

// make in which adding the city
let cities = [];

function addCity() {
  let takingCity = document.getElementById("textInput").value;

  if (!takingCity) {
    alert("Please enter city name");
    return;
  }
  cities.push(takingCity);
  console.log("Cities Array:", cities);

  let output = document.getElementById("outputResult");
  output.innerHTML = "";

  for (let i = 0; i < cities.length; i++) {
    output.innerHTML += (i + 1) + ": " + cities[i] + "<br>";
    console.log(i + 1, cities[i]);
  }
  document.getElementById("textInput").value = "";
}


// generate the table
function generateTable() {
  let num = document.getElementById("textInput").value;

  if (num === "") {
    alert("Please enter a valid number");
    return;
  }

  // Create table HTML
  let tableHTML = `<table>`;
  for (let i = 1; i <= 10; i++) {
    tableHTML += `<tr><td>${num} * ${i} = ${num * i}</td></tr>`;
  }
  document.getElementById("outputResult").innerHTML = tableHTML;
  document.getElementById("outputResult").style.display = "flex";
  document.getElementById("outputResult").style.justifyContent = "center";
}
