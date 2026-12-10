<template>
  <div class="map-wrapper">
    <div ref="mapContainer" class="isag-map"></div>

    <div v-if="loading" class="map-message">
      Loading ISAG polygons...
    </div>

    <div v-if="error" class="map-error">
      {{ error }}
    </div>
  </div>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import axios from 'axios'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { API_BASE_URL } from '../../../config'

const mapContainer = ref(null)
const loading = ref(true)
const error = ref('')

let map = null
let parcelLayer = null

const escapeHtml = (value) => {
  return String(value ?? '—').replace(/[&<>"']/g, (character) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;',
    }

    return entities[character]
  })
}

const getStatusColor = (status) => {
  const normalizedStatus = String(status ?? '')
    .toLowerCase()
    .trim()

  if (normalizedStatus === 'approved') {
    return '#15803d'
  }

  if (normalizedStatus === 'pending') {
    return '#f59e0b'
  }

  if (normalizedStatus === 'denied') {
    return '#dc2626'
  }

  return '#2563eb'
}

const createPopup = (properties) => {
  const gisArea = properties.gis_area_ha !== null
    && properties.gis_area_ha !== undefined
      ? Number(properties.gis_area_ha).toFixed(4)
      : '—'

  return `
    <div class="isag-popup">
      <h3>${escapeHtml(properties.name)}</h3>

      <p>
        <strong>Application ID:</strong>
        ${escapeHtml(properties.mmdis_id)}
      </p>

      <p>
        <strong>Parcel:</strong>
        ${escapeHtml(properties.parcel_no)}
      </p>

      <p>
        <strong>Parcel Key:</strong>
        ${escapeHtml(properties.parcel_key)}
      </p>

      <p>
        <strong>GIS Area:</strong>
        ${escapeHtml(gisArea)} hectares
      </p>

      <p>
        <strong>Province:</strong>
        ${escapeHtml(properties.province)}
      </p>

      <p>
        <strong>City/Municipality:</strong>
        ${escapeHtml(properties.city_municipality)}
      </p>

      <p>
        <strong>Barangay:</strong>
        ${escapeHtml(properties.barangay)}
      </p>

      <p>
        <strong>River:</strong>
        ${escapeHtml(properties.river)}
      </p>

      <p>
        <strong>Status:</strong>
        ${escapeHtml(properties.status)}
      </p>

      <p>
        <strong>Date Released:</strong>
        ${escapeHtml(properties.date_released)}
      </p>

      <button
        type="button"
        class="more-info-btn"
        data-mmdis-id="${escapeHtml(properties.mmdis_id)}"
      >
        More info
      </button>

    </div>
  `
}

const initializeMap = async () => {
  try {
    loading.value = true
    error.value = ''

    await nextTick()

    map = L.map(mapContainer.value, {
      preferCanvas: true,
    }).setView([8.48, 124.65], 8)

    L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        maxZoom: 19,
        attribution:
          '&copy; OpenStreetMap contributors',
      }
    ).addTo(map)

    const token = localStorage.getItem('authToken')

    if (!token) {
      throw new Error(
        'Authentication token was not found. Please log in again.'
      )
    }
    
    const response = await axios.get(
    `${API_BASE_URL}/api/isag-map`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      }
    )

    const geojson = response.data

    if (
      !geojson ||
      geojson.type !== 'FeatureCollection'
    ) {
      throw new Error(
        'The API response is not a valid GeoJSON FeatureCollection.'
      )
    }

    // White halo underneath the polygons
    L.geoJSON(geojson, {
    interactive: false,

    style: {
        color: '#ffffff',
        weight: 11,
        opacity: 1,
        fillOpacity: 0,
    },
    }).addTo(map)

    // Main clickable polygons
    parcelLayer = L.geoJSON(geojson, {
    style: {
        color: '#dc2626',
        weight: 5,
        opacity: 1,
        fillColor: '#fde047',
        fillOpacity: 0.9,
    },

    onEachFeature: (feature, layer) => {
        const properties = feature.properties ?? {}

        layer.bindPopup(createPopup(properties))

        layer.on('popupopen', (event) => {
          const popupElement = event.popup.getElement()

          const button = popupElement?.querySelector(
            '.more-info-btn'
          )

          if (!button) return

          button.onclick = () => {
            const mmdisId = String(button.dataset.mmdisId || '')

            // Remove previous highlight
            document
              .querySelectorAll('.highlighted-row')
              .forEach((row) => {
                row.classList.remove('highlighted-row')
              })

            // Find the matching table row
            const tableRow = document.getElementById(
              `isag-row-${mmdisId}`
            )

            if (!tableRow) {
              console.warn(
                `No table row found for Application ID: ${mmdisId}`
              )
              return
            }

            tableRow.classList.add('highlighted-row')

            tableRow.scrollIntoView({
              behavior: 'smooth',
              block: 'center',
            })

            // Remove highlight after 3 seconds
            window.setTimeout(() => {
              tableRow.classList.remove('highlighted-row')
            }, 3000)
          }
        })
        layer.on({
        mouseover(event) {
            event.target.setStyle({
            color: '#1d4ed8',
            weight: 7,
            fillColor: '#38bdf8',
            fillOpacity: 1,
            })

            event.target.bringToFront()
        },

        mouseout(event) {
            parcelLayer.resetStyle(event.target)
        },

        click(event) {
            map.fitBounds(event.target.getBounds(), {
            padding: [80, 80],
            maxZoom: 16,
            })
        },
        })
    },
    }).addTo(map)

    const bounds = parcelLayer.getBounds()

    if (bounds.isValid()) {
      map.fitBounds(bounds, {
        padding: [30, 30],
      })
    } else {
      error.value = 'No ISAG polygons were returned by the API.'
    }
  } catch (exception) {
    console.error('Unable to load ISAG map:', exception)

    if (exception.response?.status === 401) {
      error.value =
        'Your session is invalid or expired. Please log in again.'
    } else if (exception.response?.data?.message) {
      error.value = exception.response.data.message
    } else {
      error.value =
        exception.message || 'Unable to load the ISAG map.'
    }
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  initializeMap()
})

onBeforeUnmount(() => {
  if (map) {
    map.remove()
    map = null
  }
})
</script>

<style scoped>
.map-wrapper {
  position: relative;
  width: 100%;
  height: 600px;
  overflow: hidden;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: #f3f4f6;
}

.isag-map {
  width: 100%;
  height: 100%;
  z-index: 1;
}

.map-message,
.map-error {
  position: absolute;
  top: 16px;
  left: 50%;
  z-index: 1000;
  transform: translateX(-50%);
  padding: 10px 16px;
  border-radius: 6px;
  background: white;
  box-shadow: 0 2px 8px rgb(0 0 0 / 20%);
}

.map-message {
  color: #166534;
}

.map-error {
  color: #b91c1c;
}

:deep(.isag-popup h3) {
  margin: 0 0 8px;
  color: #166534;
  font-size: 15px;
}

:deep(.isag-popup p) {
  margin: 4px 0;
  font-size: 12px;
}

:deep(.more-info-btn) {
  margin-top: 8px;
  padding: 6px 10px;
  border: none;
  border-radius: 4px;
  background: #166534;
  color: white;
  cursor: pointer;
}

:deep(.more-info-btn:hover) {
  background: #14532d;
}
</style>
