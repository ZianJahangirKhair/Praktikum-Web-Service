<template>
  <div>
    <h2 style="font-size: 24px; font-weight: bold; color: #7c3aed; margin-bottom: 20px;">Daftar Pengguna</h2>
    <div v-if="loading" style="text-align: center; color: #7c3aed; padding: 40px;">Memuat data...</div>
    <ul v-else style="list-style: none; padding: 0; display: flex; flex-direction: column; gap: 12px;">
      <li
        v-for="user in users"
        :key="user.id"
        style="display: flex; align-items: center; gap: 16px; padding: 16px; border: 1px solid #ede9fe; border-radius: 12px; background: #faf5ff; box-shadow: 0 2px 6px rgba(124,58,237,0.08);"
      >
        <img :src="user.avatar" style="width: 56px; height: 56px; border-radius: 50%; border: 3px solid #7c3aed;" />
        <div style="flex: 1;">
          <p style="font-weight: 700; font-size: 16px; color: #4c1d95; margin: 0;">{{ user.first_name }} {{ user.last_name }}</p>
          <p style="color: #6b7280; font-size: 14px; margin: 4px 0 0;">{{ user.email }}</p>
        </div>
        <router-link
          :to="'/user/' + user.id"
          style="background: #7c3aed; color: white; padding: 6px 16px; border-radius: 20px; text-decoration: none; font-size: 14px; font-weight: 600;"
        >Detail</router-link>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '@/api.js'

const users = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const res = await api.get('/api/users')
    users.value = res.data.data
  } catch (error) {
    console.error('Gagal mengambil data:', error)
  } finally {
    loading.value = false
  }
})
</script>