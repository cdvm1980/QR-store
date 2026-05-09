
let products = [];

/* =========================
   🔓 NOTIFICACIONES (PERMISO UNA SOLA VEZ)
========================= */
if ("Notification" in window) {
  if (Notification.permission !== "granted") {
    Notification.requestPermission();
  }
}

/* =========================
   🔔 FUNCIÓN NOTIFICACIÓN
========================= */
function notify(message) {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("📦 Inventario Pro", {
      body: message
    });
  }
}

/* =========================
   ➕ AGREGAR PRODUCTO
========================= */
function addProduct() {
  const product = {
    id: Date.now(),
    line: document.getElementById("line").value,
    name: document.getElementById("name").value,
    desc: document.getElementById("desc").value,
    brand: document.getElementById("brand").value,
    buy: document.getElementById("buy").value,
    sell: document.getElementById("sell").value,
    stock: document.getElementById("stock").value
  };

  products.push(product);
  render();

  notify("Producto agregado: " + product.name);
}

/* =========================
   ❌ ELIMINAR PRODUCTO
========================= */
function deleteProduct(index) {
  const name = products[index].name;
  products.splice(index, 1);
  render();

  notify("Producto eliminado: " + name);
}

/* =========================
   📦 RENDER LISTA
========================= */
function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  products.forEach((p, i) => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>📦 Línea: ${p.line}</p>
      <p>📝 ${p.desc}</p>
      <p>🏷️ Marca: ${p.brand}</p>
      <p>💰 Compra: $${p.buy}</p>
      <p>💵 Venta: $${p.sell}</p>
      <p>📊 Stock: ${p.stock}</p>

      <button onclick="deleteProduct(${i})">❌ Eliminar</button>
    `;

    const qr = document.createElement("div");

    /* 🔳 QR con datos reales */
    const dataQR = JSON.stringify({
      name: p.name,
      line: p.line,
      desc: p.desc,
      brand: p.brand,
      buy: p.buy,
      sell: p.sell,
      stock: p.stock
    });

    QRCode.toCanvas(dataQR, function (err, canvas) {
      qr.appendChild(canvas);
    });

    div.appendChild(qr);
    list.appendChild(div);
  });
}

/* =========================
   🌙 MODO NOCTURNO
========================= */
function toggleDark() {
  document.body.classList.toggle("dark");
}

/* =========================
   📤 EXPORTAR CSV
========================= */
function exportToCSV() {
  let csv = "Linea,Nombre,Descripcion,Marca,Compra,Venta,Stock\n";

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

/* =========================
   📲 PWA SERVICE WORKER
========================= */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}