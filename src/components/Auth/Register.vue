<template>
  <div class="register">
   <h1>Crear Cuenta</h1>
   <form class="ui form" @submit.prevent="onRegister">
    <div class="field">
      <input type="text" :class="{error: formError.email }" placeholder="Email" v-model="formData.email">
    </div>
    <div class="field">
      <input type="password" :class="{error: formError.pass }" placeholder="Pass" v-model="formData.pass">
    </div>
    <div class="field">
      <input type="password" :class="{error: formError.repeatPass }" placeholder="Repeat Pass" v-model="formData.repeatPass">
    </div>
    <button class="ui button positive fluid" :class="{loading}">
      Register
    </button>
   </form>
    <p  @click="changerForm">Iniciar Sesion</p>
  </div>
 
</template>

<script>
import * as Yup from 'yup';
import {ref} from 'vue';
import {createUserAndPass} from '../../Utils/fireBase.js';

export default {
    name:"Register",
    props: {
        changerForm: Function
    },
    setup() {
      let formData ={};
      let formError = ref({});
      let loading = ref(false);

      const schemeForm = Yup.object().shape({
        email: Yup.string().email(true).required(true),
        pass: Yup.string().required(true),
        repeatPass: Yup.string().required(true).oneOf([Yup.ref('pass')], true)
      });


      const onRegister = async (e) =>{        
        formError.value = {};
        try{
            await schemeForm.validate(formData, {abortEarly: false});           
            try {
                loading.value = true;
                const {email, pass} = formData;
                await createUserAndPass(email, pass);
              } catch (e) {
                console.log(e);
              }

        }catch(e){
          e.inner.forEach(error => {
            formError.value[error.path] = error.message;
          });
        }
        loading.value = false;
      }

      return{formData, onRegister, formError, loading}
    }
}
</script>

<style lang='scss' scoped>
  .register{
    background-color: white;
    padding: 30px;
    box-shadow: 0px 0px 38px -5px rgba(0,0,0,0.45);
    width: 400px;
    border-radius: 10px;

    h1{
      text-align: center;
      margin-bottom: 30px;
    }

    form{
      input.error{
        border-color: red;
        background-color: #ffeded;
      };
    }

    p{
      text-align: center;
      margin-top: 30px;
      &:hover{
        cursor: pointer;
        opacity: 0.6;
      }
    }
  }
</style>