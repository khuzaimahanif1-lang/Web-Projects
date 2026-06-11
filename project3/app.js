// select main element for dashboard swapping
const main = document.querySelector("main");

// -------------------- PRODUCTS --------------------

document.getElementById("productForm").addEventListener("submit", e => {
  e.preventDefault();

  let products = JSON.parse(localStorage.getItem("products")) || [];

  const newProduct = {
    id: products.length ? products[products.length - 1].id + 1 : 1,
    name: document.getElementById("productName").value,
    price: parseFloat(document.getElementById("productPrice").value),
    stock: parseInt(document.getElementById("productStock").value),
    category: document.getElementById("productCategory").value
  };

  products.push(newProduct);
  localStorage.setItem("products", JSON.stringify(products));

  alert("✅ Product saved!");
  createProductTable();
  e.target.reset();
});

const productTableBody = document.getElementById("productTableBody");

function createProductTable() {
  let productlist = JSON.parse(localStorage.getItem("products")) || [];
  productTableBody.innerHTML = "";
  productlist.forEach(product => {
    productTableBody.innerHTML += `
      <tr>
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td>${product.price}</td>
        <td>${product.stock}</td>
        <td>
          <button class="edit-btn">Edit</button>
          <button onclick='deleteProduct(${product.id})' class="delete-btn">Delete</button>
        </td>
      </tr>
    `;
  });
}

function deleteProduct(idToRemove) {
  let productlist = JSON.parse(localStorage.getItem("products")) || [];
  let updated = productlist.filter(product => product.id !== idToRemove);
  localStorage.setItem("products", JSON.stringify(updated));
  createProductTable();
}

createProductTable();

// -------------------- ORDERS --------------------

document.getElementById("orderForm").addEventListener("submit", e => {
  e.preventDefault();

  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  const newOrder = {
    id: orders.length ? orders[orders.length - 1].id + 1 : 1,
    name: document.getElementById("orderName").value,
    product: document.getElementById("orderProduct").value,
    price: parseFloat(document.getElementById("orderPrice").value),
    address: document.getElementById("orderAddress").value,
    date: new Date().toLocaleString()
  };



  orders.push(newOrder);
  localStorage.setItem("orders", JSON.stringify(orders));

  alert("✅ Order saved!");
  createOrderTable();
  e.target.reset();
});

const orderTableBody = document.getElementById("orderTableBody");

function createOrderTable() {
  let orderlist = JSON.parse(localStorage.getItem("orders")) || [];
  orderTableBody.innerHTML = "";
  orderlist.forEach(order => {
    orderTableBody.innerHTML += `
      <tr>
        <td>${order.id}</td>
        <td>${order.name}</td>
        <td>${order.product}</td>
        <td>${order.price}</td>
        <td>${order.address}</td>
        <td>${order.date}</td>
        <td>
          <button onclick='deleteOrder(${order.id})' class="delete-btn">Delete</button>
        </td>
      </tr>
    `;
  });
}

function deleteOrder(idToRemove) {
  let orderlist = JSON.parse(localStorage.getItem("orders")) || [];
  let updated = orderlist.filter(order => order.id !== idToRemove);
  localStorage.setItem("orders", JSON.stringify(updated));
  createOrderTable();
}

createOrderTable();

// -------------------- DASHBOARD --------------------

function loadDashboardScreen() {
  main.innerHTML = `
    <h1>Dashboard Overview</h1>
    <div class="cards">
      <div class="card">Total Sales: $2000</div>
      <div class="card">Orders: 80</div>
      <div class="card">Customers: 35</div>
    </div>
    <div class="charts">
      <canvas id="salesChart"></canvas>
      <canvas id="ordersChart"></canvas>
    </div>
  `;

  // Sales Chart
  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  // Extract prices and dates
  let prices = orders.map(order => order.price);
  let dates = orders.map(order => order.date);

  // Chart config
  new Chart(document.getElementById("salesChart"), {
    type: "line",
    data: {
      labels: dates, // show order dates on x-axis
      datasets: [{
        label: "Order Prices ($)",
        data: prices, // show order prices on y-axis
        borderColor: "#3b82f6",
        fill: false,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true }
      },
      scales: {
        x: {
          title: { display: true, text: "Order Date" }
        },
        y: {
          title: { display: true, text: "Price ($)" },
          beginAtZero: true
        }
      }
    }
  });

  // Orders Chart
  let orders1 = JSON.parse(localStorage.getItem("orders")) || [];

  // Count orders by date
  let ordersByDate = {};
  orders1.forEach(order => {
    let date = order.date.split(",")[0]; // take only "12/09/2025"
    ordersByDate[date] = (ordersByDate[date] || 0) + 1;
  });

  // Extract labels (dates) and data (counts)
  let labels = Object.keys(ordersByDate);
  let counts = Object.values(ordersByDate);

  // Chart config
  new Chart(document.getElementById("ordersChart"), {
    type: "bar",
    data: {
      labels: labels, // dates
      datasets: [{
        label: "Orders",
        data: counts, // number of orders per date
        backgroundColor: "#10b981"
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true }
      },
      scales: {
        x: {
          title: { display: true, text: "Date" }
        },
        y: {
          title: { display: true, text: "Number of Orders" },
          beginAtZero: true
        }
      }
    }
  });
}

// Load dashboard by default
loadDashboardScreen();

// -------------------- NAVIGATION --------------------

function loaddashb() {
  document.querySelectorAll("aside li").forEach(item => {
    item.addEventListener("click", () => {
      if (item.innerText.includes("Dashboard")) loadDashboardScreen();
      if (item.innerText.includes("Products")) {
        document.querySelector(".products")?.scrollIntoView({ behavior: "smooth" });
      }
      if (item.innerText.includes("Orders")) {
        document.querySelector(".orders")?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}


// Render product dropdown inside .orderproduct and wire auto-fill behaviour
function renderProductDropdown() {
  const container = document.querySelector('.orderproduct');
  if (!container) {
    console.error("No element with class .orderproduct found in DOM.");
    return;
  }

  const productlist = JSON.parse(localStorage.getItem("products")) || [];

  // build select element
  const select = document.createElement('select');
  select.id = 'orderProduct';
  select.name = 'orderProduct';

  if (productlist.length === 0) {
    const opt = document.createElement('option');
    opt.textContent = 'No products available';
    opt.disabled = true;
    opt.selected = true;
    select.appendChild(opt);
    select.disabled = true;
  } else {
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = 'Choose a product';
    placeholder.disabled = true;
    placeholder.selected = true;
    select.appendChild(placeholder);

    // Create an <option> for each product
    productlist.forEach(product => {
      const opt = document.createElement('option');
      opt.value = product.id;              // you could also use product.name
      opt.dataset.price = product.price;   // store price for auto-fill
      opt.textContent = `${product.name} - $${product.price}`;
      select.appendChild(opt);
    });
  }

  // clear container and only append the select (not a label)
  container.innerHTML = '';
  container.appendChild(select);

  // Auto-fill price when a product is selected
  select.addEventListener('change', (e) => {
    const chosen = e.target.selectedOptions[0];
    const priceInput = document.getElementById('orderPrice');
    if (priceInput) {
      priceInput.value = chosen ? chosen.dataset.price || '' : '';
    } else {
      console.warn("No #orderPrice input found to auto-fill.");
    }
  });
}


// Call this once when page loads (or when you initially render forms)
renderProductDropdown();

// after saving products:
createProductTable();
renderProductDropdown();

localStorage.setItem("products", JSON.stringify(updated));
createProductTable();
renderProductDropdown();

function loadDashboardScreen() {
  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  // calculate total sales
  let totalSales = orders.reduce((sum, order) => sum + order.price, 0);

  // count total orders
  let totalOrders = orders.length;

  // (optional) count unique customers
  let customers = [...new Set(orders.map(order => order.name))].length;

  main.innerHTML = `
    <h1>Dashboard Overview</h1>
    <div class="cards">
      <div class="card">Total Sales: $${totalSales.toFixed(2)}</div>
      <div class="card">Orders: ${totalOrders}</div>
      <div class="card">Customers: ${customers}</div>
    </div>
    <div class="charts">
      <canvas id="salesChart"></canvas>
      <canvas id="ordersChart"></canvas>
    </div>
  `;

  // === Sales Chart ===
  let prices = orders.map(order => order.price);
  let dates = orders.map(order => order.date);

  new Chart(document.getElementById("salesChart"), {
    type: "line",
    data: {
      labels: dates,
      datasets: [{
        label: "Order Prices ($)",
        data: prices,
        borderColor: "#3b82f6",
        fill: false,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: true } },
      scales: {
        x: { title: { display: true, text: "Order Date" } },
        y: { title: { display: true, text: "Price ($)" }, beginAtZero: true }
      }
    }
  });

  // === Orders Chart ===
  let ordersByDate = {};
  orders.forEach(order => {
    let date = order.date.split(",")[0];
    ordersByDate[date] = (ordersByDate[date] || 0) + 1;
  });

  let labels = Object.keys(ordersByDate);
  let counts = Object.values(ordersByDate);

  new Chart(document.getElementById("ordersChart"), {
    type: "bar",
    data: {
      labels: labels,
      datasets: [{
        label: "Orders",
        data: counts,
        backgroundColor: "#10b981"
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: true } },
      scales: {
        x: { title: { display: true, text: "Date" } },
        y: { title: { display: true, text: "Number of Orders" }, beginAtZero: true }
      }
    }
  });
}