<template>
  <div class="flex h-2">
    <Header />
    <UserBtn />
  </div>

  <div class="background-container flex justify-center items-center">
    <div class="justify-center items-center flex">
      <div
        class="flex flex-col justify-center content-center p-5"
        style="border-radius: 25px; width: 80vw; max-width: 700px; height: 300px;"
      >
        <div
          v-if="showNewApplicationsButton"
          class="flex justify-center mb-6"
        >
          <button
            class="button text-2xl font-semibold rounded h-24 text-white bg-green-800 hover:bg-green-300 hover:text-gray-950 cursor-pointer ease-in-out duration-300 font-poppins"
            @click="navigateToFirstPage"
          >
            NEW APPLICATIONS
          </button>
        </div>

        <div
          v-if="showPermitButton"
          class="flex justify-center mb-6"
        >
          <button
            class="button text-2xl font-semibold rounded h-24 text-white bg-green-800 hover:bg-green-300 hover:text-gray-950 cursor-pointer ease-in-out duration-300 font-poppins"
            @click="navigateToSecondPage"
          >
            PERMIT
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import Header from '../../components/header.vue'
import UserBtn from '../../components/user-dbbtn.vue'
</script>

<script>
import axios from 'axios'
import { API_BASE_URL } from '../../config'

export default {
  data() {
    return {
      isNavigating: false
    }
  },

  computed: {
    userRole() {
      return (localStorage.getItem('section') || '').trim().toLowerCase()
    },

    approvedRequestedData() {
      return (localStorage.getItem('approved_requested_data') || '').trim().toLowerCase()
    },

    showNewApplicationsButton() {
      if (this.userRole !== 'asviewer') return true
      return this.approvedRequestedData === 'new'
    },

    showPermitButton() {
      if (this.userRole !== 'asviewer') return true
      return this.approvedRequestedData === 'permit'
    }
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
      const approvedRequestedData = (localStorage.getItem('approved_requested_data') || '').trim().toLowerCase()

      if (!viewerId) {
        alert('User ID not found. Please log in again.')
        this.$router.push('/login')
        return
      }

      if (!approvedType || !approvedName || !approvedRequestedData) {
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

      if (route === '/new-application' && approvedRequestedData !== 'new') {
        alert('You only have access to Permit.')
        return
      }

      if (route === '/permit' && approvedRequestedData !== 'permit') {
        alert('You only have access to New Applications.')
        return
      }

      try {
        this.isNavigating = true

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
      } finally {
        this.isNavigating = false
      }
    },

    navigateToFirstPage() {
      this.checkAccessAndNavigate('/new-application', localStorage.getItem('approved_application_type'))
    },

    navigateToSecondPage() {
      this.checkAccessAndNavigate('/permit', localStorage.getItem('approved_application_type'))
    }
  }
}
</script>

<style>
.title {
  font-size: 2.5rem;
  margin-bottom: 2rem;
}

.button {
  padding: 0.5rem 1rem;
  width: 1000px;
  border: none;
  flex: 1 2 8rem;
}

.button:hover {
  transition: 0.3s;
}

.background-container {
  background-image: url('/src/assets/bg-img.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  min-height: 100vh;
}
</style>