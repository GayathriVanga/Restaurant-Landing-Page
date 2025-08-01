document.getElementById('reservationForm').addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent form reload

  const name = this.name.value.trim();
  const email = this.email.value.trim();
  const phone = this.phone.value.trim();
  const datetime = this.datetime.value;
  const tableNumber = this.tableNumber.value;
  const guests = parseInt(this.guests.value.trim());

  // Validate phone number
  const phonePattern = /^[0-9]{10}$/;
  if (!phonePattern.test(phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
  }

  // Validate guest count (1-25)
  if (isNaN(guests) || guests < 1 || guests > 100) {
      alert("Please enter a valid number of guests (1 to 100).");
      return;
  }

  if (!name || !email || !datetime || !tableNumber) {
      alert("Please fill all required fields.");
      return;
  }

  // Confirmation message
  document.getElementById('confirmationMessage').textContent = 
      `Thank you, ${name}! Your table (${tableNumber}) for ${guests} guest(s) has been reserved. Confirmation sent to ${email}.`;

  this.reset();
});



const menuData = [
  { name: "Dosa", type: "Breakfast" },
  { name: "panner butter Masala", type: "veg" },
  { name: "Chicken Biryani", type: "nonveg" },
  { name: "Grilled Salmon", type: "nonveg" },
  { name: "Ghee Mysore pak", type: "special" },
];

function renderMenu(items) {
  const menuContainer = document.getElementById("menuItems");
  menuContainer.innerHTML = "";
  items.forEach(item => {
    const div = document.createElement("div");
    div.className = "menu-item";
    div.textContent = item.name;
    menuContainer.appendChild(div);
  });
}

function filterMenu(category) {
  if (category === "all") {
    renderMenu(menuData);
  } else {
    renderMenu(menuData.filter(item => item.type === category));
  }
}

// Initial render
renderMenu(menuData);