<template>
    <template v-if="user"> 
      <router-view/>
    </template>
    <Auth v-if="!user && user!==undefined"/>
</template>

<style lang="scss">
</style>
<script>
import {onMounted, computed} from 'vue';
import { auth } from './Utils/fireBase';
import {useStore} from 'vuex';
import Auth from './views/Auth.vue';

export default ({
  name:"app",
  components:{Auth},
  setup() {
    const store = useStore();
    const user = computed(() => store.state.user);

    onMounted(() =>{
      auth.onAuthStateChanged((user)=>{
        store.commit('setUser', user);
      })
    });

    return {user}
  },
})

</script>


