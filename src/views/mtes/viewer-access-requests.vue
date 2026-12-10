<template>
  <div class="">
    <div class="flex">
      <Header />
      <UserBtn />
    </div>

    <div class="flex flex-col mt-18 justify-center font-bold text-center">
      <h1 class="text-4xl">MTES Viewer Access Requests</h1>
      <h2 class="text-2xl pt-2">PENDING REQUESTS</h2>
    </div>

    <div class="p-6">
      <div v-if="loading" class="text-center py-10 text-green-800 font-semibold">
        Loading requests...
      </div>

      <div v-else-if="requests.length === 0" class="text-center py-10 text-gray-600 bg-white rounded-xl shadow">
        No pending MTES access requests.
      </div>

      <div v-else class="overflow-x-auto bg-white rounded-xl shadow">
        <table class="w-full text-sm text-left">
          <thead class="bg-green-800 text-white">
            <tr>
              <th class="p-3 border">Viewer ID</th>
              <th class="p-3 border">Application Type</th>
              <th class="p-3 border">Requested Target</th>
              <th class="p-3 border">Reason</th>
              <th class="p-3 border">Requested At</th>
              <th class="p-3 border text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="req in requests" :key="req.id" class="hover:bg-gray-50">
              <td class="p-3 border">{{ req.viewer_account_id }}</td>
              <td class="p-3 border">{{ formatApplicationType(req.application_type) }}</td>
              <td class="p-3 border">{{ req.applicant_name }}</td>
              <td class="p-3 border">{{ req.reason || '—' }}</td>
              <td class="p-3 border">{{ formatDate(req.created_at) }}</td>
              <td class="p-3 border">
                <div class="flex justify-center gap-2">
                  <button
                    @click="approveRequest(req.id)"
                    class="bg-green-700 hover:bg-green-800 text-white px-3 py-1 rounded"
                  >
                    Approve
                  </button>
                  <button
                    @click="denyRequest(req.id)"
                    class="bg-red-700 hover:bg-red-800 text-white px-3 py-1 rounded"
                  >
                    Deny
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="p-6 pt-0">
      <div class="flex flex-col mt-6 justify-center font-bold text-center">
        <h2 class="text-2xl pt-2">RECENTLY PROCESSED</h2>
      </div>

      <div v-if="historyLoading" class="text-center py-10 text-green-800 font-semibold">
        Loading history...
      </div>

      <div v-else-if="history.length === 0" class="text-center py-10 text-gray-600 bg-white rounded-xl shadow">
        No processed MTES requests yet.
      </div>

      <div v-else class="overflow-x-auto bg-white rounded-xl shadow">
        <table class="w-full text-sm text-left">
          <thead class="bg-gray-700 text-white">
            <tr>
              <th class="p-3 border">Viewer ID</th>
              <th class="p-3 border">Application Type</th>
              <th class="p-3 border">Requested Target</th>
              <th class="p-3 border">Status</th>
              <th class="p-3 border">Approved By Section</th>
              <th class="p-3 border">Approved At</th>
              <th class="p-3 border">Expires At</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="req in history" :key="req.id" class="hover:bg-gray-50">
              <td class="p-3 border">{{ req.viewer_account_id }}</td>
              <td class="p-3 border">{{ formatApplicationType(req.application_type) }}</td>
              <td class="p-3 border">{{ req.applicant_name }}</td>
              <td class="p-3 border">
                <span :class="statusClass(req.status)" class="font-semibold">
                  {{ req.status }}
                </span>
              </td>
              <td class="p-3 border">{{ req.approved_by_section || '—' }}</td>
              <td class="p-3 border">{{ formatDate(req.approved_at) }}</td>
              <td class="p-3 border">{{ formatDate(req.expires_at) }}</td>
            </tr>
          </tbody>
        </table>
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

  data() {
    return {
      requests: [],
      history: [],
      loading: false,
      historyLoading: false,
      approverId: localStorage.getItem('userId') || '',
      approverSection: (localStorage.getItem('section') || '').trim().toLowerCase(),
    }
  },

  mounted() {
    this.fetchPendingRequests()
    this.fetchHistory()
  },

  methods: {
    async fetchPendingRequests() {
      this.loading = true
      try {
        const res = await axios.get(`${API_BASE_URL}/api/viewer-access-section/mtes`)
        this.requests = res.data || []
      } catch (error) {
        console.error('Failed to fetch MTES requests:', error)
        alert('Failed to load MTES pending requests.')
      } finally {
        this.loading = false
      }
    },

    async fetchHistory() {
      this.historyLoading = true
      try {
        const res = await axios.get(`${API_BASE_URL}/api/viewer-access-section-history/mtes`)
        this.history = res.data || []
      } catch (error) {
        console.error('Failed to fetch MTES request history:', error)
      } finally {
        this.historyLoading = false
      }
    },

    async approveRequest(id) {
      const confirmed = confirm('Approve this MTES viewer access request?')
      if (!confirmed) return

      try {
        await axios.put(`${API_BASE_URL}/api/viewer-access-requests/${id}/approve`, {
          approver_id: this.approverId,
          approver_section: this.approverSection
        })

        alert('Request approved successfully.')
        this.fetchPendingRequests()
        this.fetchHistory()
      } catch (error) {
        console.error('Approve failed:', error.response?.data || error)
        alert(error.response?.data?.message || 'Failed to approve request.')
      }
    },

    async denyRequest(id) {
      const confirmed = confirm('Deny this MTES viewer access request?')
      if (!confirmed) return

      try {
        await axios.put(`${API_BASE_URL}/api/viewer-access-requests/${id}/deny`, {
          approver_id: this.approverId,
          approver_section: this.approverSection
        })

        alert('Request denied successfully.')
        this.fetchPendingRequests()
        this.fetchHistory()
      } catch (error) {
        console.error('Deny failed:', error.response?.data || error)
        alert(error.response?.data?.message || 'Failed to deny request.')
      }
    },

    formatApplicationType(type) {
      const labels = {
        ftta: 'Financial or Technical Assistance Agreement',
        mpsa: 'Mineral Production Sharing Agreement',
        ep: 'Exploration Permit',
        mpp: 'Mineral Processing Permit',
        isag: 'Industrial Sand and Gravel Permit',
        otp: 'Ore Transport Permit',
        mb: 'Declaration of Minahang Bayan',
        ssmc: 'Small-Scale Mining Contract',
        mpl: 'Mineral Processor’s License',
        amtrd: 'Accreditation as Mineral Trader, Retailer, and Dealer',
        moep: 'Mineral Ore Export Permit',
      }
      return labels[type] || type
    },

    formatDate(value) {
      if (!value) return '—'
      return value
    },

    statusClass(status) {
      if (status === 'approved') return 'text-green-700'
      if (status === 'denied') return 'text-red-700'
      if (status === 'expired') return 'text-gray-500'
      return 'text-yellow-600'
    }
  }
}
</script>