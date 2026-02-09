/**
 * SHOBHA MEDICAL STORES
 * Location Detection Module
 * Uses Browser Geolocation + OpenStreetMap Nominatim (FREE)
 */

const LocationService = {
    // Default location when permission denied
    defaultLocation: {
        city: 'Nanded',
        state: 'Maharashtra',
        country: 'India',
        displayText: 'Nanded, Maharashtra, India'
    },

    // Current detected location
    currentLocation: null,

    /**
     * Initialize location detection
     */
    async init() {
        // Check if location is already stored
        const stored = localStorage.getItem('userLocation');
        if (stored) {
            this.currentLocation = JSON.parse(stored);
            this.updateLocationUI();
            return this.currentLocation;
        }

        // Try to detect location
        return await this.detectLocation();
    },

    /**
     * Detect user location using browser geolocation
     */
    async detectLocation() {
        return new Promise((resolve) => {
            if (!navigator.geolocation) {
                console.log('Geolocation not supported');
                this.setDefaultLocation();
                resolve(this.currentLocation);
                return;
            }

            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const { latitude, longitude } = position.coords;
                    await this.reverseGeocode(latitude, longitude);
                    resolve(this.currentLocation);
                },
                (error) => {
                    console.log('Location permission denied:', error.message);
                    this.setDefaultLocation();
                    resolve(this.currentLocation);
                },
                {
                    enableHighAccuracy: false,
                    timeout: 10000,
                    maximumAge: 300000 // Cache for 5 minutes
                }
            );
        });
    },

    /**
     * Reverse geocode coordinates using OpenStreetMap Nominatim (FREE)
     */
    async reverseGeocode(lat, lon) {
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&addressdetails=1`,
                {
                    headers: {
                        'Accept-Language': 'en',
                        'User-Agent': 'ShobhaMedicalStores/1.0'
                    }
                }
            );

            if (!response.ok) throw new Error('Geocoding failed');

            const data = await response.json();
            const address = data.address;

            this.currentLocation = {
                city: address.city || address.town || address.village || address.county || 'Unknown',
                state: address.state || '',
                country: address.country || 'India',
                displayText: `${address.city || address.town || address.village || 'Unknown'}, ${address.state || ''}, ${address.country || 'India'}`,
                latitude: lat,
                longitude: lon
            };

            this.saveLocation();
            this.updateLocationUI();
        } catch (error) {
            console.error('Reverse geocoding error:', error);
            this.setDefaultLocation();
        }
    },

    /**
     * Set default location (Nanded)
     */
    setDefaultLocation() {
        this.currentLocation = { ...this.defaultLocation };
        this.saveLocation();
        this.updateLocationUI();
    },

    /**
     * Save location to localStorage
     */
    saveLocation() {
        localStorage.setItem('userLocation', JSON.stringify(this.currentLocation));
    },

    /**
     * Get current location text
     */
    getLocationText() {
        return this.currentLocation?.displayText || this.defaultLocation.displayText;
    },

    /**
     * Update location display in UI
     */
    updateLocationUI() {
        const locationElements = document.querySelectorAll('.location-text, #location-text, .hero-location-text strong');
        locationElements.forEach(el => {
            el.textContent = this.getLocationText();
        });
    },

    /**
     * Prompt user to manually change location
     */
    promptLocationChange() {
        const newLocation = prompt('Enter your city/location:', this.currentLocation?.city || 'Nanded');
        if (newLocation && newLocation.trim()) {
            this.currentLocation = {
                city: newLocation.trim(),
                state: 'Maharashtra',
                country: 'India',
                displayText: `${newLocation.trim()}, Maharashtra, India`
            };
            this.saveLocation();
            this.updateLocationUI();
        }
    },

    /**
     * Reset to default location
     */
    reset() {
        localStorage.removeItem('userLocation');
        this.setDefaultLocation();
    }
};

// Export for use in other modules
window.LocationService = LocationService;
