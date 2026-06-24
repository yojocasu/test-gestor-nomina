<template>
    <Layout>
        <div class="payrolls">
            <h1>Mis Nominas</h1>
            <UploadPayrolls :getPayrolls="getPayrolls" />
            <PayrollsList :payrolls="payrolls" :getPayrolls="getPayrolls" />
        </div>
    </Layout>
</template>

<script>
import Layout from '../layout/Layout.vue';
import {getNominas} from '../Utils/fireBase.js'
import {ref, onMounted} from 'vue';
import UploadPayrolls from '../components/Payrolls/UploadPayrolls.vue';
import PayrollsList from '../components/Payrolls/payrollsList.vue';
export default {
    name:"Payrolls",
    components:{        
        Layout,
        UploadPayrolls,
        PayrollsList
    },
    setup(){
        let payrolls = ref(null);
        onMounted(() =>{
            getPayrolls();
        });

        const getPayrolls = async ()=>{           
            payrolls.value = await getNominas();
        }
        return{
            payrolls,
            getPayrolls
        }

    }

}
</script>

<style lang="scss" scoped>
    .payrolls{
        margin: 50px 0;
        text-align: center;
    }
</style>