<template>
  <div class="flex h-2">
    <Header />
    <UserBtn />
  </div>

  <div class="background-container flex justify-center items-center">
    <div class="justify-center items-center flex">
      <div class="flex flex-col justify-center content-center p-5" style="border-radius: 25px; width: 80vw; max-width: 700px; height: 430px;">
        <div class="flex justify-center mb-6">
          <button class="button text-2xl font-semibold rounded h-24 text-white bg-green-800 hover:bg-green-300 hover:text-gray-950 cursor-pointer ease-in-out duration-300 font-poppins" @click="navigateToFirstPage">
            NEW APPLICATIONS
          </button>
        </div>

        <div class="flex justify-center mb-6">
          <button class="button text-2xl font-semibold rounded h-24 text-white bg-green-800 hover:bg-green-300 hover:text-gray-950 cursor-pointer ease-in-out duration-300 font-poppins" @click="navigateToSecondPage">
            PERMIT
          </button>
        </div>

        <div class="flex justify-center mb-6">
          <button class="button text-2xl font-semibold rounded h-24 text-white bg-green-800 hover:bg-green-300 hover:text-gray-950 cursor-pointer ease-in-out duration-300 font-poppins" @click="navigateToMiningTenementMaps">
            MINING TENEMENT MAPS
          </button>
        </div>

        <div class="flex justify-center mb-6">
          <button
            :disabled="isCrossViewer"
            class="button text-2xl font-semibold rounded h-24 text-white bg-green-800 hover:bg-green-300 hover:text-gray-950 cursor-pointer ease-in-out duration-300 font-poppins disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-green-800 disabled:hover:text-white"
            @click="!isCrossViewer && navigateToViewerRequests()"
          >
            VIEWER ACCESS REQUESTS
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Header from '../../components/header.vue'
import UserBtn from '../../components/user-dbbtn.vue'

export default {
  components: {
    Header,
    UserBtn
  },
  computed: {
    isCrossViewer() {
      const own = (localStorage.getItem('section') || '').toLowerCase()
      const allowed = JSON.parse(localStorage.getItem('allowed_sections') || '[]')
      return allowed.includes('mtes') && own !== 'mtes'
    }
  },
  methods: {
    navigateToMiningTenementMaps() {
      window.location.href = '/mining-tenement-maps'
    },
    navigateToFirstPage() {
      window.location.href = '/new-application'
    },
    navigateToSecondPage() {
      window.location.href = '/permit'
    },
    navigateToViewerRequests() {
      window.location.href = '/mtes/viewer-access-requests'
    }
  }
}
</script>

<style>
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