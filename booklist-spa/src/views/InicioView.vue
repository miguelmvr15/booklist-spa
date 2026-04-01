<template>
  <div class="inicio">
    <h1>📚 Bienvenido a BookList</h1>

    <p class="descripcion">
      Organiza y administra tu biblioteca personal.
      Agrega libros, explora tu colección y revisa detalles fácilmente.
    </p>

    <router-link to="/libros" class="boton">
      Ver mis libros
    </router-link>

    <div class="estadisticas">
      <div class="stat">
        <h3>{{ totalLibros }}</h3>
        <p>Total de libros</p>
      </div>

      <div class="stat">
        <h3>{{ favoritos }}</h3>
        <p>Favoritos</p>
      </div>

      <div class="stat">
        <h3>{{ autores }}</h3>
        <p>Autores diferentes</p>
      </div>
    </div>

    <div class="features">
      <div class="feature">
        <h3>📖 Gestiona tus libros</h3>
        <p>Agrega y elimina libros fácilmente.</p>
      </div>

      <div class="feature">
        <h3>🖼 Portadas visuales</h3>
        <p>Visualiza tu colección con portadas.</p>
      </div>

      <div class="feature">
        <h3>🔎 Navegación rápida</h3>
        <p>Explora los detalles de cada libro.</p>
      </div>
    </div>
  </div>
</template>

<script>
import { libros as librosBase } from "../data/Libros"

export default {
  name: "InicioView",

  data() {
    const librosGuardados = localStorage.getItem("libros")

    return {
      libros: librosGuardados ? JSON.parse(librosGuardados) : librosBase
    }
  },

  computed: {
    totalLibros() {
      return this.libros.length
    },

    favoritos() {
      return this.libros.filter(l => l.favorito).length
    },

    autores() {
      const listaAutores = this.libros.map(l => l.autor)
      return new Set(listaAutores).size
    }
  }
}
</script>

<style scoped>
.inicio {
  max-width: 900px;
  margin: auto;
  text-align: center;
  color: inherit;
}

.descripcion {
  font-size: 18px;
  color: inherit;
  opacity: 0.85;
  margin-bottom: 30px;
}

.boton {
  display: inline-block;
  background: #4f46e5;
  color: white;
  padding: 12px 20px;
  border-radius: 8px;
  text-decoration: none;
  margin-bottom: 40px;
}

.boton:hover {
  background: #4338ca;
}

.estadisticas {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.stat {
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  color: inherit;
}

.stat h3 {
  font-size: 28px;
  margin-bottom: 5px;
  color: inherit;
}

.stat p {
  color: inherit;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.feature {
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  color: inherit;
}

.feature h3,
.feature p {
  color: inherit;
}

/* MODO OSCURO */

body.dark-mode .stat,
body.dark-mode .feature {
  background: #1e293b;
  color: #f8fafc;
}

body.dark-mode .descripcion {
  color: #e2e8f0;
}
</style>