<template>

<div class="sidebar">

  <div class="logo">
    📚 <span>BookList</span>
  </div>

  <nav>

    <router-link to="/" class="link">
      Inicio
    </router-link>

    <router-link to="/libros" class="link">
      Libros
    </router-link>

  </nav>

</div>

</template>

<script>
export default {
  name: "Navbar"
}
</script>

<style scoped>

.sidebar{
width:220px;
min-height:100vh;
background:linear-gradient(180deg,#1e293b,#0f172a);
padding:30px 18px;
display:flex;
flex-direction:column;
gap:40px;
box-shadow:4px 0 20px rgba(0,0,0,0.15);
}

.logo{
font-size:22px;
font-weight:700;
color:white;
letter-spacing:0.5px;
display:flex;
align-items:center;
gap:8px;
}

nav{
display:flex;
flex-direction:column;
gap:10px;
}

.link{
text-decoration:none;
color:#cbd5f5;
padding:10px 14px;
border-radius:10px;
font-size:15px;
transition:0.25s;
}

.link:hover{
background:rgba(255,255,255,0.08);
color:white;
}

.router-link-active{
background:#4f46e5;
color:white;
font-weight:600;
}

</style>