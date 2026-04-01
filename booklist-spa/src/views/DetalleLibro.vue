<template>
  <div v-if="libro" class="detalle-libro">
    <div class="contenedor">
      <div class="imagen-section">
        <img
          :src="libro.portada || portadaPorDefecto"
          :alt="libro.titulo"
          class="portada"
        />
      </div>

      <div class="info-section">
        <span class="categoria">
          {{ libro.categoria || "Sin categoría" }}
        </span>

        <h1>{{ libro.titulo }}</h1>

        <p class="autor">
          <strong>Autor:</strong> {{ libro.autor }}
        </p>

        <p class="anio">
          <strong>Año:</strong> {{ libro.anio }}
        </p>

        <div class="sinopsis-box">
          <h3>Sinopsis</h3>
          <p>{{ libro.sinopsis || "Sin sinopsis disponible." }}</p>
        </div>

        <div class="pdf-box" v-if="libro.pdf">
          <h3>Libro en PDF</h3>

          <iframe
            :src="libro.pdf"
            class="visor-pdf"
            frameborder="0"
          ></iframe>

          <a :href="libro.pdf" target="_blank" class="abrir-pdf">
            Abrir PDF en una pestaña nueva
          </a>
        </div>

        <router-link to="/libros" class="volver">
          ← Volver a libros
        </router-link>
      </div>
    </div>
  </div>

  <div v-else class="no-encontrado">
    <h2>Libro no encontrado</h2>
    <router-link to="/libros" class="volver-secundario">
      Volver
    </router-link>
  </div>
</template>

<script>
import { libros as librosBase } from "../data/Libros"

export default {
  data() {
    return {
      libro: null,
      portadaPorDefecto: "https://picsum.photos/200/300?grayscale"
    }
  },

  created() {
    this.buscarLibro()
  },

  watch: {
    "$route.params.id"() {
      this.buscarLibro()
    }
  },

  methods: {
    buscarLibro() {
      const id = this.$route.params.id
      const librosGuardados = JSON.parse(localStorage.getItem("libros")) || []
      const fuente = librosGuardados.length ? librosGuardados : librosBase

      this.libro = fuente.find(l => String(l.id) === String(id)) || null
    }
  }
}
</script>

<style scoped>
.detalle-libro {
  padding: 30px;
}

.contenedor {
  display: flex;
  gap: 34px;
  align-items: flex-start;
  background: linear-gradient(135deg, #ffffff, #f8fafc);
  padding: 36px;
  border-radius: 24px;
  box-shadow: 0 16px 34px rgba(15, 23, 42, 0.08);
  border: 1px solid #e5e7eb;
}

.imagen-section {
  flex: 0 0 260px;
}

.portada {
  width: 100%;
  max-width: 260px;
  border-radius: 18px;
  box-shadow: 0 14px 26px rgba(15, 23, 42, 0.16);
  object-fit: cover;
}

.info-section {
  flex: 1;
}

.categoria {
  display: inline-block;
  background: #e0e7ff;
  color: #4338ca;
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 14px;
  margin-bottom: 16px;
  font-weight: 700;
}

h1 {
  margin: 0 0 18px;
  font-size: 52px;
  line-height: 1.02;
  color: inherit;
}

.autor,
.anio {
  font-size: 18px;
  margin: 10px 0;
  color: inherit;
}

.sinopsis-box,
.pdf-box {
  margin-top: 26px;
  background: #f8fafc;
  border-radius: 18px;
  padding: 22px;
  border: 1px solid #e5e7eb;
}

.sinopsis-box h3,
.pdf-box h3 {
  margin-top: 0;
  margin-bottom: 12px;
}

.sinopsis-box p {
  line-height: 1.8;
  color: inherit;
  margin: 0;
}

.visor-pdf {
  width: 100%;
  height: 500px;
  border-radius: 12px;
  background: white;
  margin-top: 10px;
}

.abrir-pdf {
  display: inline-block;
  margin-top: 12px;
  color: #4f46e5;
  text-decoration: none;
  font-weight: 700;
}

.volver,
.volver-secundario {
  display: inline-block;
  margin-top: 24px;
  text-decoration: none;
  background: #4f46e5;
  color: white;
  padding: 11px 18px;
  border-radius: 12px;
  font-weight: 700;
}

.volver:hover,
.volver-secundario:hover {
  background: #4338ca;
}

.no-encontrado {
  padding: 30px;
}

body.dark-mode .contenedor {
  background: linear-gradient(135deg, #1e293b, #243244);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

body.dark-mode .sinopsis-box,
body.dark-mode .pdf-box {
  background: #243244;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

@media (max-width: 768px) {
  .contenedor {
    flex-direction: column;
    padding: 24px;
  }

  .imagen-section {
    flex: unset;
    width: 100%;
  }

  .portada {
    max-width: 220px;
  }

  h1 {
    font-size: 34px;
  }

  .visor-pdf {
    height: 350px;
  }
}
</style>