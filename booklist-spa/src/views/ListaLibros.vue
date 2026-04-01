<template>
  <div>
    <h1>Lista de libros</h1>

    <div class="form">
      <input
        v-model="nuevoTitulo"
        @keyup.enter="agregarLibro"
        placeholder="Título del libro"
      />

      <input
        v-model="nuevoAutor"
        @keyup.enter="agregarLibro"
        placeholder="Autor"
      />

      <input
        v-model="nuevoAnio"
        @keyup.enter="agregarLibro"
        placeholder="Año"
        type="number"
      />

      <input
        v-model="nuevaCategoria"
        @keyup.enter="agregarLibro"
        placeholder="Categoría"
      />

      <input
        v-model="nuevaPortada"
        @keyup.enter="agregarLibro"
        placeholder="URL de la portada"
      />

      <input
        v-model="nuevoPdf"
        @keyup.enter="agregarLibro"
        placeholder="Ruta del PDF (ej: /pdfs/principito.pdf)"
      />

      <textarea
        v-model="nuevaSinopsis"
        placeholder="Sinopsis del libro"
        rows="4"
      ></textarea>

      <button @click="agregarLibro">
        Agregar libro
      </button>
    </div>

    <input
      v-model="busqueda"
      placeholder="🔎 Buscar libro..."
      class="buscador"
    />

    <p v-if="libros.length === 0" class="mensaje">
      No hay libros disponibles
    </p>

    <div class="grid-libros">
      <div
        v-for="libro in librosFiltrados"
        :key="libro.id"
        class="card"
      >
        <span
          class="favorito"
          @click="toggleFavorito(libro)"
        >
          {{ libro.favorito ? "⭐" : "☆" }}
        </span>

        <img
          v-if="libro.portada"
          :src="libro.portada"
          class="portada"
          :alt="libro.titulo"
        />

        <h2>{{ libro.titulo }}</h2>

        <p><strong>Autor:</strong> {{ libro.autor }}</p>
        <p><strong>Año:</strong> {{ libro.anio }}</p>
        <p><strong>Categoría:</strong> {{ libro.categoria }}</p>

        <router-link :to="'/libro/' + libro.id" class="detalle-link">
          Ver detalle
        </router-link>

        <br /><br />

        <button @click="eliminarLibro(libro.id)">
          Eliminar
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { libros as librosBase } from "../data/Libros"

export default {
  data() {
    const librosGuardados = localStorage.getItem("libros")

    return {
      libros: librosGuardados ? JSON.parse(librosGuardados) : librosBase,

      nuevoTitulo: "",
      nuevoAutor: "",
      nuevoAnio: "",
      nuevaCategoria: "",
      nuevaPortada: "",
      nuevoPdf: "",
      nuevaSinopsis: "",

      busqueda: ""
    }
  },

  methods: {
    agregarLibro() {
      if (!this.nuevoTitulo || !this.nuevoAutor || !this.nuevoAnio) {
        alert("Completa título, autor y año")
        return
      }

      const nuevoLibro = {
        id: Date.now(),
        titulo: this.nuevoTitulo.trim(),
        autor: this.nuevoAutor.trim(),
        anio: Number(this.nuevoAnio),
        categoria: this.nuevaCategoria.trim() || "Sin categoría",
        portada:
          this.nuevaPortada.trim() ||
          "https://picsum.photos/200/300?random=" + Date.now(),
        pdf: this.nuevoPdf.trim() || "",
        sinopsis:
          this.nuevaSinopsis.trim() || "Sin sinopsis disponible.",
        favorito: false
      }

      this.libros.push(nuevoLibro)
      localStorage.setItem("libros", JSON.stringify(this.libros))

      this.nuevoTitulo = ""
      this.nuevoAutor = ""
      this.nuevoAnio = ""
      this.nuevaCategoria = ""
      this.nuevaPortada = ""
      this.nuevoPdf = ""
      this.nuevaSinopsis = ""
    },

    eliminarLibro(id) {
      this.libros = this.libros.filter(libro => libro.id !== id)
      localStorage.setItem("libros", JSON.stringify(this.libros))
    },

    toggleFavorito(libro) {
      libro.favorito = !libro.favorito
      localStorage.setItem("libros", JSON.stringify(this.libros))
    }
  },

  computed: {
    librosFiltrados() {
      return this.libros.filter(libro =>
        libro.titulo.toLowerCase().includes(this.busqueda.toLowerCase())
      )
    }
  }
}
</script>

<style scoped>
.form {
  margin-bottom: 30px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  background: linear-gradient(135deg, #ffffff, #f8fafc);
  padding: 18px;
  border-radius: 18px;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
  border: 1px solid #e5e7eb;
}

.form input,
.form textarea {
  padding: 11px 12px;
  border-radius: 10px;
  border: 1px solid #d1d5db;
  font-size: 14px;
  background: #fff;
}

.form textarea {
  width: 100%;
  resize: vertical;
  min-height: 90px;
}

.form button {
  background: #4f46e5;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 10px;
  cursor: pointer;
}

.form button:hover {
  background: #4338ca;
}

.buscador {
  width: 100%;
  padding: 12px 14px;
  border-radius: 14px;
  border: 1px solid #d6dbe4;
  margin-bottom: 22px;
  background: #ffffff;
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05);
}

.mensaje {
  color: inherit;
  margin-bottom: 20px;
}

.grid-libros {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 22px;
  margin-top: 20px;
}

.card {
  background: linear-gradient(180deg, #ffffff, #fbfcfe);
  padding: 14px;
  border-radius: 18px;
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.08);
  transition: all 0.25s ease;
  position: relative;
  border: 1px solid #e7ebf1;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 34px rgba(15, 23, 42, 0.12);
}

.card h2 {
  margin: 8px 0 10px 0;
  font-size: 1.9rem;
  line-height: 1.05;
  color: inherit;
}

.card p {
  color: inherit;
  margin: 8px 0;
}

.card button {
  background: #ef4444;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 10px;
  cursor: pointer;
}

.card button:hover {
  background: #dc2626;
}

.portada {
  width: 100%;
  height: 260px;
  object-fit: cover;
  border-radius: 14px;
  margin-bottom: 12px;
  border: 1px solid #e5e7eb;
}

.favorito {
  position: absolute;
  top: 10px;
  right: 14px;
  font-size: 22px;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.75);
  width: 34px;
  height: 34px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
}

.detalle-link {
  display: inline-block;
  margin-top: 10px;
  color: #4f46e5;
  text-decoration: none;
  font-weight: 700;
}

.detalle-link:hover {
  text-decoration: underline;
}

body.dark-mode .form {
  background: linear-gradient(135deg, #1e293b, #243244);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

body.dark-mode .card {
  background: linear-gradient(180deg, #1e293b, #243244);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

body.dark-mode .buscador {
  background: #1e293b;
}

body.dark-mode .favorito {
  background: rgba(30, 41, 59, 0.85);
}
</style>