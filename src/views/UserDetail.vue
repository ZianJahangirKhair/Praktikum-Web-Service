<template>
  <div>
    <router-link to="/" style="color: #7c3aed; text-decoration: none; font-weight: 600;">← Kembali</router-link>
    <div v-if="user" style="margin-top: 24px; text-align: center; background: #faf5ff; border: 1px solid #ede9fe; border-radius: 16px; padding: 32px; box-shadow: 0 4px 12px rgba(124,58,237,0.1);">
      <img :src="user.avatar" style="width: 100px; height: 100px; border-radius: 50%; border: 4px solid #7c3aed; margin-bottom: 16px;" />
      <h2 style="font-size: 22px; font-weight: bold; color: #4c1d95; margin: 0;">{{ user.first_name }} {{ user.last_name }}</h2>
      <p style="color: #6b7280; margin-top: 8px;">{{ user.email }}</p>
      <span style="display: inline-block; margin-top: 12px; background: #ede9fe; color: #7c3aed; padding: 4px 16px; border-radius: 20px; font-size: 14px; font-weight: 600;">ID: {{ user.id }}</span>
    </div>
    <div v-else style="text-align: center; color: #7c3aed; padding: 40px;">Memuat data...</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '@/api.js'
import { useRoute } from 'vue-router'

const user = ref(null)
const route = useRoute()

onMounted(async () => {
  try {
    const userId = route.params.id
    const res = await api.get(`/api/users/${userId}`)
    user.value = res.data.data
  } catch (error) {
    console.error('Gagal mengambil detail user:', error)
  }
})
</script>