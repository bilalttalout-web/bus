// -------------------- RENDER FUNCTION --------------------
function renderApp() {
    const appHTML = `


    <!-- Screen 1: Form (Now the first visible screen after intro) -->
    <div id="form-screen" class="screen active">
        <div class="content-box">
            <h2>Enter Your Details</h2>
            <form id="user-form">
                <div class="form-group">
                    <label>Name</label>
                    <input type="text" id="name" required>
                </div>
                <div class="form-group">
                    <label>Age</label>
                    <input type="number" id="age" required>
                </div>
                <div class="form-group">
                    <label>Gender</label>
                    <select id="gender" required>
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>School</label>
                    <select id="school" required>
                        <option value="">Select School</option>
                        <option value="OFPPT">OFPPT</option>
                        <option value="FPO">FPO</option>
                        <option value="IFMEREE">IFMEREE</option>
                        <option value="EST">EST</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
                <button type="submit" class="btn">Next</button>
            </form>
        </div>
    </div>

    <!-- Screen 2: Map -->
    <div id="map-screen" class="screen">
        <div class="map-header">
            <h3 id="welcome-msg">Welcome, User</h3>
        </div>
        <div class="map-container">
            <div class="bus-sidebar">
                <h4>Bus Routes</h4>
                <div class="bus-list">
                    <button class="bus-item" data-bus="ait-kadif">
                        <span class="bus-icon" style="filter: hue-rotate(350deg);">🚌</span>
                        <span class="bus-name">Ait Kadif Bus</span>
                    </button>
                    <button class="bus-item" data-bus="la-fac">
                        <span class="bus-icon" style="filter: hue-rotate(100deg);">🚌</span>
                        <span class="bus-name">La Fac Bus</span>
                    </button>
                    <button class="bus-item" data-bus="tabount">
                        <span class="bus-icon" style="filter: hue-rotate(30deg);">🚌</span>
                        <span class="bus-name">Tabount Bus</span>
                    </button>
                </div>
            </div>
            <div id="map"></div>
        </div>
    </div>

    <!-- Screen 3: Driver Dashboard (Protected) -->
    <div id="driver-screen" class="screen">
        <div class="content-box driver-box">
            <h2>لوحة تحكم السائق</h2>
            <div class="driver-controls">
                
                <!-- Control A: Work Status -->
                <div class="control-item">
                    <label class="switch-label">بدء العمل</label>
                    <label class="switch">
                        <input type="checkbox" id="work-status-toggle">
                        <span class="slider round"></span>
                    </label>
                </div>

                <!-- Control B: GPS Share -->
                <div class="control-item">
                    <label class="switch-label">مشاركة الموقع الجغرافي (GPS)</label>
                    <label class="switch">
                        <input type="checkbox" id="gps-share-toggle">
                        <span class="slider round"></span>
                    </label>
                </div>

            </div>
            <button id="logout-driver" class="btn" style="background-color: #e74c3c; margin-top: 2rem;">تسجيل الخروج</button>
        </div>
    </div>

    </div>

    <!-- Floating Social Buttons (Global) -->
    <div class="floating-buttons">
        <!-- Driver Access Button -->
        <button id="driver-access-btn" class="float-btn driver-portal-btn">
            <span class="btn-text">خاص بسائق</span>
            <i class="fas fa-id-card-alt"></i>
        </button>

        <!-- Instagram -->
        <a href="https://www.instagram.com/bilal.talout.33" target="_blank" class="float-btn insta-btn">
            <i class="fab fa-instagram"></i>
        </a>
        <!-- WhatsApp -->
        <a href="https://wa.me/212779985378" target="_blank" class="float-btn whatsapp-btn">
            <i class="fab fa-whatsapp"></i>
        </a>
    </div>

    <!-- Driver Login Modal -->
    <div id="driver-modal" class="modal hidden">
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <h3 style="margin-bottom: 20px;">تسجيل دخول السائق</h3>
            <p style="margin-bottom: 15px;">أدخل رمز التحقق</p>
            <div class="pin-input-container">
                <input type="password" id="driver-pin" maxlength="4" placeholder="••••" autocomplete="off">
            </div>
            <p id="pin-error" class="error-msg"></p>
            <button id="verify-pin-btn" class="btn">دخول</button>
        </div>
    </div>
    `;

    document.getElementById('app').innerHTML = appHTML;
    attachEventListeners();
    attachDriverEventListeners();
}

function attachDriverEventListeners() {
    const driverBtn = document.getElementById('driver-access-btn');
    const modal = document.getElementById('driver-modal');
    const closeModal = document.querySelector('.close-modal');
    const verifyBtn = document.getElementById('verify-pin-btn');
    const pinInput = document.getElementById('driver-pin');
    const errorMsg = document.getElementById('pin-error');
    const logoutBtn = document.getElementById('logout-driver');

    // Open Modal
    driverBtn.addEventListener('click', () => {
        modal.classList.remove('hidden');
        pinInput.value = '';
        errorMsg.textContent = '';
        pinInput.focus();
    });

    // Close Modal
    closeModal.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    // Verify PIN
    const verifyPin = () => {
        const pin = pinInput.value;
        if (pin === "0001") {
            // Correct logic
            modal.classList.add('hidden');
            switchScreen(getActiveScreenId(), 'driver-screen');
        } else {
            // Incorrect logic
            errorMsg.textContent = "الرمز خاطئ"; // Wrong PIN
            pinInput.value = '';
            pinInput.focus();
        }
    };

    verifyBtn.addEventListener('click', verifyPin);

    // Allow Enter key to submit
    pinInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            verifyPin();
        }
    });

    // Logout logic
    logoutBtn.addEventListener('click', () => {
        switchScreen('driver-screen', 'form-screen'); // Or map-screen depending on flow
    });

    // Toggle Logic (State Management)
    const workToggle = document.getElementById('work-status-toggle');
    const gpsToggle = document.getElementById('gps-share-toggle');

    workToggle.addEventListener('change', (e) => {
        console.log("Work Status:", e.target.checked ? "Active" : "Inactive");
        // State management logic here
    });

    gpsToggle.addEventListener('change', (e) => {
        console.log("GPS Share:", e.target.checked ? "Broadcasting" : "Stopped");
        // State management logic here
    });
}

function getActiveScreenId() {
    const screens = document.querySelectorAll('.screen');
    for (let screen of screens) {
        if (screen.classList.contains('active')) return screen.id;
    }
    return 'form-screen'; // Default fallback
}



// -------------------- SUPABASE INTEGRATION --------------------
const SUPABASE_URL = 'https://xebeprvhjaaloawvurpw.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_BNdIQekw8xwLAey3xm_I8w_DbqQeD_s';

// Initialize Supabase Client
const supabaseLib = window.supabase || window.Supabase;
const supabaseClient = supabaseLib ? supabaseLib.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

if (!supabaseClient) {
    console.error('Supabase client failed to initialize. Script not loaded?');
} else {
    console.log('Supabase client initialized.');
    subscribeToCars();
}

/**
 * Updates the car location in Supabase 'bilal bus' table.
 */
async function updateCarLocation(id, lat, lng, speed) {
    if (!supabaseClient) return;

    try {
        const { data, error } = await supabaseClient
            .from('bilal bus')
            .upsert({
                id: id,
                latitude: lat,
                longitude: lng,
                speed: speed,
                updated_at: new Date().toISOString()
            })
            .select();

        if (error) throw error;
        console.log('Car location updated:', data);
    } catch (err) {
        console.error('Error updating car location:', err.message);
    }
}

/**
 * Subscribes to real-time changes in the 'bilal bus' table.
 */
function subscribeToCars() {
    if (!supabaseClient) return;

    supabaseClient
        .channel('bilal-bus-channel')
        .on(
            'postgres_changes',
            { event: '*', schema: 'public', table: 'bilal bus' },
            (payload) => {
                console.log('Real-time update received:', payload);
            }
        )
        .subscribe((status) => {
            console.log('Supabase subscription status:', status);
        });
}

// -------------------- GLOBAL VARIABLES --------------------
let map;
let userData = {};
let currentRoute = null;
let currentBusMarker = null;
let animationInterval = null;

// -------------------- SWITCH SCREEN FUNCTION --------------------
function switchScreen(hideId, showId) {
    document.getElementById(hideId).classList.remove("active");
    document.getElementById(showId).classList.add("active");
}

// -------------------- ATTACH LISTENERS --------------------
function attachEventListeners() {
    // User Form
    document.getElementById('user-form').addEventListener('submit', (e) => {
        e.preventDefault();

        userData = {
            name: document.getElementById('name').value,
            age: document.getElementById('age').value,
            gender: document.getElementById('gender').value,
            school: document.getElementById('school').value
        };

        document.getElementById('welcome-msg').textContent = `Welcome, ${userData.name}`;

        switchScreen('form-screen', 'map-screen');

        setTimeout(initMap, 500);
    });

    // Bus button click
    document.querySelectorAll('.bus-item').forEach(button => {
        button.addEventListener('click', () => {
            document.querySelectorAll('.bus-item').forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            showBusRoute(button.dataset.bus);
        });
    });
}

// -------------------- BUS ROUTES --------------------
const busRoutes = {
    "ait-kadif": {
        name: "Ait Kadif Bus",
        color: "#3498db", // Blue
        route: [
            [30.9405, -6.9280], // Start: Ait Kadif (approx)
            [30.9350, -6.9220],
            [30.9285, -6.9175], // Gare Routiere
            [30.9250, -6.9140],
            [30.9205, -6.9115]  // Place Al Mouahidine
        ],
        stops: [
            { name: "Ait Kadif Terminus", coords: [30.9405, -6.9280], time: "0 min" },
            { name: "Gare Routière", coords: [30.9285, -6.9175], time: "10 min" },
            { name: "Place Al Mouahidine", coords: [30.9205, -6.9115], time: "20 min" }
        ],
        mainStation: { name: "Central Station", coords: [30.9205, -6.9115] }
    },
    "la-fac": {
        name: "La Fac Bus",
        color: "#2ecc71", // Green
        route: [
            [30.9205, -6.9115], // Center (Place Al Mouahidine)
            [30.9280, -6.9200], // Avenue Mohammed V (passing near CTM)
            [30.9350, -6.9300], // Route de Marrakech
            [30.9400, -6.9380], // Hay Al Qouds / University Road
            [30.9443, -6.9407]  // Terminus: Faculté (FPO)
        ],
        stops: [
            { name: "Place Al Mouahidine", coords: [30.9205, -6.9115], time: "0 min" },
            { name: "Gare Routière (CTM)", coords: [30.9280, -6.9200], time: "5 min" },
            { name: "Faculté (FPO)", coords: [30.9443, -6.9407], time: "15 min" }
        ],
        mainStation: { name: "Place Al Mouahidine", coords: [30.9205, -6.9115] }
    },
    "tabount": {
        name: "Tabount Bus",
        color: "#e67e22", // Orange
        route: [
            [30.9205, -6.9115], // Center
            [30.9175, -6.9140], // Towards Bridge
            [30.9140, -6.9160], // Bridge
            [30.9100, -6.9180],
            [30.9080, -6.9220]  // Tabount Center
        ],
        stops: [
            { name: "Center Post Office", coords: [30.9205, -6.9115], time: "0 min" },
            { name: "Oued Bridge", coords: [30.9140, -6.9160], time: "5 min" },
            { name: "Tabount Center", coords: [30.9080, -6.9220], time: "12 min" }
        ],
        mainStation: { name: "Tabount Terminal", coords: [30.9080, -6.9220] }
    }
};

let currentLayers = [];

// -------------------- INIT MAP --------------------
function initMap() {
    if (map) {
        setTimeout(() => {
            map.invalidateSize();
        }, 100);
        return; // Prevent re-initialization
    }

    map = L.map('map').setView([30.9250, -6.9130], 14);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    // Add Tracking Status Control
    const statusControl = L.control({ position: 'topright' });
    statusControl.onAdd = function () {
        const div = L.DomUtil.create('div', 'tracking-status');
        div.innerHTML = `
            <div class="status-box">
                <span class="signal-icon">📡</span>
                <span class="status-text">Live: <span class="status-online">Online</span></span>
                <div class="signal-waves">
                    <span></span><span></span><span></span>
                </div>
            </div>
        `;
        return div;
    };
    statusControl.addTo(map);

    // User location
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            L.marker([position.coords.latitude, position.coords.longitude], {
                icon: L.icon({
                    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
                    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
                    iconSize: [25, 41],
                    iconAnchor: [12, 41],
                    popupAnchor: [1, -34],
                    shadowSize: [41, 41]
                })
            }).addTo(map).bindPopup("<b>You are here</b>").openPopup();
        });
    }
}

// -------------------- OSRM ROUTING SERVICE --------------------
async function getRoadGeometry(waypoints) {
    if (!waypoints || waypoints.length < 2) return waypoints;

    // Format coordinates for OSRM (Lon,Lat)
    const coordinates = waypoints.map(pt => `${pt[1]},${pt[0]}`).join(';');
    const url = `https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=full&geometries=geojson`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.code === 'Ok' && data.routes.length > 0) {
            // OSRM returns [lon, lat], we need [lat, lon] for Leaflet
            return data.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]);
        }
    } catch (error) {
        console.warn("Routing API failed, falling back to straight lines:", error);
    }
    // Fallback to straight lines if API fails
    return waypoints;
}

// -------------------- SHOW BUS ROUTE --------------------
async function showBusRoute(busId) {
    // Clear previous layers
    currentLayers.forEach(layer => map.removeLayer(layer));
    currentLayers = [];

    if (currentRoute) map.removeLayer(currentRoute);
    if (currentBusMarker) map.removeLayer(currentBusMarker);
    if (animationInterval) clearInterval(animationInterval);

    const bus = busRoutes[busId];

    // Fetch real road geometry
    const roadPath = await getRoadGeometry(bus.route);

    // 1. Draw Polyline (Bus Line)
    currentRoute = L.polyline(roadPath, {
        color: bus.color,
        weight: 6,
        opacity: 0.8
    }).addTo(map);

    // 2. Main Station Marker
    const mainStationIcon = L.divIcon({
        html: `<div class="main-station-marker">⭐</div>`,
        className: 'custom-div-icon',
        iconSize: [40, 40],
        iconAnchor: [20, 20]
    });
    const mainStation = L.marker(bus.mainStation.coords, { icon: mainStationIcon })
        .bindPopup(`<b>${bus.mainStation.name}</b><br>Main Station`)
        .addTo(map);
    currentLayers.push(mainStation);

    // 3. Bus Stops with Arrival Time
    bus.stops.forEach(stop => {
        // Stop Marker
        const stopIcon = L.divIcon({
            html: `<div class="stop-pin">📍</div>`,
            className: 'custom-div-icon',
            iconSize: [30, 30],
            iconAnchor: [15, 30]
        });
        const stopMarker = L.marker(stop.coords, { icon: stopIcon })
            .bindPopup(`<b>${stop.name}</b>`)
            .addTo(map);
        currentLayers.push(stopMarker);

        // Arrival Time Label
        const timeIcon = L.divIcon({
            html: `<div class="time-badge">⏱ ${stop.time}</div>`,
            className: 'time-label-icon',
            iconSize: [60, 20],
            iconAnchor: [30, -10]
        });
        const timeLabel = L.marker(stop.coords, { icon: timeIcon, interactive: false }).addTo(map);
        currentLayers.push(timeLabel);
    });

    map.fitBounds(currentRoute.getBounds(), { padding: [50, 50] });

    // 4. Moving Bus Icon
    const busIcon = L.divIcon({
        html: '🚌',
        className: 'bus-markerbox',
        iconSize: [40, 40],
        iconAnchor: [20, 20]
    });

    animateBusWithTrail(roadPath, busIcon, bus.name, bus.color);
}

// -------------------- BUS ANIMATION --------------------
function animateBusWithTrail(route, icon, busName, color) {
    let currentIndex = 0;
    let nextIndex = 1;
    let progress = 0;

    // Calculate speed based on route complexity
    // More points = smaller segments = faster step needs to be relative to segment length?
    // Actually, simply ensuring total time is consistent:
    // With OSRM, segments are very short. We need a higher step per tick to move visibly.
    // Base step logic: Target loop time approx 30-40 seconds
    const totalPoints = route.length;
    let step = 0.05; // Default for straight lines (few points)

    if (totalPoints > 20) {
        step = 0.2; // Move 20% of a segment per tick. 
    }

    const intervalTime = 50;

    currentBusMarker = L.marker(route[0], { icon })
        .addTo(map)
        .bindPopup(`<b>${busName}</b><br>En Route`);

    // Trail effect
    let busTrail = L.polyline([route[0]], {
        color: color,
        weight: 4,
        opacity: 0.4,
        dashArray: '5, 10'
    }).addTo(map);
    currentLayers.push(busTrail); // Add trail to cleanup list

    animationInterval = setInterval(() => {
        const lat = route[currentIndex][0] + (route[nextIndex][0] - route[currentIndex][0]) * progress;
        const lng = route[currentIndex][1] + (route[nextIndex][1] - route[currentIndex][1]) * progress;

        const newPos = [lat, lng];
        currentBusMarker.setLatLng(newPos);

        // Optional: Smooth Pan only if out of bounds (better UX than always panning)
        if (!map.getBounds().contains(newPos)) {
            map.panTo(newPos, { animate: true, duration: 0.5 });
        }

        const trailPoints = busTrail.getLatLngs();
        trailPoints.push(newPos);
        if (trailPoints.length > 20) trailPoints.shift(); // Keep trail short
        busTrail.setLatLngs(trailPoints);

        progress += step;

        if (progress >= 1) {
            progress = 0;
            currentIndex = nextIndex;
            nextIndex = (nextIndex + 1) % route.length;
        }
    }, intervalTime);
}

// -------------------- LANDING SEQUENCE --------------------
function handleLandingSequence() {
    const landingScreen = document.getElementById('landing-screen');
    if (landingScreen) {
        // Total animation time is around 5-6 seconds
        setTimeout(() => {
            landingScreen.classList.add('hidden-intro');

            // Optional: Remove from DOM after transition to free resources
            setTimeout(() => {
                landingScreen.style.display = 'none';
            }, 1000); // 1s matches CSS transition
        }, 6000); // 6 seconds total duration
    }
}

// Initialize app and landing sequence
document.addEventListener('DOMContentLoaded', () => {
    renderApp();
    handleLandingSequence();
});
