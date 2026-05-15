// ^HTML elements

var nameInput = document.getElementById("name");
var categoryInput = document.getElementById("category");
var priceInput = document.getElementById("price");
var descriptionInput = document.getElementById("description");
var imageInput = document.getElementById("imageInput");
var productContainer = document.getElementById("productContainer");
var searchInput = document.getElementById("searchInput");
var addBtn = document.getElementById("add-btn");
var updateBtn = document.getElementById("update-btn");
var productForm = document.getElementById("productForm");

var inputs = [
  nameInput,
  categoryInput,
  priceInput,
  descriptionInput,
  imageInput,
];

// * Variables

var productList = JSON.parse(localStorage.getItem("products")) || []; // Get existing products from localStorage or initialize an empty array
var nameRegex = /^[A-Z][a-z]{3,}$/;
var categoryRegex = /^[A-Z][a-z]{3,}$/;
var PriceRegex = /^([1-9]|[1-9][0-9]|100)$/;
var descriptionRegex = /^[a-z\s]{25,100}$/;
var currentIndex = null;

// *Functions

displayAllProduct();

function addProduct() {
  if (validateForm()) {
    var product = {
      name: nameInput.value,
      category: categoryInput.value,
      price: parseFloat(priceInput.value),
      description: descriptionInput.value,
      imagePath:
        "./assets/imgs/" +
        (imageInput.files[0] ? imageInput.files[0].name : "default.png"), // Use the name of the selected file or a default image if no file is selected
    };
    productList.push(product);
    localStorage.setItem("products", JSON.stringify(productList));
    displayProduct(productList.length - 1); // Display the newly added product
    clearInputs();
  } else {
    alert("please enter valid data");
  }
}

function displayProduct(index) {
  var productHTML = `
  <div class="col-sm-6 col-md-4 col-lg-3">
    <div class="inner">
      <img
        class="w-100"
        src="${productList[index].imagePath}"
        alt=""
      />
      <div class="d-flex justify-content-between mt-3">
        <h2 class="h5">${productList[index].name}</h2>
        <span>${productList[index].price}$</span>
      </div>
      <div class="d-flex gap-2 align-items-center">
        <i class="fa-solid fa-tag"></i>
        <h3 class="h6 mb-0">${productList[index].category}</h3>
      </div>
      <p class="text-secondary">
        ${productList[index].description}
      </p>
      <button class="btn btn-outline-warning" onclick="StartUpdateProduct(${index})">Update</button>
      <button class="btn btn-outline-danger" onclick="deleteProduct(${index})">Delete</button>
    </div>
  </div>

  `;

  productContainer.innerHTML += productHTML;
}

function displayAllProduct() {
  productContainer.innerHTML = "";
  for (var i = 0; i < productList.length; i++) {
    displayProduct(i); // Display each product in the list
  }
}

function displaySearchedProduct(indexes) {
  productContainer.innerHTML = "";
  for (var i = 0; i < indexes.length; i++) {
    displayProduct(indexes[i]); // Display each product in the list
  }
  if (indexes.length === 0) {
    productContainer.innerHTML =
      "<p class='text-center'>No products found.</p>";
  }
}

// function reDisplayAllProduct() {
//   productContainer.innerHTML = "";
//   displayAllProduct();
// }

function clearInputs() {
  nameInput.value = "";
  categoryInput.value = "";
  priceInput.value = "";
  descriptionInput.value = "";
  imageInput.value = null;
}

function deleteProduct(index) {
  productList.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(productList));
  displayAllProduct();
}

function searchProduct() {
  var searchText = searchInput.value.trim().toLowerCase();
  var indexes = [];
  for (var i = 0; i < productList.length; i++) {
    if (searchText && productList[i].name.toLowerCase().includes(searchText)) {
      indexes.push(i);
    }
  }
  if (searchText === "") {
    displayAllProduct();
  } else {
    displaySearchedProduct(indexes);
  }
}

function validateName() {
  return validate(nameRegex, nameInput);
}

function validateCategory() {
  return validate(categoryRegex, categoryInput);
}

function validatePrice() {
  return validate(PriceRegex, priceInput);
}

function validateDescription() {
  return validate(descriptionRegex, descriptionInput);
}

function validate(regex, element) {
  var elementClass = element.classList;
  var errorClass = element.nextElementSibling.nextElementSibling.classList;
  if (regex.test(element.value)) {
    elementClass.add("is-valid");
    elementClass.remove("is-invalid");
    errorClass.add("d-none");
    return true;
  } else {
    elementClass.add("is-invalid");
    elementClass.remove("is-valid");
    errorClass.remove("d-none");
    return false;
  }
}

function validateForm() {
  return (
    validateName() &&
    validateCategory() &&
    validatePrice() &&
    validateDescription()
  );
}

function StartUpdateProduct(index) {
  currentIndex = index;
  var imagePathContainer = imageInput.nextElementSibling;
  nameInput.value = productList[index].name;
  categoryInput.value = productList[index].category;
  priceInput.value = productList[index].price;
  descriptionInput.value = productList[index].description;
  imagePathContainer.querySelector("p").innerHTML =
    productList[index].imagePath;
  imagePathContainer.classList.remove("d-none");
  updateBtn.classList.remove("d-none");
  addBtn.classList.add("d-none");
  scrollTo({ top: 0, behavior: "smooth" });
}

function updateProduct() {
  var index = currentIndex;
  var obj = productList[index];

  obj.category = categoryInput.value;
  obj.price = priceInput.value;
  obj.description = descriptionInput.value;
  if (imageInput.files[0]) {
    obj.imagePath = "./assets/imgs/" + imageInput.files[0].name;
  }
  imageInput.nextElementSibling.classList.add("d-none");
  localStorage.setItem("products", JSON.stringify(productList));
  displayAllProduct();
  clearInputs();
  updateBtn.classList.add("d-none");
  addBtn.classList.remove("d-none");
}
