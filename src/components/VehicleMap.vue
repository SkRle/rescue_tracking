<script setup lang="ts">
import { useVehicleStore } from '../stores/vehicleStore'
import { computed, ref, watch } from 'vue'
import { LMap, LTileLayer, LMarker, LPopup, LIcon } from '@vue-leaflet/vue-leaflet'
import 'leaflet/dist/leaflet.css'

import type { PointExpression } from 'leaflet'

const store = useVehicleStore()
const vehicles = computed(() => store.vehicles)
const zoom = ref(13)
const center = ref<PointExpression>([7.00866, 100.47469])

watch(() => store.selectedVehicleId, (newId) => {
  if (newId) {
    const vehicle = vehicles.value.find(v => v.id === newId)
    if (vehicle) {
      center.value = [vehicle.location.lat, vehicle.location.lng]
      zoom.value = 15
    }
  }
})

const getIconUrl = (status: string) => {
  let color = 'blue'
  if (status === 'online') color = 'green'
  else if (status === 'offline') color = 'red'

  return `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`
}
</script>

<template>
  <v-card elevation="2" rounded="lg" class="fill-height overflow-hidden map-wrapper" style="z-index: 1;">
    <l-map ref="map" v-model:zoom="zoom" :center="center" :use-global-leaflet="false"
      style="height: 100%; width: 100%;">
      <l-tile-layer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" layer-type="base"
        name="OpenStreetMap"></l-tile-layer>

      <l-marker v-for="vehicle in vehicles" :key="vehicle.id" :lat-lng="[vehicle.location.lat, vehicle.location.lng]"
        @click="store.selectedVehicleId = vehicle.id">
        <l-icon :icon-url="getIconUrl(vehicle.status)"
          :shadow-url="'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png'"
          :icon-size="[25, 41]" :icon-anchor="[12, 41]" :popup-anchor="[1, -34]" :shadow-size="[41, 41]" />

        <l-popup>
          <div class="pa-1">
            <div class="d-flex align-center mb-1">
              <v-icon icon="mdi-car" color="primary" size="small" class="mr-2"></v-icon>
              <span class="font-weight-bold text-subtitle-2">{{ vehicle.licensePlate }}</span>
            </div>
            <div class="text-caption text-grey mb-1">{{ vehicle.details }}</div>
            <div class="d-flex align-center" v-if="vehicle.speed > 0">
              <v-icon icon="mdi-speedometer" size="x-small" class="mr-1"></v-icon>
              <span class="text-caption">{{ vehicle.speed }} km/h</span>
            </div>
          </div>
        </l-popup>
      </l-marker>
    </l-map>
  </v-card>
</template>

<style scoped>
.map-wrapper {
  height: 100%;
  min-height: 500px;
}
</style>
