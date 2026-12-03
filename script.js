let inventory =
JSON.parse(localStorage.getItem("inventory")) || [];

const itemForm =
document.getElementById("itemForm");

itemForm.addEventListener("submit", addItem);

function addItem(event){

    event.preventDefault();

    let name =
    document.getElementById("itemName").value;

    let category =
    document.getElementById("category").value;

    let quantity =
    Number(
    document.getElementById("quantity").value
    );

    let threshold =
    Number(
    document.getElementById("threshold").value
    );

    let duplicate =
    inventory.find(
    item => item.name.toLowerCase()
    === name.toLowerCase()
    );

    if(duplicate){

        alert("Item already exists");

        return;
    }

    let inventoryItem = {

        id:"INV-" + Date.now(),

        name:name,

        category:category,

        quantity:quantity,

        threshold:threshold
    };

    inventory.push(inventoryItem);

    saveData();

    itemForm.reset();

    displayItems();
}

function displayItems(){

    let table =
    document.getElementById("inventoryTable");

    table.innerHTML = "";

    inventory.forEach(item => {

        let row = document.createElement("tr");

        if(item.quantity <= item.threshold){

            row.classList.add("low-stock");
        }

        row.innerHTML = `

        <td>${item.id}</td>

        <td>${item.name}</td>

        <td>${item.category}</td>

        <td>${item.quantity}</td>

        <td>${item.threshold}</td>

        <td>

        <button onclick="stockIn('${item.id}')">

        +

        </button>

        <button onclick="stockOut('${item.id}')">

        -

        </button>

        </td>
        `;

        table.appendChild(row);

    });

    updateDashboard();
}

function stockIn(id){

    let item =
    inventory.find(i => i.id === id);

    item.quantity++;

    saveData();

    displayItems();
}

function stockOut(id){

    let item =
    inventory.find(i => i.id === id);

    if(item.quantity <= 0){

        alert("Insufficient Stock");

        return;
    }

    item.quantity--;

    saveData();

    displayItems();
}

function updateDashboard(){

    document.getElementById(
    "totalItems"
    ).innerText =
    inventory.length;

    let totalQuantity =
    inventory.reduce(
    (sum,item)=>
    sum + item.quantity,
    0
    );

    document.getElementById(
    "totalQuantity"
    ).innerText =
    totalQuantity;

    let lowStock =
    inventory.filter(
    item =>
    item.quantity <= item.threshold
    );

    document.getElementById(
    "lowStockCount"
    ).innerText =
    lowStock.length;
}

function saveData(){

    localStorage.setItem(
    "inventory",
    JSON.stringify(inventory)
    );
}

displayItems();