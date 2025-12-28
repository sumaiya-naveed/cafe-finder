<template>
    <nav class="navbar navbar-expand-lg navbar-light"style="background-color: #6F4E37;" >
  <div class="container-fluid" style="height: 7rem;" >

    <a class="navbar-brand" href="#"  >
      <img src="/public/logo3.png" alt="Logo" style="height:6rem; width:6rem ;margin-top:
      8px;color:white;" class="bg-transparent">
    </a>

    <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
      <ul class="navbar-nav">
        <li class="nav-item " >
          <router-link class="nav-link" to="/" style="font-weight: 500;font-size:19px; color: #F3E5AB;">Home</router-link>
        </li>
        <li class="nav-item" >
          <router-link class="nav-link" to="/about" style="font-weight: 500; font-size:19px;color: #F3E5AB;">About us</router-link>
        </li>
        <li class="nav-item">
          <router-link class="nav-link" to="/favourites"  style="font-weight: 500;font-size:19px; color:#F3E5AB;">Favourites</router-link>
        </li>
      </ul> 
    </div>
  </div>
</nav>
</template>


<style scoped>
.navbar-light .navbar-nav .nav-link:hover {
  color: #E8D58A !important;
}

.custom-btn:hover{
  background-color:#F3E5AB ;
  border: 2px solid #D2691E;
  border-radius: 12px;
}



</style>

