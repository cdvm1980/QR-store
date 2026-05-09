let products = [];

function addProduct() {
  const name = document.getElementById("productName").value;
  const price = document.getElementById("productPrice").value;

  if (!name || !price) return;

  const product = {
    id: Date.now(),
    name,
    price
  };

  products.push(product);
  render();
}

function render() {
  const container = document.getElementById("productList");
  container.innerHTML = "";

  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";

    const qrDiv = document.createElement("div");

    QRCode.toCanvas(p.id.toString(), function (err, canvas) {
      qrDiv.appendChild(canvas);
    });

    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
    `;

    div.appendChild(qrDiv);
    container.appendChild(div);
  });
}