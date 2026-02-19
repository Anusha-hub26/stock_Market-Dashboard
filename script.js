let currentPrice = 100;
let previousPrice = currentPrice;
let intervalId = null;

const priceElement = document.getElementById("price");
const changeElement = document.getElementById("change");
const trendElement = document.getElementById("trend");
const stockNameElement = document.getElementById("stockName");

let priceHistory = [];
let timeLabels = [];

const ctx = document.getElementById("stockChart").getContext("2d");

let chart = new Chart(ctx, {
  type: "line",
  data: {
    labels: timeLabels,
    datasets: [{
      label: "Stock Price",
      data: priceHistory,
      borderColor: "#00c6ff",
      tension: 0.3,
      fill: false
    }]
  }
});

function searchStock() {
  const symbol = document.getElementById("symbolInput").value.toUpperCase();
  if (!symbol) return;

  stockNameElement.textContent = symbol;

  // Reset simulation
  currentPrice = Math.random() * 200 + 50;
  previousPrice = currentPrice;

  priceHistory = [currentPrice];
  timeLabels = [new Date().toLocaleTimeString()];

  chart.data.labels = timeLabels;
  chart.data.datasets[0].data = priceHistory;
  chart.update();

  if (intervalId) clearInterval(intervalId);
  intervalId = setInterval(simulateMarket, 3000);
}

function simulateMarket() {
  previousPrice = currentPrice;

  const change = (Math.random() * 4 - 2);
  currentPrice += change;

  const difference = currentPrice - previousPrice;

  priceElement.textContent = "$" + currentPrice.toFixed(2);
  changeElement.textContent = difference.toFixed(2);

  updateTrend(difference);
  updateChart(currentPrice);
}

function updateTrend(difference) {
  if (difference > 0) {
    trendElement.textContent = "📈 Bullish";
    trendElement.className = "green";
    changeElement.className = "green";
  } 
  else if (difference < 0) {
    trendElement.textContent = "📉 Bearish";
    trendElement.className = "red";
    changeElement.className = "red";
  } 
  else {
    trendElement.textContent = "➖ Neutral";
    trendElement.className = "yellow";
    changeElement.className = "yellow";
  }
}

function updateChart(price) {
  const time = new Date().toLocaleTimeString();

  priceHistory.push(price);
  timeLabels.push(time);

  if (priceHistory.length > 10) {
    priceHistory.shift();
    timeLabels.shift();
  }

  chart.update();
}
