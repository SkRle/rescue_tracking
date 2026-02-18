<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useVehicleStore } from '@/stores/vehicleStore'
import { useReportStore } from '@/stores/reportStore'
import { computed, ref, onMounted, watch } from 'vue'
import { LMap, LTileLayer, LMarker, LPopup, LPolyline, LIcon } from '@vue-leaflet/vue-leaflet'
import 'leaflet/dist/leaflet.css'
import type { PointExpression, LatLngExpression } from 'leaflet'

const vehicleStore = useVehicleStore()
const reportStore = useReportStore()

const vehicles = computed(() => vehicleStore.vehicles)
const logs = computed(() => reportStore.logs)
const selectedDate = computed({
    get: () => reportStore.selectedDate,
    set: (val) => reportStore.selectedDate = val
})

const selectedVehicleId = ref<string | null>(null)
const center = ref<PointExpression>([7.00866, 100.47469])
const zoom = ref(13)
const routePath = ref<LatLngExpression[]>([])

const fetchHistory = () => {
    if (selectedVehicleId.value) {
        reportStore.generateMockLogs(selectedVehicleId.value, selectedDate.value)
    }
}

watch(logs, (newLogs) => {
    if (newLogs.length > 0) {
        routePath.value = newLogs.map(log => [log.lat, log.lng] as LatLngExpression)
        center.value = [newLogs[0]!.lat, newLogs[0]!.lng]
        zoom.value = 14
    } else {
        routePath.value = []
    }
})

onMounted(() => {
    if (vehicles.value.length > 0) {
        selectedVehicleId.value = vehicles.value[0]!.id
        fetchHistory()
    }
})

const getIconUrl = (status: string) => {
    let color = 'blue'
    if (status === 'online') color = 'green'
    else if (status === 'offline') color = 'red'
    return `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`
}

const getStatusColor = (status: string) => {
    return status === 'online' ? 'success' : 'grey'
}

const getVehicleName = computed(() => {
    const v = vehicles.value.find(v => v.id === selectedVehicleId.value)
    return v ? `${v.type} : ${v.licensePlate}` : 'เลือกยานพาหนะ'
})

const getDriverName = computed(() => {
    return 'โชคชัย โชคดี'
})

</script>

<template>
    <DefaultLayout>
        <v-layout class="fill-height bg-grey-lighten-4">
            <v-navigation-drawer location="right" width="350" permanent elevation="2">
                <div class="d-flex flex-column fill-height">
                    <div class="pa-4 border-b">
                        <div class="d-flex align-center justify-space-between mb-1">
                            <h3 class="text-h6 font-weight-bold text-primary">{{ getVehicleName }}</h3>
                            <v-chip size="small" color="success" variant="flat">Active</v-chip>
                        </div>
                        <div class="text-caption text-grey">Driver: {{ getDriverName }}</div>
                    </div>

                    <v-list class="flex-grow-1 overflow-y-auto pa-2" density="compact">
                        <v-list-item v-for="(log, index) in logs" :key="index" rounded="lg" class="mb-2 border-b"
                            style="border-bottom: 1px solid #eee !important;">
                            <template v-slot:prepend>
                                <div class="mr-4 text-caption text-grey text-left" style="min-width: 80px;">
                                    <div>Lat : {{ log.lat.toFixed(6) }}</div>
                                    <div>Lng : {{ log.lng.toFixed(6) }}</div>
                                </div>
                            </template>

                            <v-list-item-title class="font-weight-bold text-primary text-end">
                                Speed : {{ log.speed }}
                            </v-list-item-title>
                            <v-list-item-subtitle class="text-caption text-right">
                                {{ log.timestamp }} {{ selectedDate }}
                            </v-list-item-subtitle>
                        </v-list-item>
                        <div v-if="logs.length === 0" class="text-center pa-4 text-grey">
                            ไม่พบข้อมูลการเดินทาง
                        </div>
                    </v-list>
                </div>
            </v-navigation-drawer>

            <v-main class="fill-height d-flex flex-column">
                <div class="pa-4 bg-white d-flex align-center gap-4 elevation-1" style="z-index: 10;">
                    <v-select v-model="selectedVehicleId" :items="vehicles" item-title="licensePlate" item-value="id"
                        label="เลือกยานพาหนะ" prepend-inner-icon="mdi-filter" variant="outlined" density="compact"
                        hide-details style="max-width: 200px;" class="rounded-lg"></v-select>

                    <v-text-field v-model="selectedDate" type="date" variant="outlined" density="compact" hide-details
                        prepend-inner-icon="mdi-calendar" style="max-width: 180px;" class="rounded-lg"></v-text-field>

                    <v-btn color="primary" prepend-icon="mdi-refresh" @click="fetchHistory"
                        class="text-capitalize rounded-lg" height="40">
                        รีโหลดข้อมูลใหม่
                    </v-btn>

                    <v-spacer></v-spacer>

                    <v-btn variant="text" icon="mdi-download" color="grey-darken-1"></v-btn>
                    <v-btn-toggle density="compact" color="primary" variant="outlined" divided class="rounded-lg">
                        <v-btn size="small">Map View</v-btn>
                        <v-btn size="small">Timeline</v-btn>
                    </v-btn-toggle>
                </div>

                <div class="flex-grow-1 position-relative">
                    <l-map ref="map" v-model:zoom="zoom" :center="center" :use-global-leaflet="false"
                        style="height: 100%; width: 100%;">
                        <l-tile-layer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" layer-type="base"
                            name="OpenStreetMap"></l-tile-layer>

                        <l-polyline :lat-lngs="routePath" color="#1B2C4F" :weight="4" />

                        <l-marker v-if="logs.length > 0" :lat-lng="[logs[0]?.lat, logs[0]?.lng]">
                            <l-popup>จุดสิ้นสุด (ล่าสุด)</l-popup>
                            <l-icon :icon-url="getIconUrl('online')" :icon-size="[25, 41]" :icon-anchor="[12, 41]"
                                :popup-anchor="[1, -34]" :shadow-size="[41, 41]" />
                        </l-marker>

                        <l-marker v-if="logs.length > 0"
                            :lat-lng="[logs[logs.length - 1]?.lat, logs[logs.length - 1]?.lng]">
                            <l-popup>จุดเริ่มต้น</l-popup>
                            <l-icon :icon-url="getIconUrl('offline')" :icon-size="[25, 41]" :icon-anchor="[12, 41]"
                                :popup-anchor="[1, -34]" :shadow-size="[41, 41]" />
                        </l-marker>

                    </l-map>
                </div>
            </v-main>
        </v-layout>
    </DefaultLayout>
</template>

<style scoped>
.gap-4 {
    gap: 16px;
}
</style>
