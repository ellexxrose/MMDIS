<template>

  <div class="">
    <!-- Header and User Button Section -->
    <div class="flex">
        <Header />
        <UserBtn />
    </div>
  
    <!-- Title Section -->
    <div class="flex flex-col mt-18 justify-center font-bold text-center">
        <h1 class="text-4xl">Accreditation as Mineral Trader, Retailer, and Dealer</h1>
        <h2 class="text-2xl pt-2">TABLE VIEW</h2>
    </div>

    <div v-if="viewDetail">
      <viewdetail :detail_id="detail_id" />
    </div>

    <!-- Table list -->
    <div class="w-screen"> 
      <Tableview />
    </div>
  </div>
</template>

<script setup>
import viewdetail from '../modal_details/AMTRD-details.vue'
import Header from '../../../components/header.vue'
import Tableview from '../../asViewer/tables/AMTRD-table.vue'
import UserBtn from '../../../components/user-dbbtn.vue'


</script>
<script>
import { ref } from 'vue';

const detail_id = ref('')
const viewDetail = ref(false)
const viewToggle = () => {
  viewDetail.value = true
};

export { viewDetail, viewToggle, detail_id }

</script>

<style scoped>
.textz {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: auto;
  margin-top: 6%;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  font-size: 20px;
}

.text1 {
  align-items: center;
  margin-bottom: 30px;
  font-weight: 700;
}

.text2 {
  font-weight: 00;
}

</style>
