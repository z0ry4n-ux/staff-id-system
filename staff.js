const staffList = [
  {
    name: "SAHAD",
    position: "MEDIA [ DIGITAL MARKETER ]",
    phone: "+91 98765 43210",
    email: "sahad@ajiro.in",
    department: "Marketing",
    bg: "images/shahad.jpg"
  },
  {
    name: "JOHN DOE",
    position: "Site Supervisor",
    phone: "+91 98765 43211",
    email: "john@ajiro.in",
    department: "Construction",
    bg: "images/shahad.jpg"
  },
  {
    name: "BOSS NAME",
    position: "CEO",
    phone: "+91 98765 43212",
    email: "boss@ajiro.in",
    department: "Management",
    bg: "images/shahad.jpg"
  },
  // Add the remaining staff objects here...
];

const staff = staffList[1]; // pick first staff (or any index 0–6)

const container = document.getElementById("tags-container");
const card = document.createElement("div");
card.classList.add("card");

// Background
const bg = document.createElement("img");
bg.src = staff.bg;
bg.classList.add("tag-bg");
card.appendChild(bg);

// Overlay
const overlay = document.createElement("div");
overlay.classList.add("overlay");

const fields = [
  { key: "name", class: "name" },
  { key: "position", class: "position" },
  { key: "department", class: "department" },
  { key: "phone", class: "phone" },
  { key: "email", class: "email" }
];

fields.forEach(field => {
  const div = document.createElement("div");
  div.classList.add("info-item", field.class);
  div.textContent = staff[field.key];
  overlay.appendChild(div);
});

card.appendChild(overlay);
container.appendChild(card);
