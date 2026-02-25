<template>
  <v-card elevation="2" rounded="lg" class="fill-height overflow-hidden map-wrapper" style="z-index: 1;">
    <l-map ref="map" v-model:zoom="zoom" :center="center" :use-global-leaflet="false"
      style="height: 100%; width: 100%;">
      <l-tile-layer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" layer-type="base"
        name="OpenStreetMap"></l-tile-layer>

      <l-marker v-for="vehicle in vehicles" :key="vehicle.id" :lat-lng="[vehicle.location.lat, vehicle.location.lng]"
        :icon="getVehicleIcon(vehicle)"
        @ready="onMarkerReady(vehicle.id, $event)"
        @click="store.selectedVehicleId = vehicle.id"
        @popupclose="onPopupClose(vehicle.id)">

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

<script setup lang="ts">
import { useVehicleStore } from '../stores/vehicleStore'
import { computed, ref, watch } from 'vue'
import { LMap, LTileLayer, LMarker, LPopup } from '@vue-leaflet/vue-leaflet'
import 'leaflet/dist/leaflet.css'

import type { PointExpression, Marker } from 'leaflet'

const store = useVehicleStore()
const vehicles = computed(() => store.vehicles)
const zoom = ref(13)
const center = ref<PointExpression>([7.00866, 100.47469])

const markerRefs = ref<Record<string, Marker>>({})

const onMarkerReady = (vehicleId: string, marker: Marker) => {
  markerRefs.value[vehicleId] = marker
}

watch(() => store.selectedVehicleId, (newId) => {
  if (newId) {
    const vehicle = vehicles.value.find(v => v.id === newId)
    if (vehicle) {
      center.value = [vehicle.location.lat, vehicle.location.lng]
      zoom.value = 15

      // Small delay to ensure map animation/centering doesn't conflict with popup
      setTimeout(() => {
        const marker = markerRefs.value[newId]
        if (marker) {
          marker.openPopup()
        }
      }, 100)
    }
  }
})

import { createCustomIcon } from '../utils/mapUtils'

interface Vehicle {
  speed: number;
  heading?: number;
  id: string;
  [key: string]: any;
}

const onPopupClose = (vehicleId: string) => {
  if (store.selectedVehicleId === vehicleId) {
    store.selectedVehicleId = null
  }
}

const getVehicleIcon = (vehicle: Vehicle) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return createCustomIcon(
    vehicle.speed,
    vehicle.heading || 0,
    store.selectedVehicleId === vehicle.id
  ) as any
}
</script>

<style scoped>
.map-wrapper {
  height: 100%;
  min-height: 500px;
}
</style>
