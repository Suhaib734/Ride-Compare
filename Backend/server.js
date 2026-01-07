const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(cors()); 
app.use(bodyParser.json());


const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',       
    password: 'root', 
    database: 'RideCompare'
});

db.connect(err => {
    if (err) {
        console.error('❌ DB Connection Error:', err);
    } else {
        console.log('✅ Connected to MySQL Database');
    }
});

app.post('/api/login', (req, res) => {
    const { phone } = req.body;
    const sql = "SELECT * FROM Users WHERE phone = ?";
    
    db.query(sql, [phone], (err, result) => {
        if (err) return res.status(500).json(err);
        
        if (result.length > 0) {
            res.json({ success: true, user: result[0] });
        } else {
            res.json({ success: false, message: "User not found" });
        }
    });
});

app.post('/api/search', (req, res) => {
    const { pickup, drop } = req.body;
    
    const vehicles = ['Bike', 'Auto', 'Mini', 'SUV'];
    const apps = ['Uber', 'Ola', 'Rapido', 'Namma'];
    let results = [];

    vehicles.forEach(veh => {
        let row = { vehicle: veh, prices: [] };
        apps.forEach(app => {
            if ((app === 'Rapido' && veh === 'SUV') || (app === 'Namma' && veh === 'Bike')) {
                row.prices.push(null);
            } else {
                let base = veh === 'Bike' ? 40 : (veh === 'SUV' ? 200 : 100);
                let price = Math.floor(base + Math.random() * 50);
                row.prices.push({ val: price, time: Math.floor(Math.random() * 10) + 2 });
            }
        });
        results.push(row);
    });

    res.json(results); 
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});