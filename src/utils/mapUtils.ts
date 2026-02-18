import L from 'leaflet'
import type { DivIcon } from 'leaflet'

export const getMarkerColor = (speed: number) => {
  if (speed === 0) return '#757575'
  if (speed < 60) return '#2E6F40'
  if (speed < 80) return '#FB8C00'
  if (speed < 100) return '#FB8C00'
  return '#F44336'
}

export const createCustomIcon = (speed: number, heading: number = 0, isSelected: boolean = false, routeColor?: string): DivIcon => {
  const color = routeColor || getMarkerColor(speed)
  const size = isSelected ? 55 : 40
  const fontSize = isSelected ? 32 : 24
  const anchor = size / 2

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background-color: ${color};
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: ${isSelected ? '0 4px 12px rgba(0,0,0,0.5)' : '0 2px 5px rgba(0,0,0,0.3)'};
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        z-index: ${isSelected ? 1000 : 1};
      ">
        <div style="
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: ${fontSize}px;
          // transform: rotate(${heading}deg);
        ">
          <i class="mdi mdi-ambulance"></i>
        </div>
      </div>`,
    iconSize: [size, size],
    iconAnchor: [anchor, anchor],
    popupAnchor: [0, -anchor],
  })
}
