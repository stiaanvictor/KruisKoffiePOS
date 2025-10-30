// Assuming you have your items JSON array in a variable called `items`

let items = []

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

let tables = ["Table 1", "Table 2", "Table 3", "Table 4", "Table 5", "Table 6", "Table 7", "Langtafel A", "Langtafel B", "Langtafel C", "Klein A", "Klein B", "Klein C", "Skaak Tafeltjie", "Takeaway 1", "Takeaway 2", "Takeaway 3"]

if (!localStorage.getItem('menu items')) {
    items = [{"name":"Basaarpoeding","price":60},{"name":"Chips","price":40},{"name":"Hoof Ete 100","price":100},{"name":"Hoof Ete 85","price":85},{"name":"Hoof Ete 90","price":90},{"name":"Hoof Ete 95","price":95},{"name":"koek 30","price":30},{"name":"koek 35","price":35},{"name":"koek 40","price":40},{"name":"Koeldrank","price":22},{"name":"Koffie Americano","price":30},{"name":"Koffie Cafe Mocha","price":45},{"name":"Koffie Cappuccino","price":35},{"name":"Koffie Chai Latte","price":40},{"name":"Koffie Filter","price":24},{"name":"Koffie Latte","price":40},{"name":"Koffie Yskoffie","price":40},{"name":"Melkskommel","price":45},{"name":"Ontbyt Crepe Madame","price":90},{"name":"Ontbyt Feta-gebraaide eiers","price":80},{"name":"Ontbyt Kruiskoffie ontbyt","price":100},{"name":"Ontbyt Scramble egg + avo 10","price":10},{"name":"Ontbyt Scramble egg + bacon 20","price":20},{"name":"Ontbyt Scramble egg + mushroom 10","price":10},{"name":"Ontbyt Scramble egg on toast 40","price":40},{"name":"Ontbyt smashed avo op roosterbrood","price":90},{"name":"Pannekoek, kaneelsuiker, suurlemoen","price":12},{"name":"Pannekoeke, kerrie maalvleis, eiers","price":85},{"name":"Pannekoeke, Nutella, piesang en pekanneute","price":65},{"name":"Quiche Chips/slaai","price":78},{"name":"Slaai","price":40},{"name":"Smash Ekstra Eier","price":15},{"name":"Smash Ekstra Spek","price":25},{"name":"Smashed Avo op roosterbrood","price":90},{"name":"Tee Earl Grey/Groentee","price":25},{"name":"Tee Potjie tee","price":20},{"name":"Tee Rooibos Cappucino","price":35},{"name":"Toastie Chicken mayo","price":72},{"name":"Toastie Ham en Kaas","price":75},{"name":"Toastie Kaas","price":65},{"name":"Toastie Kaas en Tamatie","price":70},{"name":"Toastie, Eier, spek, kaas, tamatie","price":85},{"name":"Vetkoek en kerrie maalvleis","price":60},{"name":"Vrugtesap","price":22},{"name":"Warm sjokolade","price":42},{"name":"water - sparkling","price":15},{"name":"Wrap geroosterde hoender, blaarslaai, tamatie, mayonaise","price":90},{"name":"Wrap Ham, kaas, tamatie en blaarslaai wrap","price":85}]
    items.sort((a, b) => {
        return a.name.localeCompare(b.name);
    });
    localStorage.setItem('menu items', JSON.stringify(items))
} else {
    items = JSON.parse(localStorage.getItem('menu items'))
}

let mystring = ''

for (let i = 0; i<items.length; i++) {
    mystring = mystring + items[i].name + '\n'
}

console.log(mystring)

// console.log(JSON.stringify(items))

if (!localStorage.getItem('payments')) {
    localStorage.setItem('payments', JSON.stringify([]))
}

function generateItems(items) {
    const container = document.getElementById('item-container');
    container.innerHTML = ''; // Clear any existing content

    for (let i = 0; i<items.length; i++) {
        if (items[i].name.toLowerCase().includes(document.getElementById('search').value.toLowerCase())){
            const itemName = document.createElement('span');
            itemName.className = 'item-name';
            itemName.textContent = items[i].name;
    
            const itemQuantity = document.createElement('span');
            itemQuantity.className = 'item-quantity';
            // itemQuantity.textContent = localStorage.getItem(document.getElementById("tables").value)[i];
            quantities = localStorage.getItem(document.getElementById("tables").value).split(',').map(Number)
            itemQuantity.textContent = quantities[i];
            itemQuantity.className = "quantity-label"
    
    
            const addButton = document.createElement('button');
            addButton.className = 'add-btn';
            addButton.textContent = '+';
            addButton.addEventListener('click', () => updateQuantity(i, 1));
    
            const removeButton = document.createElement('button');
            removeButton.className = 'remove-btn';
            removeButton.textContent = '-';
            removeButton.addEventListener('click', () => updateQuantity(i, -1));
    
            container.appendChild(itemName);
            container.appendChild(itemQuantity);
            container.appendChild(addButton);
            container.appendChild(removeButton);
        }
    }
}

function generateOrdered(items) {
    const container = document.getElementById('ordered-list');
    container.innerHTML = ''; // Clear any existing content

    let quantities = localStorage.getItem(document.getElementById("tables").value).split(',').map(Number)

    let itemNameP = document.createElement('span');
    itemNameP.className = 'item-name';
    itemNameP.textContent = "Item";

    let itemQuantityP = document.createElement('span');
    itemQuantityP.className = 'item-name';
    itemQuantityP.textContent = "Quantity";

    let itemTotalP = document.createElement('span');
    itemTotalP.className = 'item-name';
    itemTotalP.textContent = "Price";

    container.appendChild(itemNameP);
    container.appendChild(itemQuantityP);
    container.appendChild(itemTotalP);

    for (let i = 0; i<items.length; i++) {
        if (quantities[i] > 0) {
            let itemNameP = document.createElement('span');
            itemNameP.className = 'item-name';
            itemNameP.textContent = items[i].name;

            let itemQuantityP = document.createElement('span');
            itemQuantityP.className = 'item-name';
            itemQuantityP.textContent = quantities[i];

            let itemTotalP = document.createElement('span');
            itemTotalP.className = 'item-name';
            itemTotalP.textContent = items[i].price;
    
            container.appendChild(itemNameP);
            container.appendChild(itemQuantityP);
            container.appendChild(itemTotalP);
        }
    }

    let total = 0
    for (let i = 0; i<quantities.length; i++) {
        total += quantities[i]*items[i].price
    }

    let totalP = document.createElement('span');
    totalP.className = 'item-name';
    totalP.textContent = "Total: " + total;

    container.appendChild(totalP);
}

function updateQuantity(itemNum, change) {
    let quantities = localStorage.getItem(document.getElementById("tables").value).split(',').map(Number)
    quantities[itemNum] += change
    localStorage.setItem(document.getElementById("tables").value, quantities)
    generateItems(items)
}

function clearOrder() {
    let userConfirmed = confirm("Are you sure you want to clear the entire order?")

    if (userConfirmed) {
        newArray = []
        for (let i = 0; i < items.length; i++) {
            newArray[i] = 0
        }
        localStorage.setItem(document.getElementById("tables").value, newArray)
    }
}

function saveOrder() {
    let userConfirmed = confirm("Are you sure you want to complete and save the order?")
    let selectedRadioButton = document.querySelector('input[name="payment-method"]:checked');

    if (userConfirmed) {
        let quantities = localStorage.getItem(document.getElementById("tables").value).split(',').map(Number)
        let total = 0
        for (let i = 0; i<quantities.length; i++) {
            total += quantities[i]*items[i].price
        }

        if (selectedRadioButton) {            
            let boeke = JSON.parse(localStorage.getItem('boeke'))
            for (let i=0; i<quantities.length; i++) {
                boeke[i].sales += quantities[i]
            }
            localStorage.setItem('boeke', JSON.stringify(boeke))
            let payments = JSON.parse(localStorage.getItem('payments'))
            if (selectedRadioButton.value == "Cash") {
                payed = prompt("How much cash was given?")
                alert("Change: " + (payed-total).toString())
                payments.push(total + " " + selectedRadioButton.value)
            }
            if (selectedRadioButton.value == "Card") {
                let cardPayed = prompt("How much did the customer pay?")
                console.log(total.toString() + " Tip: " + (parseInt(cardPayed)-total).toString() + ' ' + selectedRadioButton.value)
                payments.push("Total: " + total.toString() + " Tip: " + (parseInt(cardPayed)-total).toString() + ' ' + selectedRadioButton.value)
            }
            alert("Order complete")
            localStorage.setItem('payments', JSON.stringify(payments))
        } else {
            alert("Please select a payment method")
        }
    }
}

function downloadSales() {
    let date = new Date();
    let boeke = JSON.parse(localStorage.getItem('boeke'))
    let text = '';
    total = 0;

    for (let i=0; i<boeke.length; i++) {
        text += boeke[i].name + ': ' + boeke[i].sales + '\n'
        total += boeke[i].sales*items[i].price
    }
    text += "\nTotal: " + total

    const filename = 'Stock: ' + date.getDate() + ' ' + monthNames[date.getMonth()] + '.txt';
    
    // Create a Blob containing the text
    const blob = new Blob([text], { type: 'text/plain' });

    // Create a temporary URL for the Blob
    const url = URL.createObjectURL(blob);

    // Create a link element
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;

    // Append the link to the document body
    document.body.appendChild(link);

    // Programmatically trigger a click event on the link
    link.click();

    // Remove the link from the document body
    document.body.removeChild(link);

    // Revoke the temporary URL to free up memory
    URL.revokeObjectURL(url);

    downloadPayments()
}

function downloadPayments() {
    let date = new Date();
    let payments = JSON.parse(localStorage.getItem('payments'))
    let text = '';

    for (let i=0; i<payments.length; i++) {
        text += payments[i] + '\n'
    }

    const filename = 'payments: ' + date.getDate() + ' ' + monthNames[date.getMonth()] + '.txt';
    
    // Create a Blob containing the text
    const blob = new Blob([text], { type: 'text/plain' });

    // Create a temporary URL for the Blob
    const url = URL.createObjectURL(blob);

    // Create a link element
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;

    // Append the link to the document body
    document.body.appendChild(link);

    // Programmatically trigger a click event on the link
    link.click();

    // Remove the link from the document body
    document.body.removeChild(link);

    // Revoke the temporary URL to free up memory
    URL.revokeObjectURL(url);
}

function deleteRecords() {
    userConfirmed = confirm("Are you sure you want to delete all records?")
    if (userConfirmed) {
        userConfirmed2 = confirm("This will delete all records make you sure you have downloaded the records!")
        if (userConfirmed2) {
            localStorage.removeItem('boeke')
            items.sort((a, b) => {
                return a.name.localeCompare(b.name);
            });
            const itemsWithQuantity = items.map(item => ({ name: item.name, sales: 0 }));

            localStorage.setItem('boeke', JSON.stringify(itemsWithQuantity))
            localStorage.removeItem('payments')

            if (userConfirmed) {
                newArray = []
                for (let i = 0; i < items.length; i++) {
                    newArray[i] = 0
                }
                for (let i=0; i<tables.length; i++) {
                    localStorage.setItem(tables[i], newArray)
                    console.log(tables[i])
                }                
            }

            location.reload()
        }
    }
}

setInterval(() => {
    if (!localStorage.getItem(document.getElementById("tables").value)) {
        newArray = []
        for (let i = 0; i < items.length; i++) {
            newArray[i] = 0
        }
        localStorage.setItem(document.getElementById("tables").value, newArray);
    }
    document.getElementById("table-name").innerHTML = document.getElementById("tables").value;

    quantities = localStorage.getItem(document.getElementById("tables").value).split(',').map(Number);
    total = 0;
    for (let i = 0; i<quantities.length; i++) {
        total += quantities[i]*items[i].price;
    }
    document.getElementById("total-amount").innerHTML = total;
    
    generateItems(items);
    generateOrdered(items);
}, 1000)

generateItems(items);
generateOrdered(items);