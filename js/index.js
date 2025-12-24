// create///
// retive
//delete
// update
// search
var userList = [];
var favList = [];
var emergencyList = [];
if (localStorage.getItem("userInfo")) {
  userList = JSON.parse(localStorage.getItem("userInfo"));
  displayUser(userList);
}
if (localStorage.getItem("userFav")) {
  userList = JSON.parse(localStorage.getItem("userFav"));
  displayFav();
}
if (localStorage.getItem("userEmergency")) {
  userList = JSON.parse(localStorage.getItem("userEmergency"));
  displayEmergency();
}

var userName = document.getElementById("nameFull");
var userPhone = document.getElementById("numPhone");
var userEmail = document.getElementById("emailAddress");
var userAddress = document.getElementById("address");
var userGroup = document.getElementById("groupSelect");
var userNotes = document.getElementById("notes");
var favorites = document.getElementById("favoritesCheck");
var emergency = document.getElementById("emergencyCheck");
var headModel = document.getElementById("exampleModalLabel");
var userCounter = document.getElementById("userCounter");
var totalCounter = document.getElementById("totalCount");
var currentIndex;
var upbtn = document.getElementById("updateBtn");
var savebtn = document.getElementById("saveBtn");
var FavCount = document.getElementById("favCount");
var EmergencyCount = document.getElementById("EmergencyCount");
  if (userList.length === 0 ) {

    localStorage.setItem("favNumber", JSON.stringify(0));
    localStorage.setItem("EmergencyNumber", JSON.stringify(0));
    FavCount.innerHTML = 0;
    EmergencyCount.innerHTML = 0;
    document.getElementById("userContent").innerHTML = `<p class="text-center mt-3 text-black-50">No  contacts</p>`;
  }
if (localStorage.getItem("userNumber")) {
  userCounter.innerHTML =
    `Manage and organize your ${JSON.parse(localStorage.getItem("userNumber"))} contacts`;
  totalCounter.innerHTML = JSON.parse(localStorage.getItem("userNumber"));
}
if (localStorage.getItem("favNumber")) {
  FavCount.innerHTML = JSON.parse(localStorage.getItem("favNumber"));
}
if (localStorage.getItem("EmergencyNumber")) {
  EmergencyCount.innerHTML = JSON.parse(localStorage.getItem("EmergencyNumber"));
}

function addHead() {
  headModel.innerHTML = "Add New Contact"

}

function addContact() {
  if (validationName() && validationPhone() && validationEmail() && validationCity()) {
    userCounter.innerHTML = `Manage and organize your ${userList.length + 1} contacts`;
    totalCounter.innerHTML = userList.length + 1;

    if (favorites.checked) {
      FavCount.innerHTML = favList.length + 1;
    }
    if (emergency.checked) {
      EmergencyCount.innerHTML = emergencyList.length + 1;
    }

    var user = {
      name: userName.value,
      phone: userPhone.value,
      email: userEmail.value,
      address: userAddress.value,
      group: userGroup.options[userGroup.selectedIndex].text,
      notes: userNotes.value,
      favorites: favorites.checked,
      emergency: emergency.checked
    }

    userList.push(user);
    displayUser(userList);
    localStorage.setItem("userInfo", JSON.stringify(userList));
    displayFav();
    localStorage.setItem("userFav", JSON.stringify(userList));
    displayEmergency();
    localStorage.setItem("userEmergency", JSON.stringify(userList));
    localStorage.setItem("userNumber", JSON.stringify(userList.length));

    clearForm();

    Swal.fire({
      title: "Good job!",
      text: "Add Contact",
      icon: "success"
    });
  }

  savebtn.classList.remove("d-none");
  upbtn.classList.add("d-none");
}

function displayUser(generalList) {
  var cartona = '';
  for (let i = 0; i < generalList.length; i++) {
    var splitName = userList[i].name.trim().split(" ");
    var charOne = splitName[0].slice(0, 1);
    var charTwo = splitName.length > 1 ? splitName[1].slice(0, 1) : "";
    var fullName = charOne + charTwo;
    var starIcon = generalList[i].favorites ? "d-block" : "d-none";
    var heartIcon = generalList[i].emergency ? "d-block" : "d-none";

    cartona += `
    <div class="col-lg-6 mb-3 mb-sm-0">
  <div class="card">
    <div class="card-body">
      <div class="d-flex align-items-center gap-3">
        <p class="p-3 bg-primary bg-gradient position-relative rounded-3 text-white">${fullName}</p>

        <div class="card-ico ">
          <i class="fa-solid fa-star text-warning position-absolute start-0 top-0 mt-2 ms-5 ${starIcon}"></i>
          <i class="fa-solid fa-heart-pulse bg-danger position-absolute start-0  mt-5 ms-5 ${heartIcon}" id="emergencyIcon"></i>
        </div>

        <div class="phone-info mb-2">
          <p class="m-0 fw-bold">${generalList[i].name}</p>
          <div class="cont-name d-flex align-items-center gap-2">
            <i class="fa-solid fa-phone text-primary bg-primary bg-opacity-50 p-2 rounded-3"></i>
            <p class="mt-2">${generalList[i].phone}</p>
          </div>
        </div>
      </div>

      <div class="d-flex flex-column gap-2 mt-2">
        <span>
          <i class="fa-solid fa-envelope purple-text me-2 p-2 rounded-3"></i>${generalList[i].email}
        </span>
        <span>
          <i class="fa-solid fa-location-dot green-text me-2 p-2 rounded-3"></i>${generalList[i].address}
        </span>
      <div class="d-flex gap-2">
              <span class="green-text w-25 text-primary text-center rounded-3">${generalList[i].group}</span>
                <span class="bg-warning w-25 text-white text-center rounded-3 d-none favMsg font-small" >Favourite</span>
                      <span class="bg-danger w-25 text-white text-center rounded-3 d-none emergencyMsg font-small" >Emergency</span>
      </div>


      </div>
    </div>

    <div class="card-footer d-flex justify-content-between">
      <div class="ico-footer">
        <a href="tel:${generalList[i].phone}" class="text-decoration-none">
          <i class="fa-solid fa-phone text-primary bg-primary bg-opacity-50 p-2 rounded-3"></i>
        </a>
        <a href="mailto:${generalList[i].email}" target="_blank" class="text-decoration-none">
          <i class="fa-solid fa-envelope purple-text p-2 rounded-3"></i>
        </a>
      </div>

      <div class="another-ico d-flex gap-4 align-items-center">
        <i class="fa-solid fa-star  star-icon"></i>
        <i class="fa-solid fa-heart heart-icon" ></i>
        <i class="fa-solid fa-pen" data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="editContact(${i})"></i>
        <i class="fa-solid fa-trash text-danger p-2 rounded-3" onclick="deleteContact(${i})"></i>
      </div>
    </div>
  </div>
</div>
`;
  }


  document.getElementById("userContent").innerHTML = cartona;
}

var heartIcon = Array.from(document.querySelectorAll(".heart-icon"));
var starIcon = Array.from(document.querySelectorAll(".star-icon"));
var favMsg = document.querySelectorAll(".favMsg");
var emergencyMsg = document.querySelectorAll(".emergencyMsg");
for (var i = 0; i < heartIcon.length; i++) {
  heartIcon[i].addEventListener("click",function (e) {
    e.target.classList.toggle("text-danger");
    var heartIconIndex = heartIcon.indexOf( e.target);
    emergencyMsg[heartIconIndex].classList.toggle("d-none");

  })
}
for (var i = 0; i < starIcon.length; i++) {
  starIcon[i].addEventListener("click",function (e) {
    e.target.classList.toggle("text-warning");
    var starIconIndex = starIcon.indexOf( e.target);
    favMsg[starIconIndex].classList.toggle("d-none");
  })
}


function editContact(index) {
  currentIndex = index;
  headModel.innerHTML = "Edit Contact";
  userName.value = userList[index].name;
  userPhone.value = userList[index].phone;
  userEmail.value = userList[index].email;
  userAddress.value = userList[index].address;
  userGroup.options[userGroup.selectedIndex].text = userList[index].group;
  userNotes.value = userList[index].notes;
  favorites.checked = userList[index].favorites;
  emergency.checked = userList[index].emergency;
  savebtn.classList.add("d-none");
  upbtn.classList.remove("d-none");
}

function updateInfo() {
  userList[currentIndex].name = userName.value;
  userList[currentIndex].phone = userPhone.value;
  userList[currentIndex].email = userEmail.value;
  userList[currentIndex].address = userAddress.value;
  userList[currentIndex].group = userGroup.options[userGroup.selectedIndex].text;
  userList[currentIndex].notes = userNotes.value;
  userList[currentIndex].favorites = favorites.checked;
  userList[currentIndex].emergency = emergency.checked;

  displayUser(userList);
  displayFav();
  displayEmergency();

  localStorage.setItem("userInfo", JSON.stringify(userList));
  localStorage.setItem("userFav", JSON.stringify(userList));
  localStorage.setItem("userEmergency", JSON.stringify(userList));

  Swal.fire({
    title: "Good job!",
    text: "You Updated Contact!",
    icon: "success"
  });
}
function deleteContact(index) {



  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"

  }).then((result) => {
    if (result.isConfirmed) {
      userCounter.innerHTML = `Manage and organize your ${userList.length - 1} contacts`;
      totalCounter.innerHTML = userList.length - 1;
       FavCount.innerHTML = favList.length-1 ;
       EmergencyCount.innerHTML = emergencyList.length -1;
//       if ( localStorage.setItem("favNumber", JSON.stringify(favList.length)))
// {
      
//       }

      // else {

      //   EmergencyCount.innerHTML = emergencyList.length ;

      //         localStorage.setItem("EmergencyNumber", JSON.stringify(emergencyList.length));



      // }

      userList.splice(index, 1);
      console.log(userList);
      displayUser(userList);
      localStorage.setItem("userInfo", JSON.stringify(userList));
      displayFav();
      displayEmergency();
      localStorage.setItem("userNumber", JSON.stringify(userList.length));
      localStorage.setItem("userFav", JSON.stringify(userList));
      localStorage.setItem("userEmergency", JSON.stringify(userList));
      localStorage.setItem("favNumber", JSON.stringify(favList.length -1));
      localStorage.setItem("EmergencyNumber", JSON.stringify(emergencyList.length -1));



      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success"
      });

    }
  });





}
function searchUser(text) {
  var text = document.getElementById("searchInput").value;
  console.log(text);
  var foundendList = [];

  for (let i = 0; i < userList.length; i++) {
    if (
      userList[i].name.toLowerCase().includes(text.toLowerCase()) ||
      userList[i].phone.toLowerCase().includes(text.toLowerCase()) ||
      userList[i].email.toLowerCase().includes(text.toLowerCase())
    ) {
      foundendList.push(userList[i]);
    }
  }
  displayUser(foundendList);
}

function displayFav() {
  var cartona = '';

  for (let i = 0; i < userList.length; i++) {
    if (userList[i].favorites) {
      var splitName = userList[i].name.split(" ");
      var charOne = splitName[0].slice(0, 1);
      var charTwo = splitName[1].slice(0, 1);
      var fullName = charOne + charTwo;

      cartona += `
        <div class="d-flex align-items-center gap-3 bg-body-tertiary p-2 rounded-3 my-2">
          <p class="p-2 bg-primary bg-gradient position-relative rounded-3 text-white">${fullName}</p>
          <div class="phone-info mb-3">
            <p class="m-0 fw-bold">${userList[i].name}</p>
            <p class="m-0">${userList[i].phone}</p>
          </div>
          <i class="fa-solid fa-phone text-primary bg-primary bg-opacity-50 mb-3 ms-4 p-2 rounded-3"></i>
        </div>
      `;

      favList.push(userList[i]);
      console.log(favList.length);
      localStorage.setItem("favNumber", JSON.stringify(favList.length));
    }
  }

  if (favList.length === 0) {
    cartona = `<p class="text-center mt-3 text-black-50">No Favorites contacts</p>`;
  }
  document.getElementById("favoriteContent").innerHTML = cartona;
}

function displayEmergency() {
  var cartona = '';

  for (let i = 0; i < userList.length; i++) {
    if (userList[i].emergency) {
      var splitName = userList[i].name.split(" ");
      var charOne = splitName[0].slice(0, 1);
      var charTwo = splitName[1].slice(0, 1);
      var fullName = charOne + charTwo;

      cartona += `
        <div class="d-flex align-items-center gap-3 bg-body-tertiary p-2 rounded-3 my-2">
          <p class="p-2 bg-danger bg-gradient position-relative rounded-3 text-white">${fullName}</p>
          <div class="phone-info mb-3">
            <p class="m-0 fw-bold">${userList[i].name}</p>
            <p class="m-0">${userList[i].phone}</p>
          </div>
          <i class="fa-solid fa-phone text-danger bg-danger bg-opacity-50  m-4  p-2 rounded-3 d-flex j"></i>
        </div>
      `;

      emergencyList.push(userList[i]);
      console.log(emergencyList.length);
      localStorage.setItem("EmergencyNumber", JSON.stringify(emergencyList.length));
    }
  }

  if (emergencyList.length === 0) {
    cartona = `<p class="text-center mt-3 text-black-50">No Emergency contacts</p>`;
  }
  document.getElementById("emergencyContent").innerHTML = cartona;
}

//  Validation ////


function validationName() {
  var regex = /^[A-Z][a-z]*(\s+[A-Z][a-z]*)*$/;
  var nameError = document.getElementById("nameError");
  var userInput = userName.value
  if (regex.test(userInput)) {
    userName.classList.add("is-valid");
    userName.classList.remove("is-invalid");
    nameError.classList.add("d-none");
    return true;
  }
  else {
    userName.classList.add("is-invalid");
    userName.classList.remove("is-valid");
    nameError.classList.remove("d-none");
    return false;
  }
}
function validationPhone() {
  var phoneRegex = /^\d{11}$/;
  var phoneError = document.getElementById("phoneError");
  var userInput = userPhone.value
  if (phoneRegex.test(userInput)) {
    userPhone.classList.add("is-valid");
    userPhone.classList.remove("is-invalid");
    phoneError.classList.add("d-none");
    return true;
  }
  else {
    userPhone.classList.add("is-invalid");
    userPhone.classList.remove("is-valid");
    phoneError.classList.remove("d-none");
    return false;
  }
}

function validationEmail() {
  var emailRegex = /^[a-zA-Z]+[0-9]*@[a-zA-Z]+\.(com)$/;
  var emailError = document.getElementById("emailError");
  var userInput = userEmail.value
  if (emailRegex.test(userInput)) {
    userEmail.classList.add("is-valid");
    userEmail.classList.remove("is-invalid");
    emailError.classList.add("d-none");
    return true;
  }
  else {
    userEmail.classList.add("is-invalid");
    userEmail.classList.remove("is-valid");
    emailError.classList.remove("d-none");
    return false;
  }
}
function validationCity() {
  var cityRegex = /^[A-Za-z\u0600-\u06FF]+(\s+[A-Za-z\u0600-\u06FF]+)*$/;
  var cityError = document.getElementById("cityError");
  var userInput = userAddress.value
  if (cityRegex.test(userInput)) {
    userAddress.classList.add("is-valid");
    userAddress.classList.remove("is-invalid");
    cityError.classList.add("d-none");
    return true;
  }
  else {
    userAddress.classList.add("is-invalid");
    userAddress.classList.remove("is-valid");
    cityError.classList.remove("d-none");
    return false;
  }
}
var model =document.querySelector(".modal-body")
function clearForm() {
  userName.value = "";
  userPhone.value = "";
  userEmail.value = "";
  userAddress.value = "";
  userGroup.value = "Open this select menu";
  userNotes.value = ""; favorites.checked = false;
  emergency.checked = false;
}
document.addEventListener("keydown", function (e) {
 if (e.key=="ArrowDown") {
  model.scrollTop += 100;
 }
 if (e.key=="ArrowUp") {
  model.scrollTop -= 100;
 }
  
})