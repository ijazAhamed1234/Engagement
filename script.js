// 1. ROYAL COUNTDOWN TIMER LOGIC
const targetDate = new Date("2026-06-03T12:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = String(days).padStart(2, '0');
    document.getElementById("hours").innerText = String(hours).padStart(2, '0');
    document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
    document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);


// 2. LUXURY AMBIENT BACKGROUND AUDIO (Configured with User Uploaded Music)
const bgAudio = document.getElementById("bg-audio");
const audioToggle = document.getElementById("audio-toggle");
const audioIcon = document.getElementById("audio-icon");
let isAudioPlaying = false;

audioToggle.addEventListener("click", () => {
    if (isAudioPlaying) {
        bgAudio.pause();
        audioIcon.className = "fa-solid fa-volume-xmark text-lg";
        isAudioPlaying = false;
    } else {
        bgAudio.volume = 0.5; // Slightly boosted volume for user media
        bgAudio.play().then(() => {
            audioIcon.className = "fa-solid fa-volume-high text-lg";
            isAudioPlaying = true;
        }).catch(err => {
            console.log("Audio play postponed pending click interactions.", err);
        });
    }
});


// 3. RISING HEAVENLY BLESSINGS (STARDUST, ORBS & CRESCENTS) ANIMATION
const particleContainer = document.getElementById("petal-container");
const atmosphereToggleBtn = document.getElementById("petal-toggle");
const atmosphereLabel = document.getElementById("atmosphere-label");
let isAtmosphereEnabled = true;
let atmosphereInterval;

// Custom assets for grand rising blessings
const particlesTypes = [
    { type: 'text', value: '✦' },  // Star Spangle
    { type: 'text', value: '★' },  // Classic Star
    { type: 'text', value: '•' },  // Glowing Orb
    { type: 'text', value: '🌙' }, // Miniature Crescent
    { type: 'text', value: '✨' }  // Shimmer sparkle
];

function createRisingBlessing() {
    if (!isAtmosphereEnabled) return;

    const particle = document.createElement("div");
    particle.classList.add("blessing-particle");
    
    // Choose a random particle type
    const chosenType = particlesTypes[Math.floor(Math.random() * particlesTypes.length)];
    particle.innerText = chosenType.value;

    // Vary font size and transparency
    const size = Math.random() * 16 + 10; // 10px to 26px
    particle.style.fontSize = `${size}px`;
    
    // Ultra-premium warm golden colors matching the palette
    const luxuryGolds = ['#bf953f', '#fcf6ba', '#b38728', '#fbf5b7', '#e5c01c', '#fffef0'];
    particle.style.color = luxuryGolds[Math.floor(Math.random() * luxuryGolds.length)];

    // Position at the bottom of the screen
    particle.style.left = `${Math.random() * 100}vw`;
    particle.style.bottom = `-50px`;
    
    // Set animation travel duration (slower is more elegant)
    const duration = Math.random() * 8 + 7; // 7 to 15 seconds
    particle.style.transition = `transform ${duration}s cubic-bezier(0.1, 0.8, 0.3, 1), opacity ${duration}s ease-out`;
    particle.style.opacity = Math.random() * 0.7 + 0.3;

    particleContainer.appendChild(particle);

    // Trigger the upward drift and horizontal sway
    setTimeout(() => {
        const horizontalSway = (Math.random() - 0.5) * 400; // Drift left or right
        const upwardLift = -(window.innerHeight + 100);     // Drift up past viewport limit
        const rotation = (Math.random() - 0.5) * 540;       // Spin rotation
        
        particle.style.transform = `translate(${horizontalSway}px, ${upwardLift}px) rotate(${rotation}deg)`;
        particle.style.opacity = '0';
    }, 50);

    // Automatically sweep up element after animation completion
    setTimeout(() => {
        particle.remove();
    }, (duration + 1) * 1000);
}

// Start constant generation loop
function startAtmosphere() {
    atmosphereInterval = setInterval(() => {
        createRisingBlessing();
    }, 280);
}
startAtmosphere();

// Control click handles
atmosphereToggleBtn.addEventListener("click", () => {
    isAtmosphereEnabled = !isAtmosphereEnabled;
    if (isAtmosphereEnabled) {
        atmosphereLabel.innerText = "Blessings: On";
        atmosphereToggleBtn.classList.remove("opacity-50");
        atmosphereToggleBtn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles text-md"></i>';
    } else {
        atmosphereLabel.innerText = "Blessings: Off";
        atmosphereToggleBtn.classList.add("opacity-50");
        atmosphereToggleBtn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles text-md opacity-50"></i>';
        particleContainer.innerHTML = ''; // Wipe current animation canvas
    }
});


// 4. INTERACTIVE MAP CODE
const venueCoords = [8.1764, 77.2536];

window.addEventListener("load", () => {
    try {
        const map = L.map('map', {
            center: venueCoords,
            zoom: 15,
            zoomControl: true,
            scrollWheelZoom: false
        });

        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors © <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 20
        }).addTo(map);

        const glowingGoldMarker = L.divIcon({
            html: `
                <div class="relative flex items-center justify-center">
                    <span class="absolute inline-flex h-12 w-12 animate-ping rounded-full bg-gold-400 opacity-60"></span>
                    <div class="relative bg-brown-950 border-2 border-gold-400 w-12 h-12 rounded-full flex items-center justify-center shadow-xl">
                        <i class="fa-solid fa-mosque text-gold-300 text-base"></i>
                    </div>
                </div>
            `,
            className: '',
            iconSize: [48, 48],
            iconAnchor: [24, 24]
        });

        const marker = L.marker(venueCoords, { icon: glowingGoldMarker }).addTo(map);

        marker.bindPopup(`
            <div class="text-brown-950 font-sans p-2">
                <h4 class="font-display font-bold text-base text-brown-950 mb-1">🕌 PMM Auditorium</h4>
                <p class="text-[11px] font-medium text-brown-800 leading-tight">Colachel Highway, Colachel.</p>
                <p class="text-[10px] text-gold-700 font-bold mt-1.5 uppercase tracking-wider">Engagement Ceremony Venue</p>
                <a href="https://maps.google.com/?q=PMM+Auditorium,+Colachel" target="_blank" class="block text-center bg-brown-950 text-gold-200 text-[10px] font-bold py-1.5 px-3 rounded mt-2.5 uppercase tracking-wider hover:bg-brown-900 transition-colors">Open Navigation Map</a>
            </div>
        `, {
            closeButton: false,
            className: 'custom-leaflet-popup'
        }).openPopup();

        document.getElementById("map-loading").style.opacity = '0';
        setTimeout(() => {
            document.getElementById("map-loading").style.display = 'none';
        }, 500);

    } catch (err) {
        console.error("Leaflet setup exception: ", err);
        document.getElementById("map-loading").innerHTML = `
            <div class="text-center p-6 text-brown-950">
                <i class="fa-solid fa-triangle-exclamation text-4xl mb-4 text-gold-600 animate-pulse"></i>
                <p class="text-sm font-bold uppercase tracking-wider mb-4">Map services currently offline</p>
                <a target="_blank" href="https://maps.google.com/?q=PMM+Auditorium,+Colachel" class="inline-block bg-brown-950 text-gold-300 font-bold py-3 px-8 rounded-lg text-xs tracking-wider shadow-lg">Open directly in Google Maps</a>
            </div>
        `;
    }
});