<template>
  <div class="map-wrapper">

    <div ref="mapContainer" class="application-map"></div>

    <div v-if="loading" class="map-message">
      Loading application polygons...
    </div>

    <div v-if="error" class="map-error">
      {{ error }}
    </div>

    <div v-if="!loading && warning" class="map-warning">
      {{ warning }}
    </div>

  </div>
</template>

<script setup>
import {
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch
} from 'vue'

import axios from 'axios'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

import { API_BASE_URL } from '../../../config'

// PROPS AND EVENTS
const props = defineProps({
  year: {
    type: [Number, String],
    default: null
  },
  applicationKeys: {
    type: Array,
    default: null
  }
})

const emit = defineEmits(['more-info'])

// MAP VARIABLES
const mapContainer = ref(null)
const loading = ref(true)
const error = ref('')
const warning = ref('')

let map = null
let cachedFeatures = null
let unavailableSources = []
let requestController = null

const parcelLayers = {}

// APPLICATION COLORS
const applicationColors = {
  ISAG: '#2563eb',
  CSAG: '#FF10F0',
  QUARRY: '#ef4444'
}

// POLYGON STYLE
const getPolygonStyle = (feature) => {
  const type = feature.properties?.application_type

  const color = applicationColors[type] || '#dc2626'

  return {
    color: color,
    fillColor: color,
    weight: 2,
    opacity: 1,
    fillOpacity: 0.45
  }
}

// POPUP INFORMATION
const createPopup = (properties) => {
  const container = document.createElement('div')

  container.className = 'application-popup'

  const title = document.createElement('h3')

  title.textContent = properties.name || 'Unnamed Application'

  title.style.fontWeight = 'bold'
  title.style.fontSize = '15px'
  title.style.marginBottom = '10px'
  title.style.color =
    applicationColors[properties.application_type] || '#333'

  container.appendChild(title)

  const fields = [
    ['Application Type', properties.application_type],
    ['MMDIS ID', properties.mmdis_id],
    ['Parcel Key', properties.parcel_key],
    ['Parcel Number', properties.parcel_no],

    [
      'GIS Area',
      properties.gis_area_ha != null
        ? `${properties.gis_area_ha} ha`
        : null
    ],

    [
      'Declared Area',
      properties.declared_area_sqm != null
        ? `${properties.declared_area_sqm} sqm`
        : null
    ],

    ['Province', properties.province],
    ['City/Municipality', properties.city_municipality],
    ['Barangay', properties.barangay],
    ['Sitio', properties.sitio],
    ...(properties.application_type === 'QUARRY'
      ? [['Lot No.', properties.lot_no], ['Survey No.', properties.survey_no]]
      : [['River', properties.river]]),
    ['Date Received', properties.date_received],
    ['Date Released', properties.date_released],
    ['Status', properties.status],
    ['Remarks', properties.remarks]
  ]

  fields.forEach(([label, value]) => {
    const row = document.createElement('div')

    row.style.marginBottom = '5px'

    const strong = document.createElement('strong')

    strong.textContent = `${label}: `

    row.appendChild(strong)

    row.appendChild(
      document.createTextNode(
        String(value ?? '—')
      )
    )

    container.appendChild(row)
  })

  // MORE INFO BUTTON
  const button = document.createElement('button')

  button.textContent = 'More Info'

  button.style.backgroundColor = '#166534'
  button.style.color = '#ffffff'
  button.style.padding = '8px 14px'
  button.style.borderRadius = '6px'
  button.style.marginTop = '12px'
  button.style.width = '100%'
  button.style.cursor = 'pointer'

  L.DomEvent.disableClickPropagation(button)

  button.addEventListener('click', () => {
    emit('more-info', properties)
  })

  container.appendChild(button)

  return container
}

// POLYGON EVENTS
const onEachFeature = (feature, layer) => {
  const properties = feature.properties || {}

  layer.bindPopup(
    createPopup(properties),
    {
      maxWidth: 350,
      maxHeight: 350
    }
  )

  layer.on({
    mouseover: (event) => {
      event.target.setStyle({
        weight: 4,
        fillOpacity: 0.75
      })

      event.target.bringToFront()
    },

    mouseout: (event) => {
      if (!event.target.isPopupOpen()) {
        event.target.setStyle(
          getPolygonStyle(feature)
        )
      }
    },

    popupopen: () => {
      layer.setStyle({
        color: '#dc2626',
        weight: 4,
        fillOpacity: 0.75
      })

      layer.bringToFront()
    },

    popupclose: () => {
      layer.setStyle(
        getPolygonStyle(feature)
      )
    }
  })
}

// INITIALIZE MAP
const initializeMap = () => {
  if (!mapContainer.value) return

  map = L.map(mapContainer.value, {
    zoomControl: true
  }).setView([8.35, 124.65], 9)

  L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
      attribution:
        '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }
  ).addTo(map)

  // CREATE INDIVIDUAL APPLICATION LAYERS
  Object.keys(applicationColors).forEach((type) => {
    parcelLayers[type] = L.geoJSON(null, {
      style: getPolygonStyle,
      onEachFeature: onEachFeature
    }).addTo(map)
  })

  addLegend()
}

// MAP LEGEND
const addLegend = () => {
  const legend = L.control({
    position: 'bottomright'
  })

  legend.onAdd = () => {
    const div = L.DomUtil.create('div')

    div.style.background = 'white'
    div.style.padding = '10px 14px'
    div.style.borderRadius = '6px'
    div.style.boxShadow = '0 1px 5px #0003'
    div.style.lineHeight = '24px'

    div.innerHTML = `
      <strong>Application Type</strong><br>

      <span style="
        display:inline-block;
        width:14px;
        height:14px;
        background:${applicationColors.ISAG};
        margin-right:6px;
      "></span> ISAG<br>

      <span style="
        display:inline-block;
        width:14px;
        height:14px;
        background:${applicationColors.CSAG};
        margin-right:6px;
      "></span> CSAG<br>

      <span style="
        display:inline-block;
        width:14px;
        height:14px;
        background:${applicationColors.QUARRY};
        margin-right:6px;
      "></span> QUARRY
    `

    return div
  }

  legend.addTo(map)
}

// Draw only polygons belonging to the dashboard's filtered applications.
// The category is included in the key because IDs can overlap between tables.
const renderFilteredPolygons = () => {
  if (!map || cachedFeatures === null) return

  const allowed = props.applicationKeys === null
    ? null : new Set(props.applicationKeys)

  const features = cachedFeatures.filter(feature => {
    const p = feature.properties || {}
    return allowed === null || allowed.has(`${p.application_type}:${p.mmdis_id}`)
  })

  Object.entries(parcelLayers).forEach(([type, layer]) => {
    layer.clearLayers()
    layer.addData({
      type: 'FeatureCollection',
      features: features.filter(f => f.properties?.application_type === type)
    })
  })

  const bounds = L.latLngBounds([])
  Object.values(parcelLayers).forEach(layer => {
    const layerBounds = layer.getBounds()
    if (layerBounds.isValid()) bounds.extend(layerBounds)
  })

  if (bounds.isValid()) {
    map.fitBounds(bounds, { padding: [25, 25], maxZoom: 15 })
  }

  warning.value = [
    unavailableSources.length ? `Polygon sources not available: ${unavailableSources.join(', ')}` : '',
    features.length ? '' : 'No mapped polygons match the selected filters.'
  ].filter(Boolean).join(' ')
}

// LOAD ALL APPLICATION POLYGONS
const loadApplicationPolygons = async () => {
  if (!map) return

  requestController?.abort()

  const controller = new AbortController()

  requestController = controller

  loading.value = true
  error.value = ''
  warning.value = ''
  cachedFeatures = null

  // Clear polygons from the previous year
  Object.values(parcelLayers).forEach((layer) => {
    layer.clearLayers()
  })

  try {
    // Match the token storage key in your existing ISAGMap.vue
    const token = localStorage.getItem('token')

    const headers = {
      Accept: 'application/json'
    }

    if (token) {
      headers.Authorization = `Bearer ${token}`
    }

    const params = {}

    if (props.year) {
      params.year = props.year
    }

    const response = await axios.get(
      `${API_BASE_URL}/api/application-map`,
      {
        headers,
        params,
        signal: controller.signal
      }
    )

    if (controller.signal.aborted || !map) return

    const geojson = response.data

    if (geojson?.type !== 'FeatureCollection') {
      throw new Error('Invalid GeoJSON response')
    }

    cachedFeatures = geojson.features || []
    unavailableSources = geojson.metadata?.unavailable_sources || []
    renderFilteredPolygons()

    console.log(
      'Application map metadata:',
      geojson.metadata
    )

  } catch (err) {
    if (controller.signal.aborted) return

    console.error(
      'Error loading application polygons:',
      err
    )

    if (err.response?.status === 401) {
      error.value =
        'Unauthorized. Please check your login session.'
    } else {
      error.value =
        'Unable to load application polygons.'
    }

  } finally {
    if (requestController === controller) {
      loading.value = false
    }
  }
}

// WATCH RELEASED YEAR DROPDOWN
watch(
  () => props.year,
  () => {
    loadApplicationPolygons()
  }
)

// Filter changes use cached GeoJSON, without requesting a new API response.
watch(() => props.applicationKeys, renderFilteredPolygons)

// INITIAL LOAD
onMounted(async () => {
  await nextTick()

  initializeMap()

  if (map) {
    map.invalidateSize()
  }

  loadApplicationPolygons()
})

// CLEANUP
onBeforeUnmount(() => {
  requestController?.abort()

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
  height: 100%;
  min-height: 300px;
  overflow: hidden;
  border-radius: 8px;
  isolation: isolate;
}

.application-map {
  width: 100%;
  height: 100%;
  z-index: 1;
}

.map-message,
.map-error,
.map-warning {
  position: absolute;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  padding: 10px 18px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  max-width: 80%;
  text-align: center;
}

.map-message {
  background: #ffffff;
  color: #166534;
  pointer-events: none;
}

.map-error {
  background: #fee2e2;
  color: #b91c1c;
}

.map-warning {
  background: #fef3c7;
  color: #92400e;
}
</style>