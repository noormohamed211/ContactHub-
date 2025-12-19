let contacts = [];
let editContactId = null;
function generateId() {
  return Date.now();
}
//*CREATEEE
function createContact(contact) {
  contacts.push(contact);
  saveToLocalStorage();
}
//*READDDD
function getAllContacts() {
  return contacts;
}
// *UPDATEEEE
function updateContact(id, newData) {
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].id === id) {
      for (let key in newData) {
        contacts[i][key] = newData[key];
      }
      break;
    }
  }
  saveToLocalStorage();
}
// *DELETEE
function deleteContact(id) {
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].id === id) {
      contacts.splice(i, 1);
      break;
    }
  }
  saveToLocalStorage();
}
//   *TOGGLE
function toggleFavorite(id) {
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].id === id) {
      contacts[i].favorite = !contacts[i].favorite;
      break;
    }
  }
  saveToLocalStorage();
}
function toggleEmergency(id) {
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].id === id) {
      contacts[i].emergency = !contacts[i].emergency;
      break;
    }
  }
  saveToLocalStorage();
}
//  **EDIT
function startEditContact(id) {
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].id === id) {
      editContactId = id;
      return {
        id: contacts[i].id,
        name: contacts[i].name,
        phone: contacts[i].phone,
        email: contacts[i].email,
        address: contacts[i].address,
        group: contacts[i].group,
        notes: contacts[i].notes,
        favorite: contacts[i].favorite,
        emergency: contacts[i].emergency,
      };
    }
  }
  return null;
}
function saveContact(data) {
  if (editContactId === null) {
    data.id = generateId();
    createContact(data);
  } else {
    updateContact(editContactId, data);
    editContactId = null;
  }
}
// *COUNTERSSSS
function getTotalCount() {
  return contacts.length;
}
function getFavoritesCount() {
  let count = 0;
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].favorite === true) {
      count++;
    }
  }
  return count;
}
function getEmergencyCount() {
  let count = 0;
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].emergency === true) {
      count++;
    }
  }
  return count;
}
//   *UpdateContactSubtitle
function updateContactsSubtitle() {
  var subtitle = document.getElementById("contactsSubtitle");
  if (!subtitle) return;
  var count = getTotalCount();
  let text = "Manage and organize your " + count + " contact";
  if (count !== 1) {
    text += "s";
  }
  subtitle.textContent = text;
}
//   *FILTERS 
function getFavoriteContacts() {
  let result = [];
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].favorite === true) {
      result.push(contacts[i]);
    }
  }
  return result;
}
function getEmergencyContacts() {
  let result = [];
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].emergency === true) {
      result.push(contacts[i]);
    }
  }
  return result;
}
//  *SEARCHIINGGGG
function searchContacts(keyword) {
  if (!keyword) return contacts;
  let result = [];
  let value = keyword.toLowerCase();
  for (let i = 0; i < contacts.length; i++) {
    var nameMatch = contacts[i].name.toLowerCase().includes(value);
    var phoneMatch = contacts[i].phone.includes(value);
    var emailMatch =
      contacts[i].email && contacts[i].email.toLowerCase().includes(value);
    if (nameMatch || phoneMatch || emailMatch) {
      result.push(contacts[i]);
    }
  }
  return result;
}
//   *LOCAL STORAGE
function saveToLocalStorage() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}
function loadFromLocalStorage() {
  var data = localStorage.getItem("contacts");
  if (data) contacts = JSON.parse(data);
}
// *DISPLAAAYYY FUNCC
function displayContacts(list = contacts) {
  var container = document.getElementById("contactsContainer");
  container.innerHTML = "";
  var emptyState = document.getElementById("emptyState");
  emptyState.style.display = list.length ? "none" : "flex";
  for (let i = 0; i < list.length; i++) {
    var contact = list[i];
    container.innerHTML += `
<div class="contact-card">
  <div class="contact-header">
    <div class="avatar">
      ${contact.name.charAt(0).toUpperCase()}
      ${
        contact.favorite
          ? `<span class="favorite-dot"><i class="fa-solid fa-star"></i></span>`
          : ""
      }
      ${
        contact.emergency
          ? `<span class="emergency-dot"><i class="fa-solid fa-heart-pulse"></i></span>`
          : ""
      }
    </div>
    <div class="info">
      <h6>${contact.name}</h6>
      <div class="phone">
        <span class="phone-icon"><i class="fa-solid fa-phone"></i></span>
        ${contact.phone}
      </div>
    </div>
  </div>
  <div class="contact-body">
    <div class="row-item">
      <span class="icon purple"><i class="fa-solid fa-envelope"></i></span>
      ${contact.email || "-"}
    </div>
    <div class="row-item">
      <span class="icon green"><i class="fa-solid fa-location-dot"></i></span>
      ${contact.address || "-"}
    </div>
    <div class="tags">
      ${contact.favorite ? `<span class="tag yellow">Favorite</span>` : ""}
      ${contact.emergency ? `<span class="tag red">Emergency</span>` : ""}
    </div>
  </div>
  <div class="contact-actions">
    <a class="action-btn call text-decoration-none" href="tel:${contact.phone}">
      <i class="fa-solid fa-phone"></i>
    </a>
    <a class="action-btn mail text-decoration-none" href="mailto:${
      contact.email || ""
    }">
      <i class="fa-solid fa-envelope"></i>
    </a>
    <button class="action-btn favorite ${contact.favorite ? "active" : ""}"
      onclick="toggleFavorite(${contact.id}); displayContacts();">
      <i class="fa-${contact.favorite ? "solid" : "regular"} fa-star"></i>
    </button>
    <button class="action-btn emergency ${contact.emergency ? "active" : ""}"
      onclick="toggleEmergency(${contact.id}); displayContacts();">
      <i class="fa-${contact.emergency ? "solid" : "regular"} fa-heart"></i>
    </button>
    <button class="action-btn edit" onclick="Edit(${contact.id})">
      <i class="fa-solid fa-pen"></i>
    </button>
    <button class="action-btn delete"
      onclick="confirmDelete(${contact.id}, '${contact.name}')">
      <i class="fa-solid fa-trash"></i>
    </button>
  </div>
</div>`;
  }
  document.getElementById("totalCount").textContent = getTotalCount();
  document.getElementById("favoritesCount").textContent = getFavoritesCount();
  document.getElementById("emergencyCount").textContent = getEmergencyCount();
  updateContactsSubtitle();
  var favContainer = document.getElementById("favoritesContainer");
  favContainer.innerHTML = "";
  var favs = getFavoriteContacts();
  if (favs.length === 0) {
    favContainer.innerHTML = "<p>No favorites yet</p>";
  } else {
    for (let i = 0; i < favs.length; i++) {
      favContainer.innerHTML += `
<div class="side-contact">
  <div class="side-left">
    <div class="side-avatar orange">${favs[i].name
      .charAt(0)
      .toUpperCase()}</div>
    <div>
      <div class="side-name">${favs[i].name}</div>
      <div class="side-phone">${favs[i].phone}</div>
    </div>
  </div>
  <button class="side-call green"><i class="fa-solid fa-phone"></i></button>
</div>`;
    }
  }
  var emergencyContainer = document.getElementById("emergencyContainer");
  emergencyContainer.innerHTML = "";
  var emergencies = getEmergencyContacts();
  if (emergencies.length === 0) {
    emergencyContainer.innerHTML = "<p>No emergency contacts</p>";
  } else {
    for (let i = 0; i < emergencies.length; i++) {
      emergencyContainer.innerHTML += `
<div class="side-contact">
  <div class="side-left">
    <div class="side-avatar red">${emergencies[i].name
      .charAt(0)
      .toUpperCase()}</div>
    <div>
      <div class="side-name">${emergencies[i].name}</div>
      <div class="side-phone">${emergencies[i].phone}</div>
    </div>
  </div>
  <button class="side-call red"><i class="fa-solid fa-phone"></i></button>
</div>`;
    }
  }
}
//  *SEARCHHHHHH
var searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", function () {
  var result = searchContacts(this.value);
  displayContacts(result);
});
//  **EDITTTTTTTTTTT
function Edit(id) {
  var contact = startEditContact(id);
  if (contact == null) return;
  document.getElementById("name").value = contact.name;
  document.getElementById("phone").value = contact.phone;
  document.getElementById("email").value = contact.email;
  document.getElementById("address").value = contact.address;
  document.getElementById("group").value = contact.group;
  document.getElementById("notes").value = contact.notes;
  if (contact.favorite == true) {
    document.getElementById("favorite").checked = true;
  } else {
    document.getElementById("favorite").checked = false;
  }
  if (contact.emergency == true) {
    document.getElementById("emergency").checked = true;
  } else {
    document.getElementById("emergency").checked = false;
  }
  var modal = new bootstrap.Modal(document.getElementById("addContactModal"));
  modal.show();
}
//   *DELETEEEEE (SWEETALERTT)
function confirmDelete(id, name) {
  Swal.fire({
    title: "Delete Contact?",
    text: "Are you sure you want to delete " + name + "?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes",
    cancelButtonText: "No",
  }).then(function (result) {
    if (result.isConfirmed) {
      deleteContact(id);
      displayContacts();
      Swal.fire("Deleted!", "Contact has been deleted.", "success");
    }
  });
}
var form = document.getElementById("contactForm");
form.onsubmit = function () {
  saveContact({
    name: document.getElementById("name").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    email: document.getElementById("email").value.trim(),
    address: document.getElementById("address").value.trim(),
    group: document.getElementById("group").value,
    notes: document.getElementById("notes").value.trim(),
    favorite: document.getElementById("favorite").checked,
    emergency: document.getElementById("emergency").checked,
  });
  Swal.fire({
    icon: "success",
    title: "Added!",
    text: "Contact has been saved successfully",
    timer: 1500,
    showConfirmButton: false,
  });
  displayContacts();
  form.reset();
  editContactId = null;
  var modal = bootstrap.Modal.getInstance(
    document.getElementById("addContactModal")
  );
  modal.hide();
  return false;
};
loadFromLocalStorage();
displayContacts();
