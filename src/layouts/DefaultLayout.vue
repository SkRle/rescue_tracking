<script setup lang="ts">
import { ref } from 'vue'

const drawer = ref(true)
const icon = ref("../../public/image-assets/logo.svg")

const menuItems = [
    { title: 'หน้าหลัก', icon: 'mdi-view-dashboard-outline', to: '/' },
    { title: 'จัดการยานพาหนะ', icon: 'mdi-car', to: '/vehicles' },
    // { title: 'ข้อมูลการเดินทาง', icon: 'mdi-map-marker-path', to: '/trips' },
    { title: 'รายงานสถิติ', icon: 'mdi-chart-bar', to: '/reports' },
]
</script>

<template>
    <v-layout class="fill-height">
        <v-navigation-drawer v-model="drawer" permanent color="#1B2C4F" class="sidebar-gradient text-white" width="260"
            elevation="2">
            <div class="pa-4 d-flex align-center mb-1">
                <v-avatar color="white" size="40" class="mr-3">
                    <v-img :src="icon" color="#1B2C4F" size="24"></v-img>
                </v-avatar>
                <div>
                    <div class="text-subtitle-1 font-weight-bold" style="line-height: 1.2;">ระบบติดตามยานพาหนะ</div>
                    <div class="text-caption text-blue-lighten-3">ท่งเซียเซี่ยงตึ๊ง สงขลา</div>
                </div>
            </div>
            <hr class="border-white " style="border-color: rgba(255,255,255,0.3) ; opacity: 0.3;">

            <v-list class="pa-2">
                <v-list-item v-for="(item, i) in menuItems" :key="i" :to="item.to" active-class="active-menu-item"
                    class="mb-2 rounded-lg" link>
                    <template v-slot:prepend>
                        <v-icon :icon="item.icon" size="20" class="mr-4"></v-icon>
                    </template>
                    <v-list-item-title class="font-weight-medium text-body-2">{{ item.title }}</v-list-item-title>
                </v-list-item>
            </v-list>

            <template v-slot:append>
                <div class="pa-3">
                    <v-btn block to="/settings" variant="outlined" color="white"
                        class="text-capitalize justify-center px-4" style="border-color: rgba(255,255,255,0.3);">
                        <v-icon start icon="mdi-cog-outline" class="mr-2"></v-icon>
                        ตั้งค่าระบบ
                    </v-btn>
                </div>
            </template>
        </v-navigation-drawer>

        <v-main class="bg-grey-lighten-4 fill-height">
            <slot></slot>
        </v-main>
    </v-layout>
</template>

<style scoped>
.sidebar-gradient {
    background: linear-gradient(180deg, #1B2C4F 0%, #101a33 100%) !important;
}

.active-menu-item {
    background: rgba(255, 255, 255, 0.15) !important;
    color: white !important;
    font-weight: 600 !important;
    border-left: 4px solid #ffffff;
}

.v-navigation-drawer__content::-webkit-scrollbar {
    width: 4px;
}

.v-navigation-drawer__content::-webkit-scrollbar-thumb {
    background-color: rgba(255, 255, 255, 0.2);
    border-radius: 4px;
}
</style>
