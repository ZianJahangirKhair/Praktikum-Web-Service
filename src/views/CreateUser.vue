<template>
  <div>
    <h2 style="font-size: 24px; font-weight: bold; color: #7c3aed; margin-bottom: 20px;">Tambah Pengguna</h2>
    <div style="background: #faf5ff; border: 1px solid #ede9fe; border-radius: 16px; padding: 32px; box-shadow: 0 4px 12px rgba(124,58,237,0.1);">
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <input
          v-model="name"
          placeholder="Nama"
          style="border: 2px solid #ede9fe; border-radius: 8px; padding: 10px 14px; font-size: 15px; outline: none; width: 100%;"
        />
        <input
          v-model="job"
          placeholder="Pekerjaan"
          style="border: 2px solid #ede9fe; border-radius: 8px; padding: 10px 14px; font-size: 15px; outline: none; width: 100%;"
        />
        <button
          @click="createUser"
          style="background: #7c3aed; color: white; padding: 10px; border-radius: 8px; border: none; cursor: pointer; font-size: 16px; font-weight: 600;"
        >+ Tambah</button>
      </div>

      <div v-if="response" style="margin-top: 20px; background: #d1fae5; border: 1px solid #6ee7b7; border-radius: 8px; padding: 14px; color: #065f46; font-weight: 600;">
        Pengguna berhasil dibuat dengan ID: {{ response.id }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import api from '@/api.js'

const name = ref('')
const job = ref('')
const response = ref(null)

const createUser = async () => {
  try {
    const res = await api.post('/api/users', {
      name: name.value,
      job: job.value
    })
    response.value = res.data
  } catch (err) {
    console.error('Gagal menambah user:', err)
  }
}
</script>