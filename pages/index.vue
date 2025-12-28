<template>
  <div class="page-wrapper">
    <Navbar />
    <section class="map-section">
      <div class="map-container">
        <div class="heading1">
        <h1 style="text-align:left; font-weight: 900;color:#6F4E37">Not Sure Where to Grab Your Next Cup of Coffee?</h1>
        <p style="color:#8B7355">whether you need a cozy corner to study, a peaceful place to unwind, or a trendy cafe to meet friends, we've got you covered. Explore cafes around you with real reviews and directions all in one place.</p>
         <div class="button-group" style="display:flex; justify-content:left; gap:15px; margin-top:20px;">
         <LoginForm/>
         <router-link to="/map"style="padding:10px 25px;background:#D2691E;color:white; border-radius:8px;font-weight:600;text-decoration:none;">Go to Map </router-link>
         </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import Navbar from '~/components/navbar.vue';
import { ref } from "vue";
import LoginForm from "~/components/loginButton.vue";

const showLogin = ref(false);


</script>

<style>

.page-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  color: #2E2E2E;
  background-color: #FFF8E7;
  background-image: url('/public/background.jpeg');
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;


}

.navbar {
  width: 100%;
  height: 5rem;
  position: sticky;
  
}

 .map-section {
  margin-top: 3rem;
  display: flex;
  align-items:start;
  justify-content:start;
  overflow: hidden;
  border-radius: 23px;
} 

 .map-container {
  flex: 1;
  width: 100%;
  height: 100%;
} 

.nav-link :hover{
  font-size: 20px;
  margin-top: 10px;
  color:#F3E5AB;
}
.heading1{
  margin-left: 10rem;
  font-size: 19px;
  margin-top:11rem;
  text-align: left;
  width: 50rem;
}
</style>
