import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useVehicleStore = defineStore('vehicle', () => {
  const vehicles = ref([
    {
      id: 'nu-1342',
      name: 'SKL-AMB-001',
      licensePlate: 'กง-1234',
      status: 'online',
      detailedStatus: 'online',
      type: 'รถพยาบาล',
      station: 'สถานีหลัก',
      maintenanceDate: '12 ต.ค. 2566',
      details: 'ไอดี : 190913-kf-1093434',
      location: { lat: 7.00866, lng: 100.47469 },
      speed: 89,
      heading: 45,
    },
    {
      id: 'nn-8901',
      name: 'SKL-FIR-042',
      licensePlate: 'ขก-9988',
      status: 'online',
      detailedStatus: 'in-mission',
      type: 'รถดับเพลิง',
      station: 'สงขลาเหนือ',
      maintenanceDate: '05 พ.ย. 2566',
      details: 'สถานะ : ภารกิจ',
      location: { lat: 7.02866, lng: 100.46469 },
      speed: 60,
      heading: 120,
    },
    {
      id: 'vb-1201',
      name: 'SKL-BOT-012',
      licensePlate: 'เรือ-012',
      status: 'offline',
      detailedStatus: 'offline',
      type: 'เรือกู้ภัย',
      station: 'กองเรือชายฝั่ง',
      maintenanceDate: 'เกินกำหนด',
      details: 'สถานะ : ออฟไลน์',
      location: { lat: 6.99866, lng: 100.48469 },
      speed: 0,
      heading: 0,
    },
    {
      id: 's-3010',
      name: 'SKL-FIR-043',
      licensePlate: 'ขก-9989',
      status: 'online',
      detailedStatus: 'in-mission',
      type: 'รถดับเพลิง',
      station: 'สงขลาเหนือ',
      maintenanceDate: '05 พ.ย. 2566',
      details: 'สถานะ : ภารกิจ',
      location: { lat: 7.01866, lng: 100.49469 },
      speed: 45,
      heading: 270,
    },
    {
      id: 'x-9999',
      name: 'SKL-BOT-013',
      licensePlate: 'เรือ-013',
      status: 'offline',
      detailedStatus: 'offline',
      type: 'เรือกู้ภัย',
      station: 'กองเรือชายฝั่ง',
      maintenanceDate: 'เกินกำหนด',
      details: 'สถานะ : ออฟไลน์',
      location: { lat: 7.05, lng: 100.43 },
      speed: 0,
      heading: 0,
    },
  ])

  const selectedVehicleId = ref<string | null>(null)

  const stats = computed(() => {
    const total = vehicles.value.length
    const active = vehicles.value.filter((v) => v.status === 'online').length
    const offline = vehicles.value.filter((v) => v.status === 'offline').length
    const inMission = vehicles.value.filter((v) => v.detailedStatus === 'in-mission').length
    const maintenanceDue = vehicles.value.filter((v) => v.maintenanceDate === 'Overdue').length
    return { total, active, offline, inMission, maintenanceDue }
  })

  return { vehicles, selectedVehicleId, stats }
})
