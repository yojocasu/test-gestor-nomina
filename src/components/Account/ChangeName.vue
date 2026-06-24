<template>
  <form class="ui form change-name" @submit.prevent="onChangeName">
    <input type="text" placeholder="Complete Name" v-model="name" :class="{error: formError}">
    <button type="submit" class="ui button primary" :class="{loading}">Actualizar</button>
  </form>
</template>

<script>
import * as Yup from 'yup';
import {ref} from 'vue';
import {updateProfileInfo} from '../../Utils/fireBase.js';
import {useStore} from 'vuex';
export default {
    name:"ChangeName",
    setup(){
        let name = ref('');
        let formError = ref(false);
        let loading = ref(false);
        const store = useStore();
        const validateForm = Yup.object().shape({
            name: Yup.string().min(6,true).required(true),
        });

        const onChangeName = async () =>{
            formError.value = false;
            loading.value = true;
            try {
                await validateForm.validate({name: name.value} , {abortEarly: false}); 
                try {
                    await updateProfileInfo({displayName: name.value,});
                    store.dispatch('reloadUser');
                } catch (err) {
                     console.log('error',err);  
                }
            } catch (e) {
                console.log('error',e);  
                e.inner.forEach(x => {
                    formError.value = x.message;
                });
            }
             loading.value = false;
        }

        return{name, onChangeName, formError, loading}
    }
}
</script>

<style lang="scss" scoped>
.ui.form.change-name{
    text-align: center;

    input.error{
        border-color: #faa;
        background-color: #ffeded;
    }

    .ui.button{
        margin: 20px 0 0 0;
    }
}
</style>