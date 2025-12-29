const API = "http://localhost:5000/api/bookings";

const form = document.getElementById("bookingForm");
const bookingList = document.getElementById("bookingList");

const nameInput = document.getElementById("name");
const roomTypeInput = document.getElementById("roomType");
const daysInput = document.getElementById("days");

let editId = null;

/* ==========================
   CREATE + UPDATE
========================== */
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const roomType = roomTypeInput.value;
  const days = Number(daysInput.value);

  if (!name || !roomType || days <= 0) {
    alert("Please enter valid booking details");
    return;
  }

  const payload = { name, roomType, days };

  if (editId) {
    // UPDATE
    await fetch(`${API}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    editId = null;
  } else {
    // CREATE
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  }

  form.reset();
  loadBookings();
});

/* ==========================
   READ
========================== */
async function loadBookings() {
  const res = await fetch(API);
  const bookings = await res.json();

  bookingList.innerHTML = "";

  bookings.forEach((b) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${b.name}</td>
      <td>${b.roomType}</td>
      <td>${b.days}</td>
      <td>₹${b.totalCost}</td>
      <td>
        <button class="action-btn edit-btn"
          onclick="editBooking('${b._id}', '${b.name}', '${b.roomType}', ${b.days})">
          Edit
        </button>
        <button class="action-btn delete-btn"
          onclick="deleteBooking('${b._id}')">
          Delete
        </button>
      </td>
    `;

    bookingList.appendChild(tr);
  });
}

/* ==========================
   UPDATE (Load data)
========================== */
function editBooking(id, name, roomType, days) {
  nameInput.value = name;
  roomTypeInput.value = roomType;
  daysInput.value = days;

  editId = id;
}

/* ==========================
   DELETE
========================== */
async function deleteBooking(id) {
  if (confirm("Are you sure you want to delete this booking?")) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    loadBookings();
  }
}

/* Initial Load */
loadBookings();
