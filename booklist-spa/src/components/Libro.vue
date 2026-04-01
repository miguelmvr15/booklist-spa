<template>

<div class="libro-card">

<img :src="libro.portada" class="portada"/>

<div class="info">

<h3>{{ libro.titulo }}</h3>

<p class="autor">
{{ libro.autor }} • {{ libro.anio }}
</p>

<p class="categoria">
{{ libro.categoria }}
</p>

<div class="acciones">

<router-link :to="'/libros/'+libro.id" class="ver">
Ver detalles
</router-link>

<button @click="$emit('eliminar', libro.id)">
Eliminar
</button>

</div>

</div>

</div>

</template>

<script>

export default{
props:["libro"]
}

</script>

<style scoped>

.libro-card{
display:flex;
gap:16px;
background:white;
padding:16px;
border-radius:12px;
box-shadow:0 4px 10px rgba(0,0,0,0.08);
margin-bottom:16px;
}

.portada{
width:90px;
border-radius:6px;
}

.info{
flex:1;
}

.autor{
color:#555;
margin-top:4px;
}

.categoria{
font-size:13px;
color:#777;
margin-top:6px;
}

.acciones{
margin-top:10px;
display:flex;
gap:10px;
}

button{
background:#ef4444;
color:white;
border:none;
padding:6px 10px;
border-radius:6px;
cursor:pointer;
}

.ver{
background:#2563eb;
color:white;
padding:6px 10px;
border-radius:6px;
text-decoration:none;
}

</style>