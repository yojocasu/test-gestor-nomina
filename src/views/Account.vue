<template>
  <div class="account">
    <Layout>
        <h1>Bienvenido a los ajustes</h1>

        <div class="account__section">
            <p class="title" >Cambiar Nombre <span v-if="user.displayName">{{user.displayName}}</span></p>
            <ChangeName />
        </div>
        
        <div class="account__section">
            <p class="title" >Cambiar Email <span v-if="user.email">{{user.email}}</span></p>
            <ChangeEmail />
        </div>
        <div class="account__section">
            <p class="title" >Cambiar Pass</p>
            <ChangePass />
        </div>
    </Layout>
  </div>
</template>

<script>
import Layout from '../layout/Layout.vue';
import {computed} from 'vue';
import {useStore} from 'vuex';
import ChangeName from '../components/Account/ChangeName.vue';
import ChangeEmail from '../components/Account/ChangeEmail.vue';
import ChangePass from '../components/Account/ChangePass.vue';

export default {
    name:"account",
    components:{Layout, ChangeName, ChangeEmail, ChangePass},
    setup(){
        const store = useStore();
        const user = computed(() =>{ return store.state.user });

        return{user};
    }
}
</script>

<style lang="scss" scoped>
.account{
    h1{
        margin: 50px 0;
        text-align: center;
    }

    &__section{
            position: relative;
            padding: 10px;
            border: 1px solid #16212b;
            padding-top: 25px;
            margin-top: 40px;

        .title{
            position: absolute;
            top: -12px;
            background-color: #16212b;
            color: white;
            padding: 2px 10px;
        }
    }
}
</style>