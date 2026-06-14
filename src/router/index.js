import { createRouter, createWebHistory } from 'vue-router'
import UserList from '@/views/UserList.vue'
import UserDetail from '@/views/UserDetail.vue'
import CreateUser from '@/views/CreateUser.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: UserList },
    { path: '/user/:id', component: UserDetail },
    { path: '/create', component: CreateUser },
  ],
})

export default router