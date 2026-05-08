const formEl = document.querySelector('form');
const ipInputEl = document.getElementById('ip-input');
const ipEl = document.getElementById('ip-info');
const locationEl = document.getElementById('location-info');
const timezoneEl = document.getElementById('timezone-info');
const ispEl = document.getElementById('isp-info');

const modal = document.getElementById('modal');
const errorMsgEl = document.getElementById('error-message');
const closeBtn = document.getElementById('close-btn');


const map = L.map('map').setView([0, 0], 2);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

const marker = L.marker([0, 0]).addTo(map);


const API_URL = "http://localhost:3000/api/ip";


async function getIPData(ip = '') {
    try {
      
        ipEl.textContent = '...';
        locationEl.textContent = '...';
        timezoneEl.textContent = '...';
        ispEl.textContent = '...';

        const response = await fetch(ip ? `${API_URL}/${ip}` : API_URL);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Məlumat tapılmadı');
        }

        renderResults(data);

    } catch (err) {
        displayError(err.message);
    }
}


formEl.onsubmit = (e) => {
    e.preventDefault();
    const val = ipInputEl.value.trim();
    getIPData(val);
    formEl.reset();
};


getIPData();


function renderResults(data) {
    ipEl.textContent = data.ip || 'N/A';
    locationEl.textContent = `${data.city || ''}, ${data.region || ''}, ${data.country_name || ''}`;
    
    
    timezoneEl.textContent = data.timezone || 'N/A';
    
    ispEl.textContent = data.org || 'Unknown';

    // Xəritənin mərkəzini dəyiş
    if (data.latitude && data.longitude) {
        const coords = [data.latitude, data.longitude];
        map.setView(coords, 13);
        marker.setLatLng(coords);
        marker.bindPopup(`<b>${data.ip}</b>`).openPopup();
    }
}


function displayError(msg) {
    
    ipEl.textContent = 'Error';
    locationEl.textContent = 'Error';
    timezoneEl.textContent = 'Error';
    ispEl.textContent = 'Error';

    errorMsgEl.textContent = msg;
    modal.showModal();
}

closeBtn.onclick = () => modal.close();