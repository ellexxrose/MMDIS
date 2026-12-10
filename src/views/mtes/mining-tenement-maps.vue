<template>
  <div>
    <div class="flex">
      <Header />
      <UserBtn />
    </div>

    <div class="flex flex-col mt-18 justify-center font-bold text-center">
      <h1 class="text-4xl">Mining Tenement Maps</h1>
    </div>

    <div class="flex mt-8 justify-between">
      <div class="flex w-2/5">
        <div class="rounded-l-lg content-center bg-blue-100 items-center pe-3 ml-5 ps-3 pointer-events-none">
          <svg class="w-8 h-8 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
          </svg>
        </div>

        <div class="w-full">
          <input
            v-model="searchQuery"
            type="search"
            class="block w-full p-4 text-sm text-gray-900 border border-gray-300 rounded-r-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Search month or year..."
          />
        </div>
      </div>

      <div class="flex items-center gap-3 mr-4">
        <label class="text-sm font-medium text-gray-700">Year:</label>
        <select
          v-model="selectedYear"
          class="p-3 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">All</option>
          <option v-for="year in availableYears" :key="year" :value="year">
            {{ year }}
          </option>
        </select>

        <button
          v-if="!isMMD && !isViewer && !isCrossSectionViewer"
          @click="showModal = true"
          class="bg-amber-400 hover:bg-amber-100 h-12 px-4 text-black rounded-lg"
        >
          Add New Data
        </button>
      </div>
    </div>

    <div class="mt-8">
      <table class="w-full text-sm text-left text-gray-500">
        <thead class="text-xs text-gray-700 uppercase bg-gray-50">
          <tr>
            <th class="px-6 py-3">No.</th>
            <th class="px-6 py-3">Month</th>
            <th class="px-6 py-3">Year</th>
            <th class="px-6 py-3 text-center">Map File</th>
            <th v-if="!isMMD && !isViewer &&!isCrossSectionViewer" class="px-6 py-3 text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(entry, index) in filteredEntries"
            :key="entry.id || index"
            class="bg-white border-b"
          >
            <td class="px-6 py-4">{{ index + 1 }}</td>
            <td class="px-6 py-4">{{ entry.month }}</td>
            <td class="px-6 py-4">{{ entry.year }}</td>
            <td class="px-6 py-4 text-center">
              <button
                @click="openFile(entry.map_file)"
                class="bg-red-500 text-white px-2 py-1 rounded"
              >
                View
              </button>
            </td>
            <td v-if="!isMMD && !isViewer && !isCrossSectionViewer" class="px-6 py-4 flex justify-center">
              <button @click="openUpdateModal(entry.id)" class="px-2 py-1 rounded">
                <img src="../../assets/icons/edit.png" style="width: 25px;">
              </button>
              <button @click="deleteEntry(entry.id)" class="px-2 py-1 rounded">
                <img src="../../assets/icons/remove.png" style="width: 20px;">
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <div v-if="filteredEntries.length === 0" class="text-center mt-4 text-gray-600">
        No results found.
      </div>
    </div>

    <div v-if="showModal" class="fixed inset-0 overflow-y-auto z-50">
      <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div class="fixed inset-0 transition-opacity">
          <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
        </div>

        <span class="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>

        <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div class="space-y-3">
              <div class="flex items-center">
                <label class="w-40">Month:<span class="text-red-500">*</span></label>
                <select v-model="newEntry.month" class="w-72 bg-orange-100 rounded-md border-gray-300 shadow-sm">
                  <option value="">Select Month</option>
                  <option>JANUARY</option>
                  <option>FEBRUARY</option>
                  <option>MARCH</option>
                  <option>APRIL</option>
                  <option>MAY</option>
                  <option>JUNE</option>
                  <option>JULY</option>
                  <option>AUGUST</option>
                  <option>SEPTEMBER</option>
                  <option>OCTOBER</option>
                  <option>NOVEMBER</option>
                  <option>DECEMBER</option>
                </select>
              </div>

              <div class="flex items-center">
                <label class="w-40">Year:<span class="text-red-500">*</span></label>
                <input v-model="newEntry.year" type="number" class="w-72 bg-orange-100 rounded-md border-gray-300 shadow-sm" />
              </div>

              <div class="flex items-center">
                <label class="w-40">Map File:<span class="text-red-500">*</span></label>
                <input
                  ref="mapFile"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  class="w-72 bg-orange-100 rounded-md border-gray-300 shadow-sm"
                />
              </div>
            </div>
          </div>

          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              @click="showModal = false"
              type="button"
              class="w-full inline-flex justify-center rounded-md px-4 py-2 bg-red-600 text-white hover:bg-red-700 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Close
            </button>
            <button
              @click="addNewEntry"
              type="button"
              class="w-full inline-flex justify-center rounded-md px-4 py-2 bg-green-600 text-white hover:bg-green-700 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="isUpdateModalOpen" class="fixed inset-0 overflow-y-auto z-50">
      <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div class="fixed inset-0 transition-opacity">
          <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
        </div>

        <span class="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>

        <form
          @submit.prevent="handleUpdate"
          class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full"
        >
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div class="space-y-3">
              <div class="flex items-center">
                <label class="w-40">Month:<span class="text-red-500">*</span></label>
                <select v-model="updateEntry.month" class="w-72 bg-orange-100 rounded-md border-gray-300 shadow-sm">
                  <option>JANUARY</option>
                  <option>FEBRUARY</option>
                  <option>MARCH</option>
                  <option>APRIL</option>
                  <option>MAY</option>
                  <option>JUNE</option>
                  <option>JULY</option>
                  <option>AUGUST</option>
                  <option>SEPTEMBER</option>
                  <option>OCTOBER</option>
                  <option>NOVEMBER</option>
                  <option>DECEMBER</option>
                </select>
              </div>

              <div class="flex items-center">
                <label class="w-40">Year:<span class="text-red-500">*</span></label>
                <input v-model="updateEntry.year" type="number" class="w-72 bg-orange-100 rounded-md border-gray-300 shadow-sm" />
              </div>

              <div class="flex items-center">
                <label class="w-40">Map File:</label>
                <input
                  ref="updateMapFile"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  class="w-72 bg-orange-100 rounded-md border-gray-300 shadow-sm"
                />
              </div>

              <div v-if="updateEntry.map_file" class="flex items-center">
                <label class="w-40"></label>
                <div class="flex items-center">
                  <input type="checkbox" v-model="deleteMapFile" class="mr-2" />
                  <label>Delete existing file</label>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              @click="closeModal"
              type="button"
              class="w-full inline-flex justify-center rounded-md px-4 py-2 bg-red-600 text-white hover:bg-red-700 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Close
            </button>
            <button
              type="submit"
              class="w-full inline-flex justify-center rounded-md px-4 py-2 bg-green-600 text-white hover:bg-green-700 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Update
            </button>
          </div>
        </form>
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
    UserBtn
  },

  data() {
    return {
      maps: [],
      searchQuery: '',
      selectedYear: '',
      showModal: false,
      isUpdateModalOpen: false,
      deleteMapFile: false,
      userRole: localStorage.getItem('userRole') || '',
      newEntry: this.getEmptyEntry(),
      updateEntry: this.getEmptyEntry(),
    }
  },

  computed: {
    isViewer() {
      return (localStorage.getItem('section') || localStorage.getItem('userRole') || '')
        .trim()
        .toLowerCase() === 'asviewer'
    },

    isCrossSectionViewer() {
      const ownSection = (localStorage.getItem('section') || localStorage.getItem('userRole') || '')
        .trim()
        .toLowerCase()

      const allowedSections = JSON.parse(localStorage.getItem('allowed_sections') || '[]')

      const pageSection = 'mtes' // this FTAA table belongs to MTES

      return allowedSections.includes(pageSection) && ownSection !== pageSection
    },

    isMMD() {
      return (this.userRole || '').trim().toLowerCase() === 'mmd'
    },
    availableYears() {
      const years = this.maps
        .map(item => item.year)
        .filter(year => year)

      return [...new Set(years)].sort((a, b) => b - a)
    },
    filteredEntries() {
      const query = this.searchQuery.toLowerCase().trim()

      return this.maps.filter(entry => {
        const matchesSearch =
          !query ||
          [
            entry.month,
            entry.year
          ].some(val => String(val || '').toLowerCase().includes(query))

        const matchesYear =
          !this.selectedYear || String(entry.year) === String(this.selectedYear)

        return matchesSearch && matchesYear
      })
    }
  },

  methods: {
    getEmptyEntry() {
      return {
        id: null,
        month: '',
        year: '',
        map_file: ''
      }
    },

    async fetchMaps() {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/mining-tenement-maps`)
        this.maps = response.data || []
      } catch (error) {
        console.error('Error fetching mining tenement maps:', error)
      }
    },

    openFile(filePath) {
      if (!filePath) {
        alert('No file uploaded.')
        return
      }

      const cleanedPath = String(filePath).replace('public/', '')
      const url = `${API_BASE_URL}/storage/${cleanedPath}`
      window.open(url, '_blank')
    },

    addNewEntry() {
      if (!this.newEntry.month || !this.newEntry.year) {
        alert('Month and year are required.')
        return
      }

      const fileInput = this.$refs.mapFile?.files?.[0] || null
      if (!fileInput) {
        alert('Map file is required.')
        return
      }

      if (fileInput.size > 10 * 1024 * 1024) {
        alert('File size exceeds 10MB.')
        return
      }

      const formData = new FormData()
      formData.append('month', this.newEntry.month)
      formData.append('year', this.newEntry.year)
      formData.append('map_file', fileInput)
      formData.append('created_by', localStorage.getItem('userId'))
      formData.append('updated_by', localStorage.getItem('userId'))

      axios.post(`${API_BASE_URL}/api/mining-tenement-maps`, formData)
        .then(response => {
          this.maps.push(response.data)
          this.newEntry = this.getEmptyEntry()
          this.showModal = false
          alert('Entry added successfully!')
        })
        .catch(error => {
          console.error('Error adding map:', error.response ? error.response.data : error.message)
          alert('Failed to add entry.')
        })
    },

    openUpdateModal(id) {
      const entry = this.maps.find(item => item.id === id)
      if (!entry) return

      this.updateEntry = { ...entry }
      this.deleteMapFile = false
      this.isUpdateModalOpen = true
    },

    closeModal() {
      this.isUpdateModalOpen = false
      this.updateEntry = this.getEmptyEntry()
      this.deleteMapFile = false
    },

    handleUpdate() {
      if (!this.updateEntry.month || !this.updateEntry.year) {
        alert('Month and year are required.')
        return
      }

      const fileInput = this.$refs.updateMapFile?.files?.[0] || null
      if (fileInput && fileInput.size > 10 * 1024 * 1024) {
        alert('File size exceeds 10MB.')
        return
      }

      const formData = new FormData()
      formData.append('month', this.updateEntry.month)
      formData.append('year', this.updateEntry.year)
      formData.append('updated_by', localStorage.getItem('userId'))

      if (fileInput) {
        formData.append('map_file', fileInput)
      }

      if (this.deleteMapFile) {
        formData.append('delete_map_file', '1')
      }

      axios.post(`${API_BASE_URL}/api/mining-tenement-maps/${this.updateEntry.id}`, formData)
        .then(response => {
          const index = this.maps.findIndex(item => item.id === this.updateEntry.id)
          if (index !== -1) {
            this.maps[index] = response.data
          }

          this.closeModal()
          alert('Entry updated successfully!')
        })
        .catch(error => {
          console.error('Error updating entry:', error.response ? error.response.data : error.message)
          alert('Failed to update entry.')
        })
    },

    deleteEntry(id) {
      if (!confirm('Are you sure you want to delete this entry?')) return

      axios.delete(`${API_BASE_URL}/api/mining-tenement-maps/${id}`)
        .then(() => {
          this.maps = this.maps.filter(item => item.id !== id)
          alert('Entry deleted successfully!')
        })
        .catch(error => {
          console.error('Error deleting entry:', error)
          alert('Failed to delete entry.')
        })
    }
  },

  mounted() {
    this.fetchMaps()
  }
}
</script>