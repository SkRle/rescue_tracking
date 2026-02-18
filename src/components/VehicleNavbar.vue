<script setup lang="ts">
import { useVehicleStore } from '@/stores/vehicleStore'
import { computed } from 'vue'

const store = useVehicleStore()
const vehicles = computed(() => store.vehicles)
const stats = computed(() => store.stats)

const statItems = computed(() => [
    {
        title: 'พาหนะทั้งหมด',
        subtitle: 'All Vehicle',
        value: stats.value.total,
        color: '#1B2C4F',
        textColor: 'text-primary'
    },
    {
        title: 'พร้อมใช้งาน',
        subtitle: 'Active',
        value: stats.value.active,
        color: '#4CAF50',
        textColor: 'text-success'
    },
    {
        title: 'ไม่พบสัญญาณ',
        subtitle: 'inActive / Offline',
        value: stats.value.offline,
        color: '#9E9E9E',
        textColor: 'text-grey'
    },
])
</script>

<template>
    <v-app-bar color="white" elevation="1" height="auto" class="pa-0">
        <v-card flat class="d-flex align-center px-4 py-3 bg-white w-100" rounded="0">
            <v-row dense class="flex-nowrap align-center my-0 pr-10 w-100">
                <template v-for="(item, i) in statItems" :key="i">
                    <v-col cols="4" class="pa-0">
                        <div class="d-flex align-center px-4 fill-height">
                            <div class="d-flex flex-column justify-center fill-height position-relative"
                                style="border-left: 6px solid; padding-left: 12px; height: 60px;"
                                :style="{ borderColor: item.color }">
                                <div class="text-h6 font-weight-bold" :class="item.textColor" style="line-height: 1.2;">
                                    {{ item.title }}
                                </div>
                                <div class="text-subtitle-2 text-grey-darken-1 font-weight-bold"
                                    style="line-height: 1.2;">
                                    {{ item.subtitle }}
                                </div>
                            </div>
                            <v-spacer></v-spacer>
                            <div class="text-h3 font-weight-bold" :class="item.textColor">
                                {{ item.value }}
                            </div>
                        </div>
                    </v-col>
                    <v-divider vertical v-if="i < statItems.length - 1" class="mx-2"
                        style="height: 40px; align-self: center;"></v-divider>
                </template>
            </v-row>

            <!-- Bottom Pull Handle (Close) -->
            <div class="position-absolute w-100 d-flex justify-center"
                style="bottom: -24px; left: 0; pointer-events: none;">
                <v-hover v-slot="{ isHovering, props }">
                    <v-card v-bind="props" class="d-flex align-center justify-center cursor-pointer"
                        :elevation="isHovering ? 6 : 3"
                        style="width: 60px; height: 24px; border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 0; border-top-right-radius: 0; pointer-events: auto; background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px);"
                        @click="$emit('close')">
                        <v-icon icon="mdi-chevron-up" size="small" color="grey-darken-2"></v-icon>
                    </v-card>
                </v-hover>
            </div>
        </v-card>
    </v-app-bar>
</template>
