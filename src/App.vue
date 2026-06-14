<template>
  <nav style="background: #7c3aed; padding: 16px 24px; display: flex; gap: 24px; align-items: center;">
    <span style="color: white; font-weight: bold; font-size: 18px; margin-right: auto;">User App</span>
    <router-link to="/" style="color: white; text-decoration: none; font-weight: 500;">Daftar User</router-link>
    <router-link to="/create" style="background: white; color: #7c3aed; padding: 6px 16px; border-radius: 20px; text-decoration: none; font-weight: 600;">+ Tambah User</router-link>
  </nav>
  <div style="max-width: 700px; margin: 32px auto; padding: 0 16px;">
    <router-view />
  </div>
</template>