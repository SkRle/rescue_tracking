<script setup lang="ts">
import { useVehicleStore } from '@/stores/vehicleStore'
import { computed } from 'vue'

const store = useVehicleStore()
const vehicles = computed(() => store.vehicles)

const getIconColor = (status: string) => {
    return status === 'online' ? '#1B2C4F' : '#757575'
}

const getStatusDotColor = (status: string) => {
    return status === 'online' ? 'success' : 'grey-lighten-1'
}

const selectVehicle = (id: string) => {
    store.selectedVehicleId = store.selectedVehicleId === id ? null : id
}
</script>

<template>
    <div class="fill-height d-flex flex-column bg-white">
        <div class="px-4 py-3 border-b">
            <h3 class="text-h6 font-weight-bold text-primary">แสดงพาหนะ</h3>
            <div class="d-flex justify-space-between align-center">
                <div class="text-caption text-grey font-weight-bold" style="line-height: 1;">Vehicle Select</div>
                <v-chip size="x-small" color="primary" variant="flat" class="font-weight-bold">{{vehicles.filter(v =>
                    v.status === 'online').length}} Active</v-chip>
            </div>
        </div>

        <v-list class="flex-grow-1 overflow-y-auto pa-2 bg-grey-lighten-5">
            <v-card v-for="vehicle in vehicles" :key="vehicle.id" @click="selectVehicle(vehicle.id)"
                :elevation="store.selectedVehicleId === vehicle.id ? 4 : 0" class="mb-3 vehicle-item-card border"
                :class="{ 'selected-card': store.selectedVehicleId === vehicle.id }" rounded="lg">
                <div class="d-flex align-start pa-3">
                    <div class="mr-3 rounded-lg d-flex align-center justify-center"
                        :style="{ backgroundColor: getIconColor(vehicle.status), width: '48px', height: '48px' }">
                        <v-icon icon="mdi-car-connected" color="white" size="24"></v-icon>
                    </div>

                    <div class="flex-grow-1">
                        <div class="d-flex justify-space-between align-start">
                            <div class="text-subtitle-1 font-weight-bold text-primary mb-1">{{ vehicle.licensePlate
                                }}
                            </div>
                            <v-icon
                                :icon="store.selectedVehicleId === vehicle.id ? 'mdi-checkbox-marked-circle' : 'mdi-checkbox-blank-circle-outline'"
                                :color="store.selectedVehicleId === vehicle.id ? 'primary' : 'grey-lighten-1'"
                                size="small"></v-icon>
                        </div>

                        <div class="d-flex justify-space-between align-end">
                            <div>
                                <div class="text-caption text-grey-darken-1">{{ vehicle.details }}</div>
                                <div class="text-caption text-grey-darken-1" v-if="vehicle.speed > 0">ความเร็ว : {{
                                    vehicle.speed }}
                                    Km/h</div>
                            </div>
                            <v-icon icon="mdi-circle-small" :color="getStatusDotColor(vehicle.status)"
                                size="small"></v-icon>
                        </div>
                    </div>
                </div>
            </v-card>
        </v-list>

        <div class="pa-3 border-t bg-white">
            <v-btn block color="#1B2C4F" class="text-white text-capitalize" size="large" rounded="lg">
                <v-icon start icon="mdi-history"></v-icon>
                ประวัติการเดินทาง
            </v-btn>
        </div>
    </div>
</template>

<style scoped>
.vehicle-item-card {
    transition: all 0.2s ease;
    cursor: pointer;
    border-color: #eee !important;
}

.vehicle-item-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1) !important;
}

.selected-card {
    border: 2px solid #1B2C4F !important;
}
</style>
