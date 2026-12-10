<template>
  <Header />
  <UserBtn />

    <div class="flex justify-end mt-15 mr-10" v-if="canManageViewerRequests">
    <button
        @click="goToViewerRequests"
        class="bg-green-800 hover:bg-green-700 text-white font-bold px-4 py-2 rounded-lg shadow"
    >
        Viewer Access Requests
    </button>
    </div>

  <div class="flex w-full justify-center items-start">
    <div class="flex flex-col items-center p-8 bg-green-800 mt-18 m-4 rounded-3xl">
      <div class="flex mb-4">
        <img src="../../assets/icons/ar.png" alt="MGBLogo" class="flex justify-center w-24">
        <h1 class="font-bold text-white">Accomplishment Reports</h1>
      </div>
      
      <div class="flex flex-col">
        <button @click="redirectToOSTC" class="hover:bg-amber-200 bg-amber-400 text-lg mb-4 rounded-xl p-3 cursor-pointer">OSTC</button>
        <button @click="redirectToInventory" class="hover:bg-amber-200 bg-amber-400 text-lg mb-4 rounded-xl p-3 cursor-pointer">Inventory</button>
        <button @click="redirectToWPM" class="hover:bg-amber-200 bg-amber-400 text-lg mb-4 rounded-xl p-3 cursor-pointer">Work Program Monitoring</button>
        <button @click="redirectToMBM" class="hover:bg-amber-200 bg-amber-400 text-lg mb-4 rounded-xl p-3 cursor-pointer">Minahang Bayan Monitoring</button>
        <button @click="redirectToInvestigation" class="hover:bg-amber-200 bg-amber-400 text-lg mb-4 rounded-xl p-3 cursor-pointer">Investigation</button>
        <button @click="redirectToAI" class="hover:bg-amber-200 bg-amber-400 text-lg mb-4 rounded-xl p-3 cursor-pointer">Anti-Illegal</button>
        <button @click="redirectToDMPF" class="hover:bg-amber-200 bg-amber-400 text-lg mb-4 rounded-xl p-3 cursor-pointer">DMPF</button>
        <button @click="redirectToPCMRB" class="hover:bg-amber-200 bg-amber-400 text-lg mb-4 rounded-xl p-3 cursor-pointer">PCMRB Meetings</button>
      </div>
    </div>

    <div class="flex flex-col items-center p-8 bg-green-800 mt-18 m-4 rounded-3xl">
      <div class="flex mb-4">
        <img src="../../assets/icons/db.png" alt="MGBLogo" class="flex justify-center w-24">
        <h1 class="font-bold text-white">Databases</h1>
      </div>
      <div class="flex flex-col">
        <button @click="redirectToMPSA" class="hover:bg-amber-200 bg-amber-400 w-64 text-lg mb-4 rounded-xl p-3 cursor-pointer">MPSA</button>
        <button @click="redirectToISAG" class="hover:bg-amber-200 bg-amber-400 w-64 text-lg mb-4 rounded-xl p-3 cursor-pointer">ISAG</button>
        <button @click="redirectToEP" class="hover:bg-amber-200 bg-amber-400 w-64 text-lg mb-4 rounded-xl p-3 cursor-pointer">EP</button>
        <button @click="redirectToMPP" class="hover:bg-amber-200 bg-amber-400 w-64 text-lg mb-4 rounded-xl p-3 cursor-pointer">MPP</button>
      </div>
    </div>
  </div>
</template>

<script>
import Header from '../../components/header.vue'
import UserBtn from '../../components/user-dbbtn.vue'
import axios from 'axios'
import { API_BASE_URL } from '../../config'

export default {
  components: {
    Header,
    UserBtn,
  },
    computed: {
      canManageViewerRequests() {
        const section = (localStorage.getItem('section') || '').trim().toLowerCase()
        const allowed = JSON.parse(localStorage.getItem('allowed_sections') || '[]')
        const isCrossViewer = allowed.includes('mtss') && section !== 'mtss'
        return (section === 'mtss' || section === 'mmd') && !isCrossViewer
      }
    },

  methods: {
    goToViewerRequests() {
    this.$router.push('/mtss/viewer-access-requests')
    },

    async checkAccessAndNavigate(route, fallbackApplicationType) {
      const userRole = (localStorage.getItem('section') || '').trim().toLowerCase()

      if (userRole !== 'asviewer') {
        this.$router.push(route)
        return
      }

      const viewerId = localStorage.getItem('userId')
      const approvedType = localStorage.getItem('approved_application_type')
      const approvedName = localStorage.getItem('approved_applicant_name')

      if (!viewerId) {
        alert('User ID not found. Please log in again.')
        this.$router.push('/login')
        return
      }

      if (!approvedType || !approvedName) {
        alert('No approved access found. Please open your approved access first.')
        this.$router.push('/asViewer')
        return
      }

      const normalizedApprovedType = (approvedType || '').trim().toLowerCase()
      const normalizedClickedType = (fallbackApplicationType || '').trim().toLowerCase()

      if (normalizedApprovedType !== normalizedClickedType) {
        alert(`You only have access to ${approvedType}.`)
        return
      }

      try {
        const res = await axios.post(`${API_BASE_URL}/api/viewer-has-access`, {
          viewer_account_id: viewerId,
          section: 'mtss',
          application_type: approvedType,
          applicant_name: approvedName
        })

        if (!res.data.has_access) {
          alert(`You do not have access to ${approvedType}. Request access first.`)
          this.$router.push('/asViewer')
          return
        }

        this.$router.push(route)
      } catch (error) {
        console.error('Access check failed:', error.response?.data || error)
        alert(error.response?.data?.message || 'Unable to verify access.')
      }
    },

    redirectToOSTC() {
      this.checkAccessAndNavigate('/mtss/ostc', 'ostc')
    },
    redirectToInventory() {
      this.checkAccessAndNavigate('/mtss/inventory', 'inventory')
    },
    redirectToWPM() {
      this.checkAccessAndNavigate('/mtss/wpm', 'wpm')
    },
    redirectToMBM() {
      this.checkAccessAndNavigate('/mtss/mbm', 'mbm')
    },
    redirectToInvestigation() {
      this.checkAccessAndNavigate('/mtss/investigation', 'investigation')
    },
    redirectToAI() {
      this.checkAccessAndNavigate('/mtss/anti-illegal', 'anti_illegal')
    },
    redirectToDMPF() {
      this.checkAccessAndNavigate('/mtss/dmpf', 'dmpf')
    },
    redirectToPCMRB() {
      this.checkAccessAndNavigate('/mtss/pcmrb', 'pcmrb')
    },
    redirectToMPSA() {
      this.checkAccessAndNavigate('/mtss/mpsa', 'mpsa_db')
    },
    redirectToISAG() {
      this.checkAccessAndNavigate('/mtss/isag', 'isag_db')
    },
    redirectToEP() {
      this.checkAccessAndNavigate('/mtss/ep', 'ep_db')
    },
    redirectToMPP() {
      this.checkAccessAndNavigate('/mtss/mpp', 'mpp_db')
    }
  }
}
</script>

<style scoped>
.button-styled {
  background: linear-gradient(to top, #e6b980, #eacda3, #e6b980);
  transition: background-color 0.3s ease;
}

.button-styled:hover {
  background: white;
}
</style>