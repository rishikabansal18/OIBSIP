function convertTemp() {
  let temp = document.getElementById("tempInput").value;
  let unit = document.getElementById("unitSelect").value;
  let result = document.getElementById("result");

  // Validate input
  if (isNaN(temp) || temp === "") {
    result.innerHTML = "Please enter a valid number!";
    return;
  }

  temp = parseFloat(temp);
  let converted = "";

  if (unit === "C") {
    let f = (temp * 9/5) + 32;
    let k = temp + 273.15;
    converted = `${temp}°C = ${f.toFixed(2)}°F | ${k.toFixed(2)}K`;
  } else if (unit === "F") {
    let c = (temp - 32) * 5/9;
    let k = c + 273.15;
    converted = `${temp}°F = ${c.toFixed(2)}°C | ${k.toFixed(2)}K`;
  } else if (unit === "K") {
    let c = temp - 273.15;
    let f = (c * 9/5) + 32;
    converted = `${temp}K = ${c.toFixed(2)}°C | ${f.toFixed(2)}°F`;
  }

  result.innerHTML = converted;
}
