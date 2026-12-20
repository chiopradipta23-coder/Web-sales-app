const API_URL = "http://localhost:3000";

const form = document.getElementById("visitForm");
const output = document.getElementById("output");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    storeName: document.getElementById("storeName").value.trim(),
    items: [
      {
        name: document.getElementById("productName").value.trim(),
        price: Number(document.getElementById("price").value),
        qty: Number(document.getElementById("qty").value)
      }
    ],
    note: document.getElementById("note").value.trim()
  };

  try {
    const res = await fetch(`${API_URL}/api/visits`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    output.hidden = false;
    output.innerHTML = `
      <strong>No. Nota:</strong> ${data.id}<br/>
      <strong>Toko:</strong> ${data.storeName}<br/>
      <strong>Total:</strong> Rp ${Number(data.total).toLocaleString("id-ID")}<br/>
      <strong>Catatan:</strong> ${data.note || "-"}
    `;
  } catch (err) {
    output.hidden = false;
    output.textContent = "Gagal terhubung ke backend. Pastikan server.js sudah berjalan.";
  }
});
