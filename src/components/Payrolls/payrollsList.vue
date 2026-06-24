<template>
  <div class="payrolls-list">
    <p class="payrolls-list__not-found" v-if="!payrolls">
        No tiene ninguna Nomina.
    </p>

    <div class="payrolls-list__payroll" v-for="p in payrolls" :key="p.id">
        <p>
           {{p.dateString}}           
        </p>
        <div class="action">
            <a :href="p.url" target="_blank" class="ui button positive">Descargar</a>
            <button class="ui button red" @click="deletePayroll(p.id)" :class="{loading}">
                Eliminar
            </button>
        </div>
    </div>
  </div>
</template>

<script>
import {eliminarNomina} from '../../Utils/fireBase';
import {ref} from 'vue';
export default {
    name:"payrollsList",
    props:{
        payrolls: Array,
        getPayrolls: Function
    },
    setup(props){
        let loading =ref(false);

        const deletePayroll = async(id) =>{
            loading.value = true;
            console.log('Eliminando '+id);
            await eliminarNomina(id);
            props.getPayrolls();
             loading.value = false;
        }

        return{
            deletePayroll,
            loading
        }
    }
}
</script>

<style lang="scss" scoped>
    .payrolls-list{
        &__not-found{
            text-align: center;
            font-size: 20px ;
        }
        &__payroll{
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin: 15px 0;
        }
        p{
            margin: 0;
            text-transform: uppercase;
            font-weight: bold;
        }
    }
</style>