<template>
  <form class="ui form change-email" @submit.prevent="onChangeEmail">
    <div class="three fields">
        <div class="field">
            <input type="password" placeholder="Old Pass" v-model="formData.oldPass" :class="{error: formError}">
        </div>
        <div class="field">
            <input type="password" placeholder="New Pass" v-model="formData.newPass" :class="{error: formError}">
        </div>
        <div class="field">
            <input type="password" placeholder="Repeat New Pass" v-model="formData.repeatNewPass" :class="{error: formError}">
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
import {auth, updatePassword, signOut} from '../../Utils/fireBase.js';

export default {
    name:"ChangeEmail",
    setup(){
        let formData = {};
        let formError = ref(false);
        let loading = ref(false);
        const store = useStore();
        let menssageError = ref('');

        const validateForm = Yup.object().shape({
            oldPass: Yup.string().required(true),
            newPass: Yup.string().required(true),
            repeatNewPass: Yup.string().required(true).oneOf([Yup.ref('newPass')], true)
        });

        const onChangeEmail = async () =>{
            formError.value = false;
            loading.value = true;
            menssageError.value = '';
            try {
                await validateForm.validate(formData, {abortEarly: false}); 
                try {
                    await reauthenticate(formData.oldPass);
                    await updatePassword(auth.currentUser, formData.newPass);
                    await signOut(auth);
                } catch (err) {
                    console.log('err',err);
                    menssageError.value = 'Invalid credentials';
                }
            } catch (e) { 
                console.log('e',e);
                e.inner.forEach(x => {
                    formError.value = x.message;
                });
                menssageError.value = 'New Passwords not coincidence.';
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