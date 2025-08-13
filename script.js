//nav-date
const navDate = document.getElementById("nav-date");
function upDate() {
  navDate.textContent = new Date().toLocaleString();
}
setInterval(upDate, 1000);

// Lấy phần tử DOM
const productForm = document.getElementById("productForm");
const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const productDesc = document.getElementById("productDesc");
const searchInput = document.getElementById("searchInput");
const filterPrice = document.getElementById("filterPrice");
const productList = document.getElementById("productList");

// Hàm lấy danh sách sản phẩm từ LocalStorage
function getProducts() {
  return JSON.parse(localStorage.getItem("products")) || [];
}

// Hàm lưu sản phẩm vào LocalStorage
function saveProducts(products) {
  localStorage.setItem("products", JSON.stringify(products));
}

// Hàm hiển thị danh sách sản phẩm
function renderProducts(filteredProducts = null) {
  productList.innerHTML = "";
  const products = filteredProducts || getProducts();
  products.forEach((product, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
    <h3>${product.name}</h3>
    <p>${product.price}</p>
    <p>${product.desc}</p>
    <button class="edit-btn" data-index="${index}">Edit</button>
    <button class="delete-btn" data-index="${index}">Delete</button>
    `;
    productList.appendChild(li);
  });
}

// Hàm thêm sản phẩm
function addProduct() {
  const name = productName.value.trim();
  const price = productPrice.value.trim();
  const desc = productDesc.value.trim();

  if (name === "" || price === "" || desc === "") {
    alert("Vui lòng nhập Product!");
    return;
  }
  const products = getProducts();
  const newProduct = {
    name: name,
    price: parseFloat(price),
    desc: desc,
  };

  products.push(newProduct);
  saveProducts(products);

  productName.value = "";
  productPrice.value = "";
  productDesc.value = "";
  renderProducts();
}

// Hàm xóa sản phẩm
function deleteProduct(index) {
  const products = getProducts();
  products.splice(index, 1);
  saveProducts(products);
  renderProducts();
}

// Hàm sửa sản phẩm
function editProduct(index) {
  const products = getProducts();
  const newName = prompt("Nhập tên mới:", products[index].name);
  const newPrice = prompt("Nhập giá mới:", products[index].price);
  const newDesc = prompt("Nhập mô tả mới:", products[index].desc);

  if (newName && newPrice && newDesc) {
    products[index] = {
      name: newName,
      price: parseFloat(newPrice),
      desc: newDesc,
    };

    saveProducts(products);
    renderProducts();
  }
}

// Xử lý sự kiện submit form
productForm.addEventListener("submit", function (e) {
  e.preventDefault();
  addProduct();
});

// Xử lý tìm kiếm sản phẩm
searchInput.addEventListener("input", function () {
  const searchTerm = this.value.trim().toLowerCase();
  const products = getProducts();

  const filtered = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.desc.toLowerCase().includes(searchTerm)
  );
  renderProducts(filtered);
});

// Xử lý lọc sản phẩm theo giá
filterPrice.addEventListener("change", function () {
  const filterValue = this.value;
  const products = getProducts();
  let filtered = [];

  if (filterValue === "all") {
    filtered = products;
  } else if (filterValue === "low") {
    filtered = products.filter((product) => product.price < 500);
  } else if (filterValue === "high") {
    filtered = products.filter((product) => product.price >= 500);
  }

  renderProducts(filtered);
});

// Xử lý sự kiện click cho các nút Edit/Delete (Event Delegation)
productList.addEventListener("click", function (e) {
  const target = e.target;
  if (target.classList.contains("delete-btn")) {
    const index = target.dataset.index;
    deleteProduct(index);
  } else if (target.classList.contains("edit-btn")) {
    const index = target.dataset.index;
    editProduct(index);
  }
});

// Khởi tạo
renderProducts();
