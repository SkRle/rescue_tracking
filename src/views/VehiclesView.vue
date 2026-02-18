<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useVehicleStore } from '@/stores/vehicleStore'
import { computed, ref } from 'vue'

const store = useVehicleStore()
const vehicles = computed(() => store.vehicles)
const stats = computed(() => store.stats)

const search = ref('')
const headers = [
    { title: 'VEHICLE ID', key: 'name', align: 'start' as const },
    { title: 'ประเภท', key: 'type' },
    { title: 'เลขทะเบียน', key: 'licensePlate' },
    { title: 'สถานะ', key: 'status' },
    { title: 'ซ่อมบำรุง', key: 'maintenanceDate' },
    { title: 'การจัดการ', key: 'actions' },
]

const getStatusColor = (status: string) => {
    switch (status) {
        case 'online': return 'success'
        case 'in-mission': return 'warning'
        case 'offline': return 'grey'
        default: return 'grey'
    }
}

const getMaintenanceColor = (date: string) => {
    return date === 'Overdue' ? 'error' : ''
}

const getTypeIcon = (type: string) => {
    switch (type) {
        case 'Ambulance': return 'mdi-ambulance'
        case 'Fire Truck': return 'mdi-fire-truck'
        case 'Rescue Boat': return 'mdi-ferry'
        default: return 'mdi-car'
    }
}

const getTypeColor = (type: string) => {
    switch (type) {
        case 'Ambulance': return 'blue-darken-4'
        case 'Fire Truck': return 'deep-orange'
        case 'Rescue Boat': return 'blue'
        default: return 'grey'
    }
}
</script>

<template>
    <DefaultLayout>
        <v-container fluid class="pa-6 bg-grey-lighten-4 fill-height align-start">
            <div class="w-100">
                <v-row class="mb-6">
                    <v-col cols="12" md="4">
                        <v-card flat rounded="lg" class="pa-4 d-flex flex-column h-100">
                            <div class="d-flex justify-space-between align-start mb-2">
                                <v-avatar color="blue-lighten-5" rounded="lg" size="48">
                                    <v-icon icon="mdi-truck" color="primary" size="24"></v-icon>
                                </v-avatar>
                                <v-chip color="success" size="small" variant="flat"
                                    class="font-weight-bold">+4.5%</v-chip>
                            </div>
                            <div class="mt-auto">
                                <div class="text-caption text-grey font-weight-bold">พาหนะทั้งหมด</div>
                                <div class="text-h4 font-weight-bold">{{ stats.total }}</div>
                            </div>
                        </v-card>
                    </v-col>

                    <v-col cols="12" md="4">
                        <v-card flat rounded="lg" class="pa-4 d-flex flex-column h-100">
                            <div class="d-flex justify-space-between align-start mb-2">
                                <v-avatar color="orange-lighten-5" rounded="lg" size="48">
                                    <v-icon icon="mdi-wrench" color="warning" size="24"></v-icon>
                                </v-avatar>
                                <v-chip color="warning" size="small" variant="flat"
                                    class="font-weight-bold">Urgent</v-chip>
                            </div>
                            <div class="mt-auto">
                                <div class="text-caption text-grey font-weight-bold">รอซ่อมบำรุง</div>
                                <div class="text-h4 font-weight-bold">{{ stats.maintenanceDue }}</div>
                            </div>
                        </v-card>
                    </v-col>

                    <v-col cols="12" md="4">
                        <v-card flat rounded="lg" class="pa-4 d-flex flex-column h-100">
                            <div class="d-flex justify-space-between align-start mb-2">
                                <v-avatar color="green-lighten-5" rounded="lg" size="48">
                                    <v-icon icon="mdi-target" color="success" size="24"></v-icon>
                                </v-avatar>
                                <v-chip color="success" size="small" variant="flat"
                                    class="font-weight-bold">Active</v-chip>
                            </div>
                            <div class="mt-auto">
                                <div class="text-caption text-grey font-weight-bold">พร้อมใช้งาน</div>
                                <div class="text-h4 font-weight-bold">{{ stats.inMission }}</div>
                            </div>
                        </v-card>
                    </v-col>
                </v-row>

                <v-card flat rounded="lg" class="mb-6 pa-4">
                    <div class="d-flex align-center flex-wrap gap-4">
                        <v-text-field v-model="search" prepend-inner-icon="mdi-magnify" label="ค้นหา..." single-line
                            hide-details variant="outlined" density="comfortable" rounded="lg" class="flex-grow-1"
                            style="max-width: 400px;"></v-text-field>

                        <div class="d-flex gap-2 mx-4">
                            <v-chip filter variant="outlined" color="primary" class="px-4">ทั้งหมด</v-chip>
                            <v-chip filter variant="outlined" color="grey" class="px-4">พร้อมใช้งาน</v-chip>
                            <v-chip filter variant="outlined" color="grey" class="px-4">ไม่พบสัญญาณ</v-chip>
                        </div>

                        <v-spacer></v-spacer>

                        <v-btn color="#1B2C4F" prepend-icon="mdi-plus" height="48" rounded="lg" class="text-capitalize">
                            <span class="text-white font-weight-bold">เพิ่มพาหนะ</span>
                        </v-btn>
                    </div>
                </v-card>

                <v-card flat rounded="lg">
                    <v-data-table :headers="headers" :items="vehicles" :search="search" hover hide-default-footer>
                        <template v-slot:item.name="{ item }">
                            <div>
                                <div class="font-weight-bold text-body-2">{{ item.name }}</div>
                                <div class="text-caption text-grey">{{ item.station }}</div>
                            </div>
                        </template>

                        <template v-slot:item.type="{ item }">
                            <div class="d-flex align-center">
                                <v-avatar :color="getTypeColor(item.type!)" size="32" variant="tonal" class="mr-3"
                                    rounded>
                                    <v-icon :icon="getTypeIcon(item.type!)" size="18"></v-icon>
                                </v-avatar>
                                <span class="font-weight-medium text-body-2">{{ item.type }}</span>
                            </div>
                        </template>

                        <template v-slot:item.licensePlate="{ item }">
                            <v-chip size="small" label variant="outlined"
                                class="bg-grey-lighten-4 border-0 text-grey-darken-3 font-weight-bold">
                                {{ item.licensePlate }}
                            </v-chip>
                        </template>

                        <template v-slot:item.status="{ item }">
                            <v-chip :color="getStatusColor(item.detailedStatus || item.status)" size="small" label
                                variant="tonal" class="font-weight-bold text-uppercase">
                                <v-icon start icon="mdi-circle-small" size="x-small"></v-icon>
                                {{ item.detailedStatus || item.status }}
                            </v-chip>
                        </template>

                        <template v-slot:item.maintenanceDate="{ item }">
                            <div class="d-flex align-center">
                                <span :class="item.maintenanceDate === 'Overdue' ? 'text-error font-weight-bold' : ''">
                                    <v-icon v-if="item.maintenanceDate === 'Overdue'" icon="mdi-alert-circle"
                                        color="error" size="small" class="mr-1"></v-icon>
                                    {{ item.maintenanceDate }}
                                </span>
                            </div>
                        </template>

                        <template v-slot:item.actions="{ item }">
                            <v-btn variant="tonal" color="primary" size="small" class="font-weight-bold px-4" rounded>
                                DETAILS
                            </v-btn>
                        </template>
                    </v-data-table>
                </v-card>
            </div>
        </v-container>
    </DefaultLayout>
</template>

<style scoped>
.gap-4 {
    gap: 16px;
}

.gap-2 {
    gap: 8px;
}
</style>
