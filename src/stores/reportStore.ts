import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Log {
  id: string
  timestamp: string
  lat: number
  lng: number
  speed: number
  status: 'online' | 'offline' | 'in-mission'
}

export const BUS_ROUTE = {
  name: 'เส้นทางสีน้ำเงิน',
  color: '#0000FF',
  coordinates: [
    [100.49327923791687, 7.006931073656856],
    [100.49246652832522, 7.004835797464164],
    [100.48999104197293, 7.004940364034026],
    [100.48592732535734, 7.005167011245177],
    [100.48472866129083, 7.005353714247891],
    [100.48355498214877, 7.00528986672288],
    [100.48064324399046, 7.005110461888493],
    [100.47535500314125, 7.004590132839888],
    [100.47553701475381, 7.003182308950405],
    [100.47173566674027, 7.002836859387535],
    [100.4718177820159, 7.002061206505008],
    [100.47213902412823, 7.001112527113359],
    [100.47066567192836, 7.000936241103557],
    [100.4703128870468, 7.002783058552019],
    [100.46798388863147, 7.002504116143907],
    [100.46790000353566, 7.003233241262169],
    [100.4678583947091, 7.00389728199615],
    [100.47010439927227, 7.004260540037427],
    [100.4700433994692, 7.005051379801445],
    [100.46978945201978, 7.007036967965013],
    [100.46971409820027, 7.007514795466065],
    [100.47032541272189, 7.007618860664804],
    [100.47079023460293, 7.007823996535459],
    [100.47092749199078, 7.007953388603742],
    [100.47194517222303, 7.008335676480325],
    [100.47312115625638, 7.008616744177994],
    [100.47655014035679, 7.008922687482099],
    [100.48110123045387, 7.009269687736646],
    [100.48141347918478, 7.009036001751606],
    [100.4878003782723, 7.0087867359991245],
    [100.49384958003388, 7.008550554663416],
    [100.49327923791687, 7.006931073656856],
  ] as [number, number][],
}

export const useReportStore = defineStore('report', () => {
  const selectedDate = ref(new Date().toISOString().slice(0, 10))
  const logs = ref<Log[]>([])
  const isLoading = ref(false)

  const generateMockLogs = (vehicleId: string, date: string) => {
    isLoading.value = true
    setTimeout(() => {
      const mockLogs: Log[] = []
      const startTime = new Date(`${date}T08:00:00`)

      BUS_ROUTE.coordinates.forEach((coord, i) => {
        const time = new Date(startTime.getTime() + i * 5 * 60000)
        mockLogs.push({
          id: `log-${i}`,
          timestamp: time.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }),
          lat: coord[1],
          lng: coord[0],
          speed: Math.floor(Math.random() * 60) + 20,
          status: 'online',
        })
      })

      logs.value = mockLogs.reverse()
      isLoading.value = false
    }, 500)
  }

  return { selectedDate, logs, isLoading, generateMockLogs }
})
