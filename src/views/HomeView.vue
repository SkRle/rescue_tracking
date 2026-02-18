<script setup lang="ts">
import { ref } from 'vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import VehicleMap from '@/components/VehicleMap.vue'
import VehicleNavbar from '@/components/VehicleNavbar.vue'
import VehicleSidebar from '@/components/VehicleSidebar.vue'

const showNavbar = ref(true)
const showRightSidebar = ref(true)
</script>


<template>
  <DefaultLayout>
    <v-layout class="fill-height">
      <v-navigation-drawer v-if="showNavbar" v-model="showRightSidebar" location="right" width="320" elevation="2"
        permanent>
        <VehicleSidebar />
      </v-navigation-drawer>

      <VehicleNavbar v-if="showNavbar" @close="showNavbar = false" />

      <v-main class="fill-height bg-grey-lighten-4 pa-0">
        <div class="fill-height position-relative">
          <!-- Show Stats (Navbar Open) -->
          <transition name="fade-transition">
            <v-hover v-if="!showNavbar">
              <template v-slot:default="{ isHovering, props }">
                <v-card v-bind="props" position="absolute" :elevation="isHovering ? 6 : 3" height="40" rounded="pill"
                  color="white" class="d-flex align-center justify-center cursor-pointer px-6 gap-2"
                  style="z-index: 1000; left: 50%; transform: translateX(-50%); top: 24px; transition: all 0.3s ease; pointer-events: auto; background: rgba(255, 255, 255, 0.85) !important; backdrop-filter: blur(8px);"
                  @click="showNavbar = true">
                  <span class="text-caption font-weight-bold text-grey-darken-3" style="letter-spacing: 0.5px;">SHOW
                    STATS</span>
                  <v-icon icon="mdi-chevron-down" size="small" color="grey-darken-3"></v-icon>
                </v-card>
              </template>
            </v-hover>
          </transition>

          <!-- Sidebar Toggle -->
          <v-hover v-slot="{ isHovering, props }">
            <v-card v-bind="props" position="absolute" :width="isHovering ? 32 : 24" height="64"
              :elevation="isHovering ? 6 : 3" color="white" class="d-flex align-center justify-center cursor-pointer"
              style="z-index: 1000; top: 50%; right: 0; transform: translateY(-50%); border-top-left-radius: 12px; border-bottom-left-radius: 12px; border-top-right-radius: 0; border-bottom-right-radius: 0; transition: all 0.2s ease; pointer-events: auto; background: rgba(255, 255, 255, 0.85) !important; backdrop-filter: blur(8px);"
              @click="showRightSidebar = !showRightSidebar">
              <v-icon :icon="showRightSidebar ? 'mdi-chevron-right' : 'mdi-chevron-left'" size="small"
                color="grey-darken-3"></v-icon>
            </v-card>
          </v-hover>

          <VehicleMap />
        </div>
      </v-main>
    </v-layout>
  </DefaultLayout>
</template>
