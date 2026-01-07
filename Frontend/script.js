function handleLogin() {
    const mobile = document.getElementById('mobile-num').value;

   
    fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: mobile })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {

            document.getElementById('login-page').style.display = 'none';
            document.getElementById('main-app').style.display = 'block';
        } else {
            alert("User not found! Try using: 9876543210");
        }
    })
    .catch(error => console.error('Error:', error));
}

function generateMatrix() {
    const pickup = document.getElementById('pickup').value;
    const drop = document.getElementById('drop').value;

    if(!drop) { alert("Please enter destination"); return; }

    const table = document.getElementById('comparison-table');
    table.innerHTML = "<tr><td>Loading live prices...</td></tr>";

    fetch('http://localhost:3000/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pickup, drop })
    })
    .then(res => res.json())
    .then(data => {
        renderTable(data); 
    })
    .catch(err => console.error(err));
}

function renderTable(backendData) {
    const table = document.getElementById('comparison-table');
    table.innerHTML = ""; 

    const apps = ['Uber', 'Ola', 'Rapido', 'Namma'];

    let header = "<thead><tr><th>Vehicle</th>";
    apps.forEach(app => header += `<th>${app}</th>`);
    header += "</tr></thead>";
    table.innerHTML += header;

    let body = "<tbody>";
    backendData.forEach(row => {
        body += "<tr>";
        body += `<td class="vehicle-col">${row.vehicle}</td>`;
        
        row.prices.forEach(priceObj => {
            if(priceObj) {
                body += `<td class="price-cell">₹${priceObj.val}<br><small>${priceObj.time} min</small></td>`;
            } else {
                body += `<td>-</td>`;
            }
        });
        body += "</tr>";
    });
    body += "</tbody>";
    table.innerHTML += body;
}