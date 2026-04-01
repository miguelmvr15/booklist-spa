<template>
  <div class="card">
    <h2>Agregar libro</h2>

    <form @submit.prevent="guardarLibro" class="formulario">
      <input
        v-model.trim="titulo"
        type="text"
        placeholder="Título"
      />

      <input
        v-model.trim="autor"
        type="text"
        placeholder="Autor"
      />

      <input
        v-model.number="anio"
        type="number"
        placeholder="Año"
        min="0"
      />

      <select v-model="categoria">
        <option disabled value="">Seleccione categoría</option>
        <option>Novela</option>
        <option>Tecnología</option>
        <option>Fantasía</option>
        <option>Clásico</option>
        <option>Infantil</option>
        <option>Drama</option>
        <option>Aventura</option>
      </select>

      <input
        v-model.trim="portada"
        type="text"
        placeholder="Ruta o URL de la portada"
      />

      <input
        v-model.trim="pdf"
        type="text"
        placeholder="Ruta o URL del PDF (ej: /pdfs/principito.pdf)"
      />

      <textarea
        v-model.trim="sinopsis"
        placeholder="Escribe una sinopsis del libro"
        rows="5"
      ></textarea>

      <p v-if="error" class="error">{{ error }}</p>

      <button type="submit">Guardar</button>
    </form>
  </div>
</template>

<script>
export default {
  name: "LibroForm",

  data() {
    return {
      titulo: "",
      autor: "",
      anio: null,
      categoria: "",
      portada: "",
      pdf: "",
      sinopsis: "",
      error: ""
    }
  },

  methods: {
    guardarLibro() {
      this.error = ""

      if (!this.titulo || !this.autor || !this.anio) {
        this.error = "Debes completar título, autor y año."
        return
      }

      const libro = {
        id: Date.now(),
        titulo: this.titulo,
        autor: this.autor,
        anio: Number(this.anio),
        categoria: this.categoria || "Sin categoría",
        portada:
          this.portada ||
          "https://picsum.photos/200/300?random=" + Date.now(),
        pdf: this.pdf || "",
        sinopsis: this.sinopsis || "Sin sinopsis disponible.",
        favorito: false
      }

      this.$emit("agregar", libro)

      this.resetFormulario()
    },

    resetFormulario() {
      this.titulo = ""
      this.autor = ""
      this.anio = null
      this.categoria = ""
      this.portada = ""
      this.pdf = ""
      this.sinopsis = ""
      this.error = ""
    }
  }
}
</script>

<style scoped>
.card {
  background: white;
  padding: 24px;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
  max-width: 700px;
  margin-bottom: 24px;
}

h2 {
  margin-bottom: 18px;
  font-size: 24px;
}

.formulario {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

input,
select,
textarea {
  padding: 12px;
  border: 1px solid #d0d7de;
  border-radius: 10px;
  font-size: 15px;
  outline: none;
  font-family: inherit;
}

input:focus,
select:focus,
textarea:focus {
  border-color: #4f8cff;
  box-shadow: 0 0 0 3px rgba(79, 140, 255, 0.15);
}

textarea {
  resize: vertical;
  min-height: 120px;
}

button {
  background: #2563eb;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  transition: background 0.2s ease;
}

button:hover {
  background: #1d4ed8;
}

.error {
  margin: 0;
  color: #dc2626;
  font-size: 14px;
  font-weight: 500;
}
</style>