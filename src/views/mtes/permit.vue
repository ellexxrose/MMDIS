<template>
  <div class="flex h-2">
      <Header />
      <UserBtn />
  </div>

  <div class="background-container flex justify-center items-center">
    <div class="flex justify-center items-center w-[92%] md:w-[75%] lg:w-[60%] xl:w-[50%]
              bg-white/30 backdrop-blur-sm border border-white/10
              rounded-2xl shadow-2xl p-10">
      <div class="new-app-content">
        <h1 class="text-5xl md:text-6xl font-extrabold tracking-wide text-green-900 drop-shadow-lg mb-10 -mt-44">
                    Permit
        </h1>
        <div style="display: flex; justify-content: center;">

          <div class="button-container1">
            <button @click="navigateToFTTAdashboard()" class="button1 text-white hover:text-gray-950 bg-green-800 hover:bg-green-100 p-5 m-2 h-auto text-base rounded cursor-pointer font-normal mb-5">
              Financial or Technical Assistance Agreement
            </button>
            <button @click="navigateToMPSAdashboard()" class="button1 text-white hover:text-gray-950 bg-green-800 hover:bg-green-100 p-5 m-2 h-auto text-base rounded cursor-pointer font-normal mb-5">
              Mineral Production Sharing Agreement
            </button>
            <button @click="navigateToEPdashboard()" class="button1 text-white hover:text-gray-950 bg-green-800 hover:bg-green-100 p-5 m-2 h-auto text-base rounded cursor-pointer font-normal mb-5">
              Exploration Permit
            </button>
            <button @click="navigateToMPPdashboard()" class="button1 text-white hover:text-gray-950 bg-green-800 hover:bg-green-100 p-5 m-2 h-auto text-base rounded cursor-pointer font-normal mb-5">
              Mineral Processing Permit
            </button>
            <button @click="navigateToISAGdashboard()" class="button1 text-white hover:text-gray-950 bg-green-800 hover:bg-green-100 p-5 m-2 h-auto text-base rounded cursor-pointer font-normal mb-5">
              Industrial Sand and Gravel Permit
            </button>
            <button @click="navigateToOTPdashboard()" class="button1 text-white hover:text-gray-950 bg-green-800 hover:bg-green-100 p-5 m-2 h-auto text-base rounded cursor-pointer font-normal mb-5">
              Ore Transport Permit
            </button>
          </div>

          <div class="button-container2">
            <button @click="navigateToMBdashboard()" class="button1 text-white hover:text-gray-950 bg-green-800 hover:bg-green-100 p-5 m-2 h-auto text-base rounded cursor-pointer font-normal mb-5">
              Declaration of Minahang Bayan
            </button>
            <button @click="navigateToSSMCdashboard()" class="button1 text-white hover:text-gray-950 bg-green-800 hover:bg-green-100 p-5 m-2 h-auto text-base rounded cursor-pointer font-normal mb-5">
              Small-Scale Mining Contract
            </button>
            <button @click="navigateToMPLdashboard()" class="button1 text-white hover:text-gray-950 bg-green-800 hover:bg-green-100 p-5 m-2 h-auto text-base rounded cursor-pointer font-normal mb-5">
              Mineral Processor’s License
            </button>
            <button @click="navigateToAMTRDdashboard()" class="button1 text-white hover:text-gray-950 bg-green-800 hover:bg-green-100 p-5 m-2 h-auto text-base rounded cursor-pointer font-normal mb-5">
              Accreditation as Mineral Trader, Retailer, and Dealer
            </button>
            <button @click="navigateToMOEPdashboard()" class="button1 text-white hover:text-gray-950 bg-green-800 hover:bg-green-100 p-5 m-2 h-auto text-base rounded cursor-pointer font-normal mb-5">
              Mineral Ore Export Permit
            </button>
          </div>

        </div>
      </div>
    </div>
  </div>
  
</template>



<script>
import Header from '../../components/header.vue'
import UserBtn from '../../components/user-dbbtn.vue'
import router from '../../router/index';
import axios from 'axios';
import { API_BASE_URL } from '../../config';

export default {
  components: {
    Header,
    UserBtn
  },

  methods: {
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
          section: 'mtes',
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

    navigateToFTTAdashboard() {
      this.checkAccessAndNavigate('/ftta?type=permit', 'ftta');
    },
    navigateToEPdashboard() {
      this.checkAccessAndNavigate('/ep?type=permit', 'ep');
    },
    navigateToMPSAdashboard() {
      this.checkAccessAndNavigate('/mpsa?type=permit', 'mpsa');
    },
    navigateToISAGdashboard() {
      this.checkAccessAndNavigate('/isag?type=permit', 'isag');
    },
    navigateToMBdashboard() {
      this.checkAccessAndNavigate('/mb?type=permit', 'mb');
    },
    navigateToMPLdashboard() {
      this.checkAccessAndNavigate('/mpl?type=permit', 'mpl');
    },
    navigateToMPPdashboard() {
      this.checkAccessAndNavigate('/mpp?type=permit', 'mpp');
    },
    navigateToOTPdashboard() {
      this.checkAccessAndNavigate('/otp?type=permit', 'otp');
    },
    navigateToSSMCdashboard() {
      this.checkAccessAndNavigate('/ssmc?type=permit', 'ssmc');
    },
    navigateToAMTRDdashboard() {
      this.checkAccessAndNavigate('/amtrd?type=permit', 'amtrd');
    },
    navigateToMOEPdashboard() {
      this.checkAccessAndNavigate('/moep?type=permit', 'moep');
    },
  }
};
</script>

<style scoped>
.background-container {
  background-image: url('/src/assets/bg-img.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  min-height: 100vh;
}

.panel {
  display: flex;
  justify-content: center;
  align-items: center;
}

.new-app-content {
  text-align: center;
  margin-top: 200px;
}

.new-app-content h1 {
  font-size: 2rem;
  margin-bottom: 1.5rem;
}

.button-container1 {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 50px;
}

.button-container2 {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.button1 {
  width: 100%;
  max-width: 415px;
  border: none;
  transition: all 0.3s ease;
}
</style>
