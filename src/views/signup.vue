<template>
  <div class="flex justify-center items-center h-screen">
    <div class="bg-white p-6 rounded shadow w-96">
      <h2 class="text-xl font-bold mb-4">Viewer Sign Up</h2>

      <input v-model="form.username" placeholder="Username" class="w-full border p-2 mb-3 rounded" />
      <input v-model="form.email" placeholder="Email" class="w-full border p-2 mb-3 rounded" />
      <input v-model="form.password" type="password" placeholder="Password" class="w-full border p-2 mb-3 rounded" />

      <button @click="register" class="w-full bg-green-700 text-white py-2 rounded">
        Sign Up
      </button>

      <p class="text-sm mt-3 text-center">
        Already have account? <a @click="goLogin" class="text-blue-500 cursor-pointer">Login</a>
      </p>
    </div>
  </div>
</template>

<script>
import axios from 'axios'
import router from '../router'
import { API_BASE_URL } from '../config'

export default {
  data() {
    return {
      form: {
        username: '',
        email: '',
        password: ''
      }
    }
  },
  methods: {
    async register() {
      if (!this.form.username || !this.form.email || !this.form.password) {
        alert('All fields are required')
        return
      }

      try {
        await axios.post(`${API_BASE_URL}/api/signup_viewer`, this.form)

        alert('Account created successfully. You can now login.')
        router.push('/')
      } catch (error) {
        alert(error.response?.data?.message || 'Signup failed')
      }
    },

    goLogin() {
      router.push('/')
    }
  }
}
</script>