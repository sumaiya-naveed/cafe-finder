<template>
  <div class="map-container">
    <div id="map"></div>
    
    <div class="search-wrapper">
      <form class="search-bar" @submit.prevent="onSubmit">
        <div class="search-input-group">
          <svg class="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <input 
            type="text" 
            v-model="address" 
            class="search-input" 
            placeholder="Search for a location..." 
          />
        </div>
        <button type="button" @click="locatorButtonPressed" class="location-btn" title="Use my location">
          <svg fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path>
          </svg>
        </button>
        <button type="submit" class="search-btn">Search</button>
      </form>
    </div>

    <div class="legend-card">
      <div class="legend-title">Legend</div>
      <div class="legend-items">
        <div class="legend-item">
          <span class="legend-marker restaurant-marker"></span>
          <span>Restaurants</span>
        </div>
        <div class="legend-item">
          <span class="legend-marker cafe-marker"></span>
          <span>Cafes</span>
        </div>
        <div class="legend-item">
          <span class="legend-marker user-marker"></span>
          <span>Your Location</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      map: null,
      marker: null,
      placeMarkers: [],
      address: "",
    };
  },
  mounted() {
    this.loadGoogleMapsScript().then(() => {
      this.initMap();
    });
  },
  methods: {
    addToFavorites(place) {
      let favorites = JSON.parse(localStorage.getItem('favoriteCafes') || '[]');
      
      const exists = favorites.find(f => f.place_id === place.place_id);
      if (!exists) {
        favorites.push({
          place_id: place.place_id,
          name: place.name,
          vicinity: place.vicinity,
          rating: place.rating,
          user_ratings_total: place.user_ratings_total,
        });
        localStorage.setItem('favoriteCafes', JSON.stringify(favorites));
      }
      
      this.$router.push('/favourites');
    },

    loadGoogleMapsScript() {
      return new Promise((resolve, reject) => {
        if (typeof google !== "undefined") {
          resolve();
          return;
        }

        const script = document.createElement("script");
        script.src =
          "https://maps.googleapis.com/maps/api/js?key= YOUR_API_KEY &libraries=places";
        script.async = true;
        script.defer = true;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    },

    initMap() {
      this.map = new google.maps.Map(document.getElementById("map"), {
        center: { lat: 34.0522, lng: -118.2437 },
        zoom: 13,
        styles: [
          {
            featureType: "poi",
            elementType: "labels",
            stylers: [{ visibility: "off" }]
          },
          {
            featureType: "water",
            elementType: "geometry",
            stylers: [{ color: "#2E2E2E" }]
          },
          {
            featureType: "landscape",
            elementType: "geometry",
            stylers: [{ color: "#FFF8E7" }]
          },
          {
            featureType: "road",
            elementType: "geometry",
            stylers: [{ color: "#F3E5AB" }]
          },
          {
            featureType: "road",
            elementType: "geometry.stroke",
            stylers: [{ color: "#D2691E" }]
          }
        ],
        disableDefaultUI: false,
        zoomControl: true,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
      });

      google.maps.event.addListenerOnce(this.map, 'idle', () => {
        this.showNearbyPlaces();
      });
    },

    locatorButtonPressed() {
      if (!navigator.geolocation) {
        this.error = "Geolocation not supported by your browser";
        setTimeout(() => this.error = "", 3000);
        return;
      }
      
      this.loading = true;
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          this.showUserLocation(latitude, longitude);
          this.getAddressFrom(latitude, longitude);
          this.showNearbyPlaces();
          this.loading = false;
        },
        (err) => {
          this.error = err.message;
          this.loading = false;
          setTimeout(() => this.error = "", 3000);
        }
      );
    },

    showUserLocation(lat, lng) {
      const pos = { lat, lng };
      this.map.setCenter(pos);
      this.map.setZoom(15);

      if (this.marker) this.marker.setMap(null);
      
      this.marker = new google.maps.Marker({ 
        position: pos, 
        map: this.map,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 12,
          fillColor: "#D2691E",
          fillOpacity: 1,
          strokeColor: "#2c1e1e",
          strokeWeight: 3,
        },
        zIndex: 1000,
      });
    },

    getAddressFrom(lat, lng) {
      axios
        .get(
          `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=YOUR_API_KEY`
        )
        .then((res) => {
          if (res.data.results?.length) {
            this.address = res.data.results[0].formatted_address;
            this.error = "";
          }
        })
        .catch(() => {
          this.error = "Failed to fetch address";
          setTimeout(() => this.error = "", 3000);
        });
    },

    onSubmit() {
      if (!this.address) {
        this.error = "Please enter a location";
        setTimeout(() => this.error = "", 3000);
        return;
      }

      this.loading = true;
      axios
        .get(
          `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
            this.address
          )}&key=YOUR_API_KEY`
        )
        .then((res) => {
          if (res.data.results?.length) {
            const { lat, lng } = res.data.results[0].geometry.location;
            this.showUserLocation(lat, lng);
            this.address = res.data.results[0].formatted_address;
            this.error = "";
            this.showNearbyPlaces();
          }
          this.loading = false;
        })
        .catch(() => {
          this.error = "Failed to fetch location";
          this.loading = false;
          setTimeout(() => this.error = "", 3000);
        });
    },

    showNearbyPlaces() {
      if (!this.map) return;

      this.loading = true;
      this.placeMarkers.forEach(marker => marker.setMap(null));
      this.placeMarkers = [];
      this.restaurantCount = 0;
      this.cafeCount = 0;

      const service = new google.maps.places.PlacesService(this.map);
      const center = this.map.getCenter();

      const restaurantRequest = {
        location: center,
        radius: 2000,
        type: 'restaurant'
      };

      service.nearbySearch(restaurantRequest, (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
          this.restaurantCount = results.length;
          results.forEach((place) => {
            this.createMarker(place, 'restaurant');
          });
        }
        
        const cafeRequest = {
          location: center,
          radius: 2000,
          type: 'cafe'
        };
        
        service.nearbySearch(cafeRequest, (cafeResults, cafeStatus) => {
          if (cafeStatus === google.maps.places.PlacesServiceStatus.OK && cafeResults) {
            this.cafeCount = cafeResults.length;
            cafeResults.forEach((place) => {
              this.createMarker(place, 'cafe');
            });
          }
          this.placesCount = this.restaurantCount + this.cafeCount;
          this.loading = false;
          
          if (this.placesCount === 0) {
            this.error = "No cafes or restaurants found nearby";
            setTimeout(() => this.error = "", 3000);
          }
        });
      });
    },

    createMarker(place, type) {
      const marker = new google.maps.Marker({
        map: this.map,
        position: place.geometry.location,
        title: place.name,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: type === 'restaurant' ? '#D2691E' : '#F3E5AB',
          fillOpacity: 0.9,
          strokeColor: '#2c1e1e',
          strokeWeight: 2,
        },
        animation: google.maps.Animation.DROP,
      });

      this.placeMarkers.push(marker);

      const rating = place.rating ? `
        <div style="display: flex; align-items: center; gap: 4px; margin-top: 8px;">
          <span style="color: #FFA500;">⭐</span>
          <span style="font-weight: 600; color: #333;">${place.rating}</span>
          ${place.user_ratings_total ? `<span style="color: #666; font-size: 12px;">(${place.user_ratings_total})</span>` : ''}
        </div>
      ` : '';

      const priceLevel = place.price_level ? '💰'.repeat(place.price_level) : '';

      const infoWindow = new google.maps.InfoWindow({
        content: `
          <div style="padding: 12px; min-width: 200px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
            <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 4px;">
              <h3 style="margin: 0; font-size: 16px; font-weight: 600; color: #1a1a1a;">${place.name}</h3>
            </div>
            <p style="margin: 8px 0 0 0; font-size: 14px; color: #666; line-height: 1.4;">${place.vicinity}</p>
            ${rating}
            ${priceLevel ? `<p style="margin: 8px 0 0 0; font-size: 14px;">${priceLevel}</p>` : ''}
            ${place.opening_hours ? `
              <p style="margin: 8px 0 0 0; font-size: 13px; color: ${place.opening_hours.open_now ? '#10b981' : '#ef4444'}; font-weight: 500;">
                ${place.opening_hours.open_now ? 'Open now' : 'Closed'}
              </p>
            ` : ''}
            <button 
              onclick="window.vueMapComponent.addToFavorites(${JSON.stringify(place).replace(/"/g, '&quot;')})"
              style="
                margin-top: 12px;
                width: 60%;
                background: linear-gradient(135deg, #D4AF37 0%, #C4A747 100%);
                color: #FFF8E7;
                border: none;
                border-radius: 12px;
                padding: 8px 16px;
                font-size: 14px;
                font-weight: 600;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 6px;">
             Add to Favourites
            </button>
          </div>
        `,
      });

      marker.addListener("click", () => {
        infoWindow.open(this.map, marker);
      });
    },
  },
  
  beforeMount() {
    window.vueMapComponent = this;
  },
  
  beforeUnmount() {
    delete window.vueMapComponent;
  }
};
</script>

<style scoped>
* {
  box-sizing: border-box;
}

.map-container { 
  position: relative; 
  width: 100%; 
  height: 100vh;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
}

#map { 
  width: 100%; 
  height: 100%; 
}

.search-wrapper {
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  width: 90%;
  max-width: 600px;
}

.search-bar { 
  background:#E8D58A;
  padding: 12px;
  border-radius: 12px;
  display: flex;
  gap: 8px;
  align-items: center;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

.search-input-group {
  flex: 1;
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 12px;
  width: 20px;
  height: 20px;
  color: #9ca3af;
  pointer-events: none;
}

.search-input { 
  width: 100%;
  border: 2px solid #E8D58A;
  border-radius: 8px;
  padding: 10px 12px 10px 40px;
  font-size: 15px;
  outline: none;
  transition: all 0.2s;
  background: #FEFCF3;
}

.search-input:focus {
  border-color: #D4AF37;
  box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.1);
}

.location-btn {
  background: #FEFCF3;
  color: #8B7355;
  border: 2px solid #E8D58A;
  border-radius: 8px;
  padding: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.location-btn svg {
  width: 20px;
  height: 20px;
}

.location-btn:hover {
  background: #F3E5AB;
  border-color: #D4AF37;
  transform: scale(1.05);
}

.search-btn { 
  background:#D2691E;
  color: #FFF8E7;
  border: none;
  border-radius: 8px;
  padding: 10px 24px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 4px 6px -1px rgba(212, 175, 55, 0.4);
}

.search-btn:hover { 
  transform: translateY(-2px);
  box-shadow: 0 6px 12px -1px rgba(212, 175, 55, 0.5);
}

.legend-card {
  position: absolute;
  top: 100px;
  right: 20px;
  background: linear-gradient(to bottom right, #FFF8E7, #F3E5AB);
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  z-index: 10;
  min-width: 150px;
}

.legend-title {
  font-size: 14px;
  font-weight: 600;
  color: #8B7355;
  margin-bottom: 12px;
}

.legend-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: #A89063;
}

.legend-marker {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid #8B7355;
  box-shadow: 0 2px 4px rgba(139, 115, 85, 0.3);
}

.restaurant-marker {
  background: #D2691E;
}

.cafe-marker {
  background: #F3E5AB;
}

.user-marker {
  background: #C4A747;
}

@media (max-width: 640px) {
  .search-wrapper {
    width: 95%;
  }
  
  .search-bar {
    padding: 10px;
  }
  
  .legend-card {
    top: auto;
    bottom: 100px;
    right: 12px;
  }
}
</style>