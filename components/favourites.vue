<template>
    <div>
        <navbar/>
    </div>
  <div class="favourites-page">
      <router-link to="/map"style="padding:10px 25px;background:#E8D58A;color:white; border-radius:100%;font-weight:600;text-decoration:none;"> <- </router-link>


    <div v-if="favourites.length === 0" class="empty-state">
      <h2>No favourites yet!</h2>
      <p>Explore the map and add your favorite cafes and restaurants.</p>
      <button @click="goBack" class="explore-btn"> Explore Map </button>

    </div>

    <div v-else class="favourites-grid">
      <div v-for="fav in favourites" :key="fav.place_id" class="favourite-card">
        <div class="card-header">
          <div class="cafe-icon">☕</div>
          <button @click="removeFromFavourites(fav.place_id)" class="delete-btn" title="Remove from favourites">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
            </svg>
          </button>
        </div>
        
        <div class="card-body">
          <h3 class="cafe-name">{{ fav.name }}</h3>
          <div class="cafe-location">
            <svg class="location-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            <span>{{ fav.vicinity }}</span>
          </div>
          
          <div v-if="fav.rating" class="cafe-rating">
            <span class="rating-text">
              {{ fav.rating }} 
              <span v-if="fav.user_ratings_total" class="reviews-count">({{ fav.user_ratings_total }} reviews)</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import navbar from './navbar.vue'
export default {
  name: 'Favourites',
  
  data() {
    return {
      favourites: []
    };
  },
  
  mounted() {
    this.loadFavourites();
  },
  
  methods: {
    loadFavourites() {
      const saved = localStorage.getItem('favoriteCafes');
      if (saved) {
        this.favourites = JSON.parse(saved);
      }
    },
    
    removeFromFavourites(placeId) {
        this.favourites = this.favourites.filter(f => f.place_id !== placeId);
        localStorage.setItem('favoriteCafes', JSON.stringify(this.favourites));
    },
    
    goBack() {
      this.$router.push('/map');
    }
  }
};
</script>

<style scoped>
.favourites-page {
  width: 100%;
  min-height: 100vh;
  padding: 40px 20px;
  background-color: #FFF8E7;
}

.empty-state {
  max-width: 500px;
  margin: 80px auto;
  text-align: center;
  padding: 60px 40px;
  background: #FEFCF3;
  border: 3px dashed #E8D58A;
  border-radius: 16px;
}

.empty-state h2 {
  color: #8B7355;
  margin: 0 0 12px 0;
  font-size: 24px;
}

.empty-state p {
  color: #A89063;
  margin: 0 0 24px 0;
  font-size: 16px;
}

.explore-btn {
  background: #D2691E;
  color: #FFF8E7;
  border: none;
  border-radius: 8px;
  padding: 12px 32px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 4px 6px rgba(212, 175, 55, 0.4);
}

.explore-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(212, 175, 55, 0.5);
}

.favourites-grid {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
}

.favourite-card {
  background: #FEFCF3;
  border: 2px solid #E8D58A;
  border-radius: 16px;
  padding: 20px;
  transition: all 0.3s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}


.delete-btn {
  background: #D2691E;
  border: 2px solid #D2691E;
  border-radius: 8px;
  padding: 8px;
  cursor: pointer;
  color: #8B7355;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content:center;
}

.delete-btn svg {
  width: 20px;
  height: 20px;
  color: white;
}

.card-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.cafe-name {
  font-size: 20px;
  font-weight: 700;
  color: #8B7355;
  margin: 0;
  line-height: 1.3;
}

.cafe-location {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: #A89063;
  font-size: 14px;
  line-height: 1.5;
}

.location-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  margin-top: 2px;
}

.cafe-rating {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 12px;
  border-top: 2px solid #E8D58A;
}

.rating-text {
  font-size: 15px;
  font-weight: 600;
  color: #D4AF37;
}

.reviews-count {
  font-size: 13px;
  font-weight: 400;
  color: #A89063;
}

@media (max-width: 768px) {
  .favourites-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  
  .favourites-page {
    padding: 20px 12px;
  }
}
</style>