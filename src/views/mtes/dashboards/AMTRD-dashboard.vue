<template>
  <div class="">
    <div class="flex">
      <Header />
      <UserBtn />
    </div>
  
    <div class="flex flex-col mt-18 justify-center font-bold text-center">
      <h1 class="text-4xl">Accreditation as Mineral Trader, Retailer, and Dealer</h1>
      <h2 class="text-2xl pt-2">SUMMARY</h2>
    </div>

    <appdet
      :show="addDetail"
      @close="addDetail = false"
      @saved="handleSaved"
    />

    <div v-if="viewDetail">
      <viewdetail :detail_id="String(detail_id)" />
    </div>

    <div v-if="isLoading" class="flex justify-center items-center mt-8">
      <div class="text-green-800 font-semibold text-lg">Loading data...</div>
    </div>

    <div
      v-if="userRole !== 'asviewer' && !isLoading"
      class="flex flex-row justify-center top-0 left-0 right-0 w-auto mt-8"
    >
      <Pie class="w-1/5 ml-12" :application="application" :mode="type" />
      <BarChart class="ml-8" :application="application" :mode="type" />
    </div>

    <div class="w-screen">
      <Tableview ref="tableRef" :type="type" @loading="handleLoading" />
    </div>
  </div>
</template>

<script setup>
import appdet from "../../../components/MTES/modals/add/amtrd-newapplication.vue"
import viewdetail from '../../../components/MTES/modals/view/AMTRD-details.vue'
import Header from '../../../components/header.vue'
import Pie from '../../../components/MTES/charts/Pie.vue'
import BarChart from '../../../components/MTES/charts/bar.vue'
import Tableview from '../../mtes/tables/AMTRD-table.vue'
import UserBtn from '../../../components/user-dbbtn.vue'
import axios from 'axios'
import { API_BASE_URL } from '../../../config'
import { useRoute } from 'vue-router'
import { ref, onMounted, nextTick } from 'vue'

const route = useRoute()
const type = ref(route.query.type || 'new')
const tableRef = ref(null)
const user = ref()
const userRole = ref('')
const isLoading = ref(true)

onMounted(async () => {
  const data = await axios.get(`${API_BASE_URL}/get_accounts/`)
  user.value = data
  userRole.value = (localStorage.getItem('userRole') || '').toLowerCase().trim()
})

const handleLoading = (status) => {
  isLoading.value = status
}

const handleSaved = async () => {
  addDetail.value = false
  await nextTick()

  if (tableRef.value?.fetchDetails) {
    isLoading.value = true
    await tableRef.value.fetchDetails()
  }
}
</script>

<script>
import { ref } from 'vue'

const detail_id = ref('')
const addDetail = ref(false)
const detailToggle = () => {
  addDetail.value = true
}
const application = 'amtrd'

const viewDetail = ref(false)
const viewToggle = () => {
  viewDetail.value = true
}

export { addDetail, detailToggle, viewDetail, viewToggle, detail_id, application }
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