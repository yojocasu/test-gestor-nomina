<template>
  <div class="auth">
    <Login v-if="showLogin" :changerForm="changerForm"/>
    <Register v-if="!showLogin" :changerForm="changerForm" />
  </div>
</template>

<script>
import {ref} from 'vue';
import Login from '../components/Auth/Login.vue';
import Register from '../components/Auth/Register.vue';
export default {
    name:"App",
    components:{Login, Register},
    setup(){
        let showLogin = ref(true);
        const changerForm = () =>{
            showLogin.value = !showLogin.value;
        }
        return{ showLogin, changerForm }
    },
    
}
</script>

<style lang="scss" scoped>
    .auth{
        height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: rgb(4,78,157);
        background: linear-gradient(0deg, rgba(4,75,157,1) 0%, rgba(0,174,255,1) 100%)
    }
</style>