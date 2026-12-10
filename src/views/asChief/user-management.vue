<template>
  <div>
    <div class="flex">
      <Header />
      <UserBtn />
    </div>

    <div class="p-6 bg-gray-100 min-h-screen">
      <div class="max-w-7xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <div class="flex justify-between items-center mb-6">
          <h1 class="text-2xl font-bold text-green-800">Chief/Admin User Management</h1>
          <button
            @click="openAddModal"
            class="bg-green-700 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold">
            Add Account
          </button>
        </div>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search account..."
          class="mb-4 w-full md:w-80 border rounded px-3 py-2"
        />
        <div class="overflow-x-auto">
          <table class="w-full border border-gray-300 text-sm">
            <thead class="bg-green-800 text-white">
              <tr>
                <th class="border p-3">ID</th>
                <th class="border p-3">Section</th>
                <th class="border p-3">Username</th>
                <th class="border p-3">Email</th>
                <th class="border p-3">Allowed Sections</th>
                <th class="border p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="account in filteredAccounts" :key="account.id" class="hover:bg-gray-50">
                <td class="border p-3">{{ account.id }}</td>
                <td class="border p-3">{{ formatSection(account.section) }}</td>
                <td class="border p-3">{{ account.username }}</td>
                <td class="border p-3">{{ account.email }}</td>
                <td class="border p-3">
                  {{ (account.allowed_sections || []).join(', ') }}
                </td>
                <td class="border p-3">
                  <div class="flex gap-2">
                    <button
                      @click="editAccount(account)"
                      class="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 rounded">
                      Edit
                    </button>
                    <button
                        v-if="account.status === 'active'"
                        @click="deactivateAccount(account.id, account.section)"
                        class="bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded">
                        Deactivate
                    </button>

                    <button
                    v-else
                    @click="activateAccount(account.id)"
                    class="bg-green-600 hover:bg-green-500 text-white px-3 py-1 rounded">
                    Activate
                    </button>
                  </div>
                </td>
              </tr>
              <tr v-if="filteredAccounts.length === 0">
                <td colspan="5" class="border p-4 text-center text-gray-500">
                  No accounts found
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div class="bg-white rounded-lg shadow-xl w-full max-w-lg p-6">
        <h2 class="text-xl font-bold mb-4">
          {{ isEdit ? 'Edit Account' : 'Add Account' }}
        </h2>

        <div class="space-y-4">
          <div>
            <label class="block font-medium mb-1">Section / Role</label>
            <select v-model="form.section" class="w-full border rounded px-3 py-2">
              <option value="">Select role</option>
              <option value="mtes">MTES</option>
              <option value="mtss">MTSS</option>
              <option value="mlss">MLSS</option>
            </select>
          </div>
          <div>
            <label class="block font-medium mb-1">Username</label>
            <input 
              v-model="form.username" 
              type="text" 
              placeholder="SECTION_FIRSTNAME_LASTNAME"
              class="w-full border rounded px-3 py-2 italic text-gray-500"
            />
          </div>

          <div>
            <label class="block font-medium mb-1">Email</label>
            <input v-model="form.email" type="email" class="w-full border rounded px-3 py-2" />
          </div>


          <div>
            <label class="block font-medium mb-1">Can View Other Sections</label>
            <div class="flex gap-4">
              <label>
                <input
                  type="checkbox"
                  value="mtes"
                  v-model="form.allowed_sections"
                  :disabled="form.section === 'mtes'"
                >
                MTES
              </label>
              <label>
                <input
                  type="checkbox"
                  value="mtss"
                  v-model="form.allowed_sections"
                  :disabled="form.section === 'mtss'"
                >
                MTSS
              </label>
              <label>
                <input
                  type="checkbox"
                  value="mlss"
                  v-model="form.allowed_sections"
                  :disabled="form.section === 'mlss'"
                >
                MLSS
              </label>
            </div>
          </div>

          <div>
            <label class="block font-medium mb-1">
              Password
              <span class="text-gray-500 text-xs" v-if="isEdit">(leave blank if unchanged)</span>
            </label>
            <input v-model="form.password" type="password" class="w-full border rounded px-3 py-2" />
          </div>
        </div>

        <div class="flex justify-end gap-3 mt-6">
          <button @click="closeModal" class="px-4 py-2 rounded bg-gray-400 text-white">
            Cancel
          </button>
          <button
            @click="saveAccount"
            class="px-4 py-2 rounded bg-green-700 text-white hover:bg-green-600">
            {{ isEdit ? 'Update' : 'Save' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>



<script>
import Header from '../../components/header.vue'
import UserBtn from '../../components/user-dbbtn.vue'
import axios from 'axios'
import { API_BASE_URL } from '../../config.js'

export default {
  components: { Header, UserBtn},
  
  data() {
    return {
      accounts: [],
      showModal: false,
      isEdit: false,
      editId: null,
      searchQuery: '',
      form: {
        section: '',
        username: '',
        email: '',
        password: '',
        allowed_sections: [],
      }
    }
  },
  mounted() {
    this.fetchAccounts()
  },
  
  watch: {
    'form.section'(newSection) {
      this.form.allowed_sections = this.form.allowed_sections.filter(
        section => section !== newSection
      )
    }
  },
  computed: {
    filteredAccounts() {
      const q = this.searchQuery.toLowerCase()
      return this.accounts.filter(account =>
        account.section?.toLowerCase().includes(q) ||
        account.username?.toLowerCase().includes(q) ||
        account.email?.toLowerCase().includes(q)
      )
    }
  },
  methods: {
    async fetchAccounts() {
        try {
        const res = await axios.get(`${API_BASE_URL}/api/get_accounts`)
        this.accounts = res.data
        } catch (error) {
        console.error('Failed to fetch accounts:', error)
        }
    },

    formatSection(section) {
        const labels = {
        mtes: 'MTES',
        mtss: 'MTSS',
        mlss: 'MLSS',
        }
        return labels[section] || section
    },

    openAddModal() {
        this.isEdit = false
        this.editId = null
        this.form = {
        section: '',
        username: '',
        email: '',
        password: '',
        allowed_sections: [],
        }
        this.showModal = true
    },

    editAccount(account) {
        this.isEdit = true
        this.editId = account.id
        this.form = {
        section: account.section,
        username: account.username,
        email: account.email,
        password: '',
        allowed_sections: account.allowed_sections || [],
        }
        this.showModal = true
    },

    closeModal() {
        this.showModal = false
    },

    async saveAccount() {
      try {
        if (this.isEdit) {
          await axios.put(`${API_BASE_URL}/api/update_accounts/${this.editId}`, {
            section: this.form.section,
            username: this.form.username,
            email: this.form.email,
            password: this.form.password || null,
            allowed_sections: this.form.allowed_sections
          })

          alert('Account updated successfully')
        } else {
          await axios.post(`${API_BASE_URL}/api/add_accounts`, this.form)
          alert('Account added successfully')
        }

        this.closeModal()
        this.fetchAccounts()
      } catch (error) {
        console.error(error.response?.data || error)
        alert(error.response?.data?.message || 'Failed to save account')
      }
    },

    async deactivateAccount(id, section) {
        if (section === 'mmd') {
        alert('Chief/Admin account cannot be deactivated.')
        return
        }

        if (!confirm('Are you sure you want to deactivate this account?')) return

        try {
        await axios.put(`${API_BASE_URL}/api/deactivate_accounts/${id}`)
        alert('Account deactivated successfully')
        this.fetchAccounts()
        } catch (error) {
        console.error(error)
        alert(error.response?.data?.message || 'Failed to deactivate account')
        }
    },

    async activateAccount(id) {
        if (!confirm('Are you sure you want to activate this account?')) return

        try {
        await axios.put(`${API_BASE_URL}/api/activate_accounts/${id}`)
        alert('Account activated successfully')
        this.fetchAccounts()
        } catch (error) {
        console.error(error)
        alert(error.response?.data?.message || 'Failed to activate account')
        }
    }
    }
}
</script>
