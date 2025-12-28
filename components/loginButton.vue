 <template>
  <button class="btn" @click="showLogin = true" style="padding:10px 25px; background:#E8D58A; color:#6F4E37; border-radius:8px;font-weight:600;text-decoration:none;">Login </button>
 <div v-if="!showSignup">
 <div class="modal-overlay" v-if="showLogin" @click.self="closeLogin">
    <div class="modal-content">
      <button class="close-button" @click="closeLogin">x</button>
      <h2 style="display:flex; justify-content:center; align-items:center;">Login</h2>
      <form @submit.prevent="handleLogin" class="login-form">
        <label for="email">Email:</label>
        <input type="email" id="email" v-model="email" required />

        <label for="password">Password:</label>
        <input type="password" id="password" v-model="password" required />

        <p>don't have an account? <a href="#" @click.prevent="toggleForm">signup</a> </p>

        <button type="submit">Login</button>
      </form>
    </div>
  </div>
</div>

<div v-else>
  <div class="modal-overlay">
    <div class="modal-content">
      <button class="close-button" @click="closeSignup">x</button>
      <h2 style="display:flex; justify-content:center; align-items:center;">Signup</h2>
      <form class="login-form" @submit.prevent="handleSignup">
        <label for="email">Email:</label>
        <input type="email" id="email" v-model="email" required />

        <label for="username">Username:</label>
        <input type="text" id="username" v-model="username" required />



        <label for="password">Password:</label>
        <input type="password" id="password" v-model="password" required />
        <button type="submit">Register</button>

        <p>Already have an account? <a href="#" @click.prevent="toggle"> Login </a></p>
      </form>
    </div>
  </div>
</div>
</template>

<script>
export default {
  data() {
    return {
      showLogin: false,
      email: '',
      password: '',
      username:'',
      showSignup:false,
    };
  },
  methods: {
    handleLogin() {
      alert(`Email: ${this.email}\nPassword: ${this.password}`);
      this.closeLogin();
    },
    closeLogin() {
      this.showLogin = false;
      this.email = '';
      this.password = '';
    },
    closeSignup(){
      this.showSignup = false;
      this.email= '';
      this.username = '';
      this.password = '';
    },
    handleSignup() {
      alert(`Email: ${this.email}\nUsername: ${this.username}\nPassword: ${this.password}`);
      this.closeSignup();
    },
    toggleForm(){
      this.showLogin = false;
      this.showSignup = true;
    },
    toggle(){
      this.showLogin = true;
      this.showSignup = false;
    }


  },
};
</script>


<style>

  

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.modal-content {
  background-color:#FFF8E7;
  padding: 2rem;
  border-radius: 8px;
  width: 90%;
  max-width: 400px;
  position: relative;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.3);
}

.close-button {
  position: absolute;
  top: 10px;
  right: 15px;
  font-size: 24px;
  background: none;
  border: none;
  cursor: pointer;
}

.login-form {
  display: flex;
  flex-direction: column;
  margin-top: 1rem;
  background: transparent;
}

.login-form label {
  margin: 10px 0 5px;
  color: #2E2E2E;
}

.login-form input {
  padding: 8px;
  font-size: 14px;
  margin-bottom: 10px;
  border-radius: 25px;
  border: 2px solid #D2691E;

}

 .login-form button {
  padding: 10px;
  background-color:#2c1e1e;
  color: white;
  border: none;
  font-size: 16px;
  cursor: pointer;
  margin-top: 10px;
  border-radius: 20px;
}
 .login-form button:hover {
  background-color: #8D6E63;
} 
</style>


