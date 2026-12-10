<template>
  <div class="flex h-2">
    <Header />
    <UserBtn />
  </div>

  <div class="background-container flex justify-center items-center">
    <div class="bg-white/95 rounded-2xl shadow-xl p-8 w-[90vw] max-w-4xl">
      <h1 class="text-3xl font-bold text-green-800 text-center mb-4">
        Viewer Access Request
      </h1>

      <p class="text-center text-gray-700 mb-8">
        As a viewer, you must request access first before viewing data from any section.
        Approved access will expire automatically based on the allowed duration.
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label class="block text-sm font-semibold mb-2">Section</label>
          <select v-model="form.section" class="w-full border rounded-lg px-3 py-2">
            <option value="">Select Section</option>
            <option value="mtes">Mining Tenement Evaluation Section</option>
            <option value="mtss">Monitoring and Technical Services Section</option>
            <option value="mlss">Mineral Lands Survey Section</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-semibold mb-2">Type of Application</label>
          <select
            v-model="form.application_type"
            class="w-full border rounded-lg px-3 py-2"
            :disabled="filteredApplicationOptions.length === 0"
          >
            <option value="">
              {{ filteredApplicationOptions.length ? 'Select Application Type' : 'Select Section First' }}
            </option>

            <option
              v-for="option in filteredApplicationOptions"
              :key="option.value"
              :value="option.value"
            >
              {{ option.label }}
            </option>
          </select>
        </div>

        <div v-if="form.section === 'mtes'">
          <label class="block text-sm font-semibold mb-2">Requested Data</label>
          <select
            v-model="form.requested_data"
            class="w-full border rounded-lg px-3 py-2"
          >
            <option value="">Select Requested Data</option>
            <option value="new">New Application</option>
            <option value="permit">Permit</option>
          </select>
        </div>

        <div v-if="showRequestTargetField" class="md:col-span-2">
          <label class="block text-sm font-semibold mb-2">{{ requestFieldLabel }}</label>
          <input
            v-model="form.applicant_name"
            type="text"
            :placeholder="requestFieldPlaceholder"
            class="w-full border rounded-lg px-3 py-2"
          />
        </div>

        <div class="md:col-span-2">
          <label class="block text-sm font-semibold mb-2">Reason for Access</label>
          <textarea
            v-model="form.reason"
            rows="4"
            placeholder="Enter reason for requesting access"
            class="w-full border rounded-lg px-3 py-2"
          ></textarea>
        </div>
      </div>

      <div class="flex justify-center mb-10">
        <button
          @click="submitRequest"
          class="bg-green-800 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Submit Access Request
        </button>
      </div>

      <div>
        <h2 class="text-2xl font-bold text-green-800 mb-4">My Access Requests</h2>

        <div v-if="requests.length === 0" class="text-gray-600 text-center py-6 border rounded-lg bg-gray-50">
          No access requests yet.
        </div>

        <div v-else class="overflow-x-auto">
          <table class="w-full border border-gray-300 text-sm">
            <thead class="bg-green-800 text-white">
              <tr>
                <th class="border p-3">Section</th>
                <th class="border p-3">Application Type</th>
                <th class="border p-3">{{ requestColumnLabel }}</th>
                <th class="border p-3">Status</th>
                <th class="border p-3">Expires At</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="req in requests" :key="req.id" class="hover:bg-gray-50">
                <td class="border p-3">{{ formatSection(req.section) }}</td>
                <td class="border p-3">{{ formatApplicationType(req.section, req.application_type) }}</td>
                <td class="border p-3">{{ req.applicant_name }}</td>
                <td class="border p-3">
                  <span :class="statusClass(req.status)" class="font-semibold">
                    {{ req.status }}
                  </span>
                </td>
                <td class="border p-3">{{ req.expires_at || '—' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="mt-10">
        <h2 class="text-2xl font-bold text-green-800 mb-4">Approved Access</h2>

        <div v-if="activeAccess.length === 0" class="text-gray-600 text-center py-6 border rounded-lg bg-gray-50">
          No active approved access.
        </div>

        <div v-else class="grid gap-4">
          <div
            v-for="item in activeAccess"
            :key="item.id"
            class="border rounded-xl p-4 bg-green-50"
          >
            <p><strong>Section:</strong> {{ formatSection(item.section) }}</p>
            <p><strong>Application Type:</strong> {{ formatApplicationType(item.section, item.application_type) }}</p>
            <p><strong>{{ approvedFieldLabel(item) }}:</strong> {{ item.applicant_name }}</p>
            <p><strong>Expires:</strong> {{ item.expires_at }}</p>

            <button @click="openAllowedData(item)" class="bg-green-700 text-white px-3 py-1 rounded">
              Open Allowed Data
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import Header from '../../components/header.vue'
import UserBtn from '../../components/user-dbbtn.vue'
import axios from 'axios'
import { API_BASE_URL } from '../../config'
</script>

<script>
export default {
  data() {
    return {
      viewerId: localStorage.getItem('userId') || '',
      form: {
        section: '',
        requested_data: '',
        application_type: '',
        applicant_name: '',
        reason: ''
      },
      requests: [],
      activeAccess: [],

      applicationOptionsBySection: {
        mtes: [
          { value: 'ftta', label: 'Financial or Technical Assistance Agreement' },
          { value: 'mpsa', label: 'Mineral Production Sharing Agreement' },
          { value: 'ep', label: 'Exploration Permit' },
          { value: 'mpp', label: 'Mineral Processing Permit' },
          { value: 'isag', label: 'Industrial Sand and Gravel Permit' },
          { value: 'otp', label: 'Ore Transport Permit' },
          { value: 'mb', label: 'Declaration of Minahang Bayan' },
          { value: 'ssmc', label: 'Small-Scale Mining Contract' },
          { value: 'mpl', label: 'Mineral Processor’s License' },
          { value: 'amtrd', label: 'Accreditation as Mineral Trader, Retailer, and Dealer' },
          { value: 'moep', label: 'Mineral Ore Export Permit' }
        ],

        mtss: [
          { value: 'ostc', label: 'OSTC' },
          { value: 'inventory', label: 'Inventory' },
          { value: 'wpm', label: 'Work Program Monitoring' },
          { value: 'mbm', label: 'Minahang Bayan Monitoring' },
          { value: 'investigation', label: 'Investigation' },
          { value: 'anti_illegal', label: 'Anti-Illegal' },
          { value: 'dmpf', label: 'DMPF' },
          { value: 'pcmrb', label: 'PCMRB Meetings' },
          { value: 'mpsa_db', label: 'MPSA Database' },
          { value: 'isag_db', label: 'ISAG Database' },
          { value: 'ep_db', label: 'EP Database' },
          { value: 'mpp_db', label: 'MPP Database' }
        ],

        mlss: [
          { value: 'csag', label: 'CSAG' },
          { value: 'isag', label: 'ISAG' },
          { value: 'mquarry', label: 'MQUARRY' },
          { value: 'moep_validation', label: 'MOEP Validation' }
        ]
      }
    }
  },

  computed: {
    showRequestTargetField() {
      const isMtssWpm =
        this.form.section === 'mtss' && this.form.application_type === 'wpm'

      return !isMtssWpm
    },
    filteredApplicationOptions() {
      return this.applicationOptionsBySection[this.form.section] || []
    },

    requestFieldLabel() {
      if (this.form.section === 'mlss' && ['csag', 'isag', 'mquarry'].includes(this.form.application_type)) {
      return 'Name'
      }
      if (this.form.section === 'mlss' && this.form.application_type === 'moep_validation') {
        return 'Client'
      }
      if (this.form.section === 'mtss' && this.form.application_type === 'inventory') {
        return 'Approved Location'
      }
      if (this.form.section === 'mtss' && this.form.application_type === 'mbm') {
        return 'Petitioner'
      }
      if (this.form.section === 'mtss' && this.form.application_type === 'investigation') {
      return 'Complainant'
      }
      if (this.form.section === 'mtss' && this.form.application_type === 'dmpf') {
      return 'DMPF Endorsed'
      }
        if (this.form.section === 'mtss' && this.form.application_type === 'pcmrb') {
        return 'PCMRB Meetings Conducted/Participated'
      }
      if (this.form.section === 'mtss' && this.form.application_type === 'wpm') {
        return 'Access Scope'
      }
      return 'Applicant / Company Name'
    },

    requestFieldPlaceholder() {
      if (this.form.section === 'mlss' && ['csag', 'isag', 'mquarry'].includes(this.form.application_type)) {
        return 'Enter name'
      }
      if (this.form.section === 'mlss' && this.form.application_type === 'moep_validation') {
        return 'Enter client name'
      }
      if (this.form.section === 'mtss' && this.form.application_type === 'inventory') {
        return 'Enter province or province | city/municipality | barangay'
      }
      if (this.form.section === 'mtss' && this.form.application_type === 'mbm') {
        return 'Enter petitioner name'
      }
      if (this.form.section === 'mtss' && this.form.application_type === 'investigation') {
        return 'Enter complainant name'
      }
      if (this.form.section === 'mtss' && this.form.application_type === 'dmpf') {
        return 'Enter DMPF endorsed'
      }
      if (this.form.section === 'mtss' && this.form.application_type === 'pcmrb') {
        return 'Enter PCMRB meetings conducted/participated'
      }
      if (this.form.section === 'mtss' && this.form.application_type === 'wpm') {
        return 'Full WPM access'
      }
      return 'Enter specific applicant or company name'
    },

    requestColumnLabel() {
      if (this.form.section === 'mlss' && ['csag', 'isag', 'mquarry'].includes(this.form.application_type)) {
        return 'Name'
      }
      if (this.form.section === 'mlss' && this.form.application_type === 'moep_validation') {
        return 'Client'
      }
      if (this.form.section === 'mtss' && this.form.application_type === 'inventory') {
        return 'Approved Location'
      }
      if (this.form.section === 'mtss' && this.form.application_type === 'mbm') {
        return 'Petitioner'
      }
      if (this.form.section === 'mtss' && this.form.application_type === 'investigation') {
        return 'Complainant'
      }
      if (this.form.section === 'mtss' && this.form.application_type === 'dmpf') {
        return 'DMPF Endorsed'
      }
      if (this.form.section === 'mtss' && this.form.application_type === 'pcmrb') {
        return 'PCMRB Meetings Conducted/Participated'
      }
      if (this.form.section === 'mtss' && this.form.application_type === 'wpm') {
        return 'Access Scope'
      }
      return 'Applicant / Company'
    },
  },

  watch: {
    'form.section'() {
      this.form.requested_data = ''
      this.form.application_type = ''
      this.form.applicant_name = ''
    },
    'form.application_type'() {
      this.form.applicant_name = ''
    }
  },

  mounted() {
    this.fetchMyRequests()
    this.fetchActiveAccess()
  },

  methods: {
    async submitRequest() {
      const isWpmFullAccess =
        this.form.section === 'mtss' && this.form.application_type === 'wpm'

      const isMtes = this.form.section === 'mtes'

      if (
        !this.form.section ||
        (isMtes && !this.form.requested_data) ||
        !this.form.application_type ||
        (!isWpmFullAccess && !this.form.applicant_name) ||
        !this.form.reason
      ) {
        alert('Please complete all required fields.')
        return
      }

      try {
        await axios.post(`${API_BASE_URL}/api/viewer-access-requests`, {
          viewer_account_id: this.viewerId,
          section: this.form.section,
          requested_data: this.form.section === 'mtes' ? this.form.requested_data : null,
          application_type: this.form.application_type,
          applicant_name: isWpmFullAccess ? 'FULL WPM ACCESS' : this.form.applicant_name,
          reason: this.form.reason
        })

        alert('Access request submitted successfully.')
        this.form = {
          section: '',
          requested_data: '',
          application_type: '',
          applicant_name: '',
          reason: ''
        }

        this.fetchMyRequests()
      } catch (error) {
        console.error(error)
        alert(error.response?.data?.message || 'Failed to submit request.')
      }
    },

    async fetchMyRequests() {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/viewer-access-requests/${this.viewerId}`)
        this.requests = res.data
      } catch (error) {
        console.error('Failed to fetch requests:', error)
      }
    },

    async fetchActiveAccess() {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/viewer-active-access/${this.viewerId}`)
        this.activeAccess = res.data
      } catch (error) {
        console.error('Failed to fetch active access:', error)
      }
    },

    formatSection(section) {
      const labels = {
        mtes: 'Mining Tenement Evaluation Section',
        mtss: 'Monitoring and Technical Services Section',
        mlss: 'Mineral Lands Survey Section'
      }
      return labels[section] || section
    },

    formatApplicationType(section, type) {
      const sectionOptions = this.applicationOptionsBySection[section] || []
      const found = sectionOptions.find(option => option.value === type)
      return found ? found.label : type
    },

    approvedFieldLabel(item) {
      if (item.section === 'mlss' && ['csag', 'isag', 'mquarry'].includes(item.application_type)) {
        return 'Name'
      }
      if (item.section === 'mlss' && item.application_type === 'moep_validation') {
        return 'Client'
      }
      if (item.section === 'mtss' && item.application_type === 'inventory') {
        return 'Approved Location'
      }
      if (item.section === 'mtss' && item.application_type === 'mbm') {
        return 'Petitioner'
      }
      if (item.section === 'mtss' && item.application_type === 'investigation') {
        return 'Complainant'
      }
      if (item.section === 'mtss' && item.application_type === 'dmpf') {
        return 'DMPF Endorsed'
      }
      if (item.section === 'mtss' && item.application_type === 'pcmrb') {
        return 'PCMRB Meetings Conducted/Participated'
      }
      if (item.section === 'mtss' && item.application_type === 'wpm') {
        return 'Access Scope'
      }
      return 'Applicant / Company'
    },

    statusClass(status) {
      if (status === 'approved') return 'text-green-700'
      if (status === 'pending') return 'text-yellow-600'
      if (status === 'denied') return 'text-red-600'
      if (status === 'expired') return 'text-gray-500'
      return 'text-gray-700'
    },

    openAllowedData(item) {
      if (!item) {
        alert('No approved access found.')
        return
      }

      localStorage.setItem('approved_requested_data', item.requested_data || '')
      localStorage.setItem('approved_application_type', item.application_type || '')
      localStorage.setItem('approved_applicant_name', item.applicant_name || '')

      if (item.section === 'mtes') {
        this.$router.push('/asViewer/mtes')
      } else if (item.section === 'mtss') {
        this.$router.push('/asViewer/mtss')
      } else if (item.section === 'mlss') {
        const type = (item.application_type || '').trim().toLowerCase()

        if (type === 'csag') {
          this.$router.push('/mlss/CSAG')
        } else if (type === 'isag') {
          this.$router.push('/mlss/ISAG')
        } else if (type === 'mquarry') {
          this.$router.push('/mlss/MQUARRY')
        } else if (type === 'moep_validation') {
          this.$router.push('/mlss/MOEPV')
        } else {
          this.$router.push('/asViewer/mlss')
        }
      }
    }
  }
}
</script>

<style>
.background-container {
  background-image: url('/src/assets/bg-img.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  min-height: 100vh;
}
</style>