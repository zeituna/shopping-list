const API_URL = "http://localhost:3000/items";

const form = document.getElementById("itemForm");
const nameInput = document.getElementById("name");
const quantityInput = document.getElementById("quantity");
const statusInput = document.getElementById("status");
const itemIdInput = document.getElementById("itemId");
const submitBtn = document.getElementById("submitBtn");
const tableBody = document.getElementById("itemsTable");

async function fetchItems() {
  const res = await fetch(API_URL);
  const items = await res.json();

  tableBody.innerHTML = "";

  items.forEach(item => {
    const badgeClass =
      item.status === "In Cart"
        ? "bg-success"
        : "bg-warning text-dark";

    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${item.name}</td>
      <td>${item.quantity}</td>
      <td>
        <span class="badge ${badgeClass}">
          ${item.status}
        </span>
      </td>
      <td class="text-center">
        <button class="btn btn-sm btn-info me-2 edit-btn">Edit</button>
        <button class="btn btn-sm btn-danger delete-btn">Delete</button>
      </td>
    `;

    tr.querySelector(".edit-btn")
      .addEventListener("click", () => editItem(item.id));

    tr.querySelector(".delete-btn")
      .addEventListener("click", () => deleteItem(item.id));

    tableBody.appendChild(tr);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const itemData = {
    name: nameInput.value.trim(),
    quantity: quantityInput.value.trim(),
    status: statusInput.value
  };

  const id = itemIdInput.value;

  if (id) {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(itemData)
    });
  } else {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(itemData)
    });
  }

  resetForm();
});

async function editItem(id) {
  const res = await fetch(`${API_URL}/${id}`);
  const item = await res.json();

  nameInput.value = item.name;
  quantityInput.value = item.quantity;
  statusInput.value = item.status;
  itemIdInput.value = item.id;

  submitBtn.textContent = "Update Item";
  submitBtn.classList.remove("btn-primary");
  submitBtn.classList.add("btn-success");
}

async function deleteItem(id) {
  if (!confirm("Delete this item?")) return;

  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  fetchItems();
}

function resetForm() {
  form.reset();
  itemIdInput.value = "";

  submitBtn.textContent = "Add Item";
  submitBtn.classList.remove("btn-success");
  submitBtn.classList.add("btn-primary");

  fetchItems();
}

fetchItems();
