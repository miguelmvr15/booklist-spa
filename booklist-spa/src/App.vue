<template>
  <div class="layout">
    <Navbar />

    <div class="main">
      <h1>Bienvenido {{ usuario }}</h1>

      <div class="contador">
        <p>Contador: {{ contador }}</p>

        <button @click="incrementar">+</button>
        <button @click="decrementar">-</button>

        <button @click="toggleDark">
          🌙 Cambiar modo
        </button>
      </div>

      <router-view />
    </div>
  </div>
</template>

<script>
import Navbar from "./components/Navbar.vue"

export default {
  components: {
    Navbar
  },

  data() {
    return {
      usuario: "Miguel",
      contador: 0,
      dark: false
    }
  },

  mounted() {
    const modoGuardado = localStorage.getItem("modoOscuro") === "true"
    this.dark = modoGuardado

    if (modoGuardado) {
      document.body.classList.add("dark-mode")
    }
  },

  methods: {
    incrementar() {
      this.contador++
    },

    decrementar() {
      this.contador--
    },

    toggleDark() {
      this.dark = !this.dark

      document.body.classList.toggle("dark-mode")

      localStorage.setItem("modoOscuro", this.dark)
    }
  }
}
</script>

<style>
.layout {
  display: flex;
  min-height: 100vh;
}

.main {
  flex: 1;
  padding: 40px;
  background: transparent;
  transition: 0.3s;
}

.contador {
  margin: 20px 0 28px;
  background: linear-gradient(135deg, #ffffff, #f8fafc);
  padding: 20px;
  border-radius: 18px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
  border: 1px solid #e5e7eb;
}

.contador p {
  margin-top: 0;
  margin-bottom: 14px;
  font-size: 18px;
  font-weight: 600;
}

button {
  margin-right: 10px;
}

body.dark-mode .main {
  background: transparent;
}

body.dark-mode .contador {
  background: linear-gradient(135deg, #1e293b, #243244);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.3);
}
</style>