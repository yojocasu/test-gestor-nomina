<template>
  <div class="ui secondary menu">
    <div class="ui container">
        <div class="menu left">
            <router-link class="item" to='/'> Nomina </router-link>
        </div>
        <router-link class="menu center" to='/'> 
            <img src="../assets/nomina.png" alt="Home" class="ui small image">
        </router-link>

        <div class="menu right">
            <router-link class="item" to='/account'> Hola, {{ user.displayName|| user.email}}</router-link>
        </div>
        <span class="ui item logout" @click="logOut">
            <i class="sign-out icon"></i>
        </span>
    </div>
  </div>
</template>

<script>
import {useStore} from 'vuex';
import {computed} from 'vue';
import {signOut, auth} from '../Utils/fireBase.js';

export default {
    name:"Menu",
    setup(){
        const store = useStore();
        const user = computed(() =>{return store.state.user});
        
        const logOut = () => {signOut(auth);}
        return {user, logOut}
    }
}
</script>

<style lang="scss" scoped>
.ui.menu.secondary{
    background-color: #16202b;

    .item{
        color: white;
        &:hover{
             color: #1fa1f1;
        }
    }

    .menu.left{
        width: 50%;
    }
    .menu.right{
        width: 50%;
        justify-content: flex-end;

        .logout:hover{           
            cursor: pointer;
            i {
                color: red;
            }
        }
    }

    .menu.center{
        background-color: #16212b;
        position: relative;
        top: 15px;
        padding: 20px;
        margin: -20px;
        border-radius: 50%;
        .ui.image{
            width: 40px;
        }

        &:hover{
            box-shadow: 0px 10px 10px -3px rgba(0,0,0,0.3);
            -webkit-box-shadow: 0px 10px 10px -3px rgba(0,0,0,0.3);
            -moz-box-shadow: 0px 10px 10px -3px rgba(0,0,0,0.3);
        }
    }
}
</style>