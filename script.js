
let products = [];

/* 🔔 notificaciones */
if ("Notification" in window && Notification.permission !== "granted") {
  Notification.requestPermission();
}

function notify(msg) {
  if (Notification.permission === "granted") {
    new Notification("📦 Inventario", { body: msg });
  }
}

/* ➕ agregar */
function addProduct() {
  const p = {
    id: Date.now(),
    line: line.value,
    name: name.value,
    desc: desc.value,
    brand: brand.value,
    buy: buy.value,
    sell: sell.value,
    stock: stock.value
  };

  products.push(p);
  render();

  notify("Agregado: " + p.name);
}

/* ❌ eliminar */
function deleteProduct(i) {
  notify("Eliminado: " + products[i].name);
  products.splice(i, 1);
  render();
}

/* 📦 render */
function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  products.forEach((p, i) => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>${p.line}</p>
      <p>${p.desc}</p>
      <p>${p.brand}</p>
      <p>$${p.sell}</p>
      <p>Stock: ${p.stock}</p>
      <button onclick="deleteProduct(${i})">❌</button>
    `;

    const qr = document.createElement("div");

    const data = JSON.stringify(p);

    QRCode.toCanvas(data, function (err, canvas) {
      qr.appendChild(canvas);
    });

    div.appendChild(qr);
    list.appendChild(div);
  });
}

/* 🌙 modo oscuro */
function toggleDark() {
  document.body.classList.toggle("dark");
}

/* 📤 CSV */
function exportToCSV() {
  let csv = "Linea,Nombre,Desc,Marca,Compra,Venta,Stock\n";

  products.forEach(p => {
    csv += `${p.line},${p.name},${p.desc},${p.brand},${p.buy},${p.sell},${p.stock}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "inventario.csv";
  a.click();
}

/* 📲 PWA */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}