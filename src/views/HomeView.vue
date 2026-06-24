<template>
  <div>
    <h1>Estamos en la home</h1>
    <button @click="logOut">Cerrar Sesion</button>
  </div>
</template>

<script>
import {auth, signOut} from '../Utils/fireBase.js';
export default {
  name: 'HomeView',
  components: {
  },
  setup(){
    const logOut =()=>{
        signOut(auth);
    };
    return {logOut}
  }
}
</script>
