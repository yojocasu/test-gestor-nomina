<template>
  <form class="ui form change-email" @submit.prevent="onChangeEmail">
    <div class="two fields">
        <div class="field">
            <input type="text" placeholder="New Email" v-model="formData.email" :class="{error: formError}">
        </div>
        <div class="field">
            <input type="password" placeholder="Pass" v-model="formData.pass" :class="{error: formError}">
        </div>
    </div>  
    <p v-if="menssageError">{{menssageError}}</p>
    <button type="submit" class="ui button primary" :class="{loading}">Actualizar</button>
  </form>
</template>

<script>
import * as Yup from 'yup';
import {ref} from 'vue';
import {reauthenticate} from '../../Utils/firebaseFunctions.js';
import {useStore} from 'vuex';
import {auth, updateEmail, signOut} from '../../Utils/fireBase.js';

export default {
    name:"ChangeEmail",
    setup(){
        let formData = {};
        let formError = ref(false);
        let loading = ref(false);
        const store = useStore();
        let menssageError = ref('');

        const validateForm = Yup.object().shape({
            email: Yup.string().email(true).required(true),
            pass: Yup.string().required(true),
        });

        const onChangeEmail = async () =>{
            formError.value = false;
            loading.value = true;
            menssageError.value = '';
            try {
                await validateForm.validate(formData, {abortEarly: false}); 
                try {
                    await reauthenticate(formData.pass);
                    await updateEmail(auth.currentUser, formData.email);
                    //store.dispatch('reloadUser');
                    await signOut(auth);
                } catch (err) {
                    console.log('err',err);
                    menssageError.value = 'Invalid credentials';
                }
            } catch (e) { 
                e.inner.forEach(x => {
                    formError.value = x.message;
                });
            }
            loading.value = false;
        }
        return{formData, onChangeEmail, formError, loading, menssageError}
    }
}
</script>

<style lang="scss" scoped>
.ui.form.change-email{
    text-align: center;

    input.error{
        border-color: rgb(162, 49, 49);
        background-color: #faa;
    }

    .ui.button{
        margin: 20px 0 0 0;
    }

    p{
        color: rgb(226, 82, 82);
    }
}
</style>