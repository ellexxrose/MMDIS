<template>
  <div class="fixed h-24 mr-2 top-0 flex w-full justify-end">
    <div class="flex mr-3 items-center relative">
    <button
      @click="toggleDropdown"
      class="justify-between min-w-[150px] max-w-[300px] w-auto text-black bg-amber-400 hover:bg-amber-100 hover:text-gray-950 focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-sm pl-4 pr-2 py-2 flex items-center overflow-hidden"
    >
      <span class="truncate">{{ username || 'Account' }}</span>
      <img class="w-2 m-2 flex-shrink-0" src="../assets/icons/drop-down.png">
    </button>

      <!-- Dropdown Content -->
      <div
        v-if="isDropdownOpen"
        class="absolute right-0 top-full mt-2 w-40 bg-white rounded-lg shadow-lg z-50 text-center"
      >
        <a
          v-if="normalizedUserRole === 'mmd'"
          href="#"
          @click.prevent="goToUserManagement"
          class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg"
        >
          User Management
        </a>

        <div v-if="allowedSections.length">
          <a
            v-for="section in allowedSections"
            :key="section"
            href="#"
            @click.prevent="goToSection(section)"
            class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg"
          >
            Go to {{ section.toUpperCase() }}
          </a>
        </div>

        <a
          href="#"
          @click.prevent="openChangePasswordModal"
          class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg"
        >
          Change Password
        </a>

        <a
          href="#"
          @click.prevent="redirectToHome"
          class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg"
        >
          Log Out
        </a>
      </div>
    </div>

    <!-- Change Password Modal -->
    <div
      v-if="showPasswordModal"
      class="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50"
    >
      <div class="bg-white rounded-lg shadow-xl w-full max-w-lg p-6">
        <h2 class="text-xl font-bold mb-4">Change Password</h2>

        <div class="space-y-4">
          <input
            v-model="passwordForm.current_password"
            type="password"
            placeholder="Current Password"
            class="w-full border px-3 py-2 rounded"
          />
          <input
            v-model="passwordForm.new_password"
            type="password"
            placeholder="New Password"
            class="w-full border px-3 py-2 rounded"
          />
          <input
            v-model="passwordForm.new_password_confirmation"
            type="password"
            placeholder="Confirm New Password"
            class="w-full border px-3 py-2 rounded"
          />
        </div>

        <div class="flex justify-end gap-3 mt-6">
          <button @click="closePasswordModal" class="px-4 py-2 bg-gray-400 text-white rounded">
            Cancel
          </button>
          <button @click="submitChangePassword" class="px-4 py-2 bg-green-700 text-white rounded">
            Save
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import router from '../router/index.js';
import axios from 'axios';
import { API_BASE_URL } from '../config';

export default {
  data() {
    return {
      isDropdownOpen: false,
      username: localStorage.getItem('username') || '',
      userRole: localStorage.getItem('userRole') || localStorage.getItem('section') || '',
      userId: localStorage.getItem('userId') || '',
      showPasswordModal: false,
      passwordForm: {
        current_password: '',
        new_password: '',
        new_password_confirmation: ''
      }
    };
  },
  computed: {
    normalizedUserRole() {
      return (this.userRole || '').trim().toLowerCase();
    },

    allowedSections() {
      const allowed = JSON.parse(localStorage.getItem('allowed_sections') || '[]');
      const currentSection = (localStorage.getItem('section') || localStorage.getItem('userRole') || '')
        .trim()
        .toLowerCase();
      return allowed.filter(section => section !== currentSection);
    }
  },
  methods: {

    goToSection(section) {
      this.isDropdownOpen = false;
      const routes = {
        mtes: '/mtes',
        mtss: '/mmd/mtss',
        mlss: '/mmd/mlss'
      };
      router.push(routes[section]);
    },
    toggleDropdown() {
      this.isDropdownOpen = !this.isDropdownOpen;
    },

    async logout() {
        const token = localStorage.getItem('authToken');
        const logId = localStorage.getItem('logId');

        try {
            /*
            |--------------------------------------------------------------------------
            | Only contact backend if a token exists
            |--------------------------------------------------------------------------
            */
            if (token && token !== 'undefined' && token !== 'null') {
                await axios.post(
                    `${API_BASE_URL}/api/logout`,
                    {
                        log_id: logId || null
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            Accept: 'application/json'
                        }
                    }
                );
            }
        } catch (error) {
            /*
            |--------------------------------------------------------------------------
            | 401 simply means the token is already invalid/revoked.
            | The user should still be logged out locally.
            |--------------------------------------------------------------------------
            */

            if (error.response?.status !== 401) {
                console.error('Logout error:', error);
            }
        } finally {
            /*
            |--------------------------------------------------------------------------
            | Always clear the local session
            |--------------------------------------------------------------------------
            */

            localStorage.removeItem('authToken');
            localStorage.removeItem('logId');
            localStorage.removeItem('username');
            localStorage.removeItem('userRole');
            localStorage.removeItem('section');
            localStorage.removeItem('userId');
            localStorage.removeItem('allowed_sections');

            this.isDropdownOpen = false;

            await router.replace('/');
        }
    },

    redirectToHome() {
      this.isDropdownOpen = false;

      if (window.confirm('Are you sure you want to logout?')) {
        this.logout();
      }
    },

    goToUserManagement() {
      this.isDropdownOpen = false;
      router.push('/mmd/user-management');
    },

    openChangePasswordModal() {
      this.isDropdownOpen = false;
      this.passwordForm = {
        current_password: '',
        new_password: '',
        new_password_confirmation: ''
      };
      this.showPasswordModal = true;
    },

    closePasswordModal() {
      this.showPasswordModal = false;
    },

    async submitChangePassword() {
        if (!this.userId) {
            alert('User ID not found. Please log in again.');
            return;
        }

        if (
            !this.passwordForm.current_password ||
            !this.passwordForm.new_password ||
            !this.passwordForm.new_password_confirmation
        ) {
            alert('Please complete all password fields.');
            return;
        }

        if (
            this.passwordForm.new_password !==
            this.passwordForm.new_password_confirmation
        ) {
            alert('New password and confirmation do not match.');
            return;
        }

        try {
            await axios.put(
                `${API_BASE_URL}/api/change_password/${this.userId}`,
                this.passwordForm
            );

            alert(
                'Password changed successfully. Please log in again.'
            );

            /*
            |--------------------------------------------------------------------------
            | Laravel deleted all tokens, so remove the now-invalid frontend token
            |--------------------------------------------------------------------------
            */

            localStorage.removeItem('authToken');
            localStorage.removeItem('logId');
            localStorage.removeItem('username');
            localStorage.removeItem('userRole');
            localStorage.removeItem('section');
            localStorage.removeItem('userId');
            localStorage.removeItem('allowed_sections');

            this.showPasswordModal = false;

            await router.replace('/');

        } catch (error) {
            console.error('Password change failed:', error);

            alert(
                error.response?.data?.message ||
                'Unable to change password. Please try again.'
            );
        }
    },
  }
}
</script>