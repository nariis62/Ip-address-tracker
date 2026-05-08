const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

// Məlumatları formatlamaq üçün funksiya
const formatData = (data) => ({
    ip: data.query,
    city: data.city,
    region: data.regionName,
    country_name: data.country,
    latitude: data.lat,
    longitude: data.lon,
    org: data.isp,
    timezone: data.timezone,
    utc_offset: ""
});

// 1. Ünvan boş olanda (Ziyarətçinin öz IP-si)
app.get('/api/ip', async (req, res) => {
    try {
        const response = await fetch('http://ip-api.com/json/');
        const data = await response.json();
        res.json(formatData(data));
    } catch (err) {
        console.error("Xəta:", err.message);
        res.status(500).json({ error: "Server xətası" });
    }
});

// 2. Ünvanda konkret IP olanda
app.get('/api/ip/:ip', async (req, res) => {
    try {
        const response = await fetch(`http://ip-api.com/json/${req.params.ip}`);
        const data = await response.json();

        if (data.status === "fail") {
            return res.status(400).json({ error: data.message });
        }

        res.json(formatData(data));
    } catch (err) {
        console.error("Xəta:", err.message);
        res.status(500).json({ error: "Server xətası" });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`====================================`);
    console.log(`Server ${PORT} portunda aktivdir.`);
    console.log(`Link: http://localhost:${PORT}/api/ip`);
    console.log(`====================================`);
});