let products = [];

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
}

function deleteProduct(index) {
  products.splice(index, 1);
  render();
}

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
      <p>📊 Existencia: ${p.stock}</p>

      <button onclick="deleteProduct(${i})">❌ Quitar</button>
    `;

    const qr = document.createElement("div");

    QRCode.toCanvas(p.id.toString(), function (err, canvas) {
      qr.appendChild(canvas);
    });

    div.appendChild(qr);
    list.appendChild(div);
  });
}