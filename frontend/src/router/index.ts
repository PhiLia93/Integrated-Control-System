import {createRouter, createWebHistory} from 'vue-router'

// 导入页面组件
import login from '@/pages/login.vue'
import home from '@/pages/home.vue'

//创建路由器
const router = createRouter({
  history: createWebHistory(),
  routes:[
    {
        path: '/',
        name: 'login',
        component: login
    },
    {
        path: '/home',
        name: 'home',
        component: home
    }
  ]
})

export default router