<template>
  <div class="upload-payroll">
    <button class="ui button primary" @click="openForm">Nueva Nomina</button>

    <form class="ui form upload-payroll__form" :class="{open: showForm}" @click="handleSubmit"  @submit.prevent>
        <div class="field">
            <label for="file" class="ui icon button">
                <i class="file icon"></i>
                Seleccionar Nomina
                <span v-if="file">({{file.name}})</span>
            </label>
            <input type="file" id="file" style="display:none;" @change="uploadFiles">
        </div>
        <div class="field">
            <div class="ui calendar">
                <div class="ui input left icon">
                    <input type="date" @change="setDate">
                </div>
            </div>
        </div>
        <button class="ui button positive" :class="{loading}">Subir Nomina</button>
        <p v-if="error">{{error}}</p>
    </form>
</div>
</template>

<script>
import {ref} from 'vue';
import {v4 as uuidV4} from 'uuid';
import {uploadFile, getUrlDownload,insertData} from  '../../Utils/fireBase';
export default {
    name:"UploadPayrolls",
    props:{
        getPayrolls: Function
    },
    setup(props){
        let showForm = ref(false);
        let file = ref(null);
        let date= ref(null);
        let loading = ref(false);
        let error = ref(null);

        const openForm = () => {     
            showForm.value = !showForm.value;      
        }

        const uploadFiles = (e) =>{
            error.value = null;
            const fileTemp = e.target.files[0];            
            if(fileTemp.type === 'application/pdf')
                file.value = fileTemp;
            else
                error.value = 'Solo se admiten PDF';
        }

        const handleSubmit = async () =>{
            if (file.value && date.value){                
                loading.value = true;
                try {
                    const nameFile = uuidV4();
                    await uploadFile(file.value, nameFile);
                    const url = await getUrlDownload(nameFile);
                    await insertData({
                        url,
                        date: new Date(date.value),
                        dateString: date.value
                    });
                    props.getPayrolls();
                } catch (error) {
                    console.log('handleSubmit ', error);
                }
                loading.value = false;
                showForm.value = false;
                file.value =null;
                date.value = null;
                error.value = null;
                document.getElementById('file').value = '';
            }else{
                error.value = 'Completar el formulario';
            }
                
        }

        const setDate = (e) =>{
            date.value = e.target.value;
        }

        return {
                showForm,
                file,
                date,
                loading,
                error,
                openForm,
                uploadFiles,
                handleSubmit,
                setDate
                }
    }
}
</script>

<style lang="scss" scoped>
    .upload-payroll{
        >.ui.button.primary{
            margin-bottom: 20px;
        }

        &__form{
            display: flex;
            align-items: center;
            flex-direction: column;
            height: 0;
            overflow: hidden;
            transition: height 0.3s ease;

            &.open{
                 height: 200px;
            }
        }

        p{
            color: #d24747;
        }

    }
</style>