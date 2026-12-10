<template>
  <div class="flex h-2">
    <Header />
    <UserBtn />
  </div>

  <div class="background-container flex justify-center items-center">
    <div class="w-full max-w-7xl px-6">
      


      <!-- Section Buttons -->
      <div class="flex flex-row justify-center items-center gap-10 p-5">
        <!-- Monitoring and Technical Services Section -->
        <button
          class="flex flex-col justify-center items-center text-center gap-3 text-xl font-medium rounded-lg h-60 w-72 text-white bg-green-800 hover:bg-green-700 hover:scale-105 hover:shadow-xl transition-all duration-300 ease-in-out"
          @click="navigateToMTSS"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-14 w-14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M3 3v18h18V3H3zm3 14h12M6 10h12M6 6h12"/>
          </svg>
          <span>Monitoring and Technical Services Section</span>
        </button>

        <!-- Mining Tenement Evaluation Section -->
        <button
          class="flex flex-col justify-center items-center text-center gap-3 text-xl font-medium rounded-lg h-60 w-72 text-white bg-green-800 hover:bg-green-700 hover:scale-105 hover:shadow-xl transition-all duration-300 ease-in-out"
          @click="navigateToMTES"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-14 w-14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M9 12l2 2l4-4m1-5H8a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V6a2 2 0 00-2-2z"/>
          </svg>
          <span>Mining Tenement Evaluation Section</span>
        </button>

        <!-- Mineral Lands Survey Section -->
        <button
          class="flex flex-col justify-center items-center text-center gap-3 text-xl font-medium rounded-lg h-60 w-72 text-white bg-green-800 hover:bg-green-700 hover:scale-105 hover:shadow-xl transition-all duration-300 ease-in-out"
          @click="navigateToMLSS"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M3 6l9 6l9-6M3 6v12h18V6M3 18l9-6l9 6"/>
          </svg>
          <span>Mineral Lands Survey Section</span>
        </button>
      </div>
            <!-- Global Search -->
      <div class="mb-10 flex justify-center">
        <div class="w-full max-w-4xl">
          <div class="flex items-center">
            <div class="rounded-l-lg bg-blue-100 px-4 py-4 pointer-events-none">
              <svg class="w-6 h-6 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
              </svg>
            </div>

            <input
              v-model="searchQuery"
              type="search"
              class="block w-full p-4 text-sm text-gray-900 border border-gray-300 rounded-r-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Search name/company or location (province, city, barangay, sitio) across MTES, MTSS, and MLSS..."
            />
          </div>

          <div v-if="searchQuery.trim()" class="mt-3 bg-white rounded-xl shadow-lg border max-h-96 overflow-y-auto">
            <div v-if="filteredResults.length === 0" class="p-4 text-gray-600">
              No matching results found.
            </div>

            <button
              v-for="(item, index) in filteredResults"
              :key="index"
              @click="openSearchResult(item)"
              class="w-full text-left px-4 py-3 border-b last:border-b-0 hover:bg-amber-100 transition"
            >
              <div class="font-semibold text-green-800">
                {{ item.name }}
              </div>
              <div class="text-sm text-gray-600">
                {{ item.section }} · {{ item.module }}
              </div>
              <div v-if="item.extra" class="text-xs text-gray-500">
                {{ item.extra }}
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>



<script>
import Header from '../../components/header.vue'
import UserBtn from '../../components/user-dbbtn.vue'
import axios from 'axios'
import { API_BASE_URL } from '../../config'

export default {
  components: { Header, UserBtn},

  data() {
    return {
      searchQuery: '',
      details: [],
      csag: [],
      isag: [],
      quarry: [],
      moep: [],

      ostc: [],
      wpm: [],
      mbm: [],
      investigation: [],
      dmpf: [],
      pcmrb: [],
    }
  },

  computed: {
    filteredResults() {
      const query = this.searchQuery.trim().toLowerCase()

      if (!query) return []

      /*
      |--------------------------------------------------------------------------
      | SPLIT SEARCH INTO WORDS
      |--------------------------------------------------------------------------
      | Examples:
      | "Carmen Cagayan"
      | "Tagoloan Misamis"
      | "Upper Puerto"
      */

      const searchTerms = query
        .split(/\s+/)
        .filter(Boolean)

      /*
      |--------------------------------------------------------------------------
      | ALL POSSIBLE LOCATION FIELDS
      |--------------------------------------------------------------------------
      | Undefined fields are safe.
      |--------------------------------------------------------------------------
      */

      const getLocationValues = (item = {}) => [
        // Sitio / Purok
        item.sitio,
        item.sitio_purok,
        item.purok,

        // Barangay
        item.barangay,
        item.brgy,

        // City / Municipality
        item.city_municipality,
        item.cityMunicipality,
        item.city,
        item.municipality,

        // Province
        item.province,
        item.province_huc,

        // MTES additional locations
        item.sitio1,
        item.sitio_purok1,
        item.purok1,
        item.barangay1,
        item.brgy1,
        item.city1,
        item.city_municipality1,
        item.municipality1,
        item.province1,

        item.sitio2,
        item.sitio_purok2,
        item.purok2,
        item.barangay2,
        item.brgy2,
        item.city2,
        item.city_municipality2,
        item.municipality2,
        item.province2,

        item.sitio3,
        item.sitio_purok3,
        item.purok3,
        item.barangay3,
        item.brgy3,
        item.city3,
        item.city_municipality3,
        item.municipality3,
        item.province3,

        // Full/free-text address
        item.address,
        item.location,
        item.location_address
      ]

      /*
      |--------------------------------------------------------------------------
      | SEARCH HELPER
      |--------------------------------------------------------------------------
      */

      const matchesSearch = (values = []) => {
        const searchableText = values
          .filter(
            value =>
              value !== null &&
              value !== undefined &&
              value !== ''
          )
          .map(value =>
            String(value)
              .trim()
              .toLowerCase()
          )
          .join(' ')

        return searchTerms.every(term =>
          searchableText.includes(term)
        )
      }

      /*
      |--------------------------------------------------------------------------
      | LOCATION DISPLAY
      |--------------------------------------------------------------------------
      */

      const getLocationText = (item = {}) => {
        const values = getLocationValues(item)
          .filter(
            value =>
              value !== null &&
              value !== undefined &&
              String(value).trim() !== ''
          )
          .map(value =>
            String(value).trim()
          )

        // Remove duplicated values
        return [...new Set(values)].join(', ')
      }


      /*
      |--------------------------------------------------------------------------
      | MTES
      |--------------------------------------------------------------------------
      */

      const mtesResults = this.details
        .filter(item =>
          matchesSearch([
            item.tenement_name,
            item.authorized_rep,
            item.tenement_number,

            ...getLocationValues(item)
          ])
        )
        .map(item => ({
          section: 'MTES',

          module:
            String(item.application || '')
              .toUpperCase(),

          name:
            item.tenement_name ||
            item.authorized_rep ||
            'Unnamed Record',

          extra: [
            item.tenement_number,
            getLocationText(item)
          ]
            .filter(Boolean)
            .join(' — '),

          route: '/mmd/mtes'
        }))


      /*
      |--------------------------------------------------------------------------
      | MLSS - CSAG
      |--------------------------------------------------------------------------
      */

      const mlssCsag = this.csag
        .filter(item =>
          matchesSearch([
            item.name,

            ...getLocationValues(item)
          ])
        )
        .map(item => ({
          section: 'MLSS',
          module: 'CSAG',

          name:
            item.name ||
            'Unnamed Record',

          extra:
            getLocationText(item),

          route:
            '/mlss/CSAG'
        }))


      /*
      |--------------------------------------------------------------------------
      | MLSS - ISAG
      |--------------------------------------------------------------------------
      */

      const mlssIsag = this.isag
        .filter(item =>
          matchesSearch([
            item.name,

            ...getLocationValues(item)
          ])
        )
        .map(item => ({
          section: 'MLSS',
          module: 'ISAG',

          name:
            item.name ||
            'Unnamed Record',

          extra:
            getLocationText(item),

          route:
            '/mlss/ISAG'
        }))


      /*
      |--------------------------------------------------------------------------
      | MLSS - MQUARRY
      |--------------------------------------------------------------------------
      */

      const mlssQuarry = this.quarry
        .filter(item =>
          matchesSearch([
            item.name,

            ...getLocationValues(item)
          ])
        )
        .map(item => ({
          section: 'MLSS',
          module: 'MQUARRY',

          name:
            item.name ||
            'Unnamed Record',

          extra:
            getLocationText(item),

          route:
            '/mlss/MQUARRY'
        }))


      /*
      |--------------------------------------------------------------------------
      | MLSS - MOEP
      |--------------------------------------------------------------------------
      */

      const mlssMoep = this.moep
        .filter(item =>
          matchesSearch([
            item.applicant,
            item.moep_no,
            item.permit_no,

            ...getLocationValues(item)
          ])
        )
        .map(item => ({
          section: 'MLSS',
          module: 'MOEP Validation',

          name:
            item.applicant ||
            'Unnamed Record',

          extra: [
            item.moep_no,
            item.permit_no,
            getLocationText(item)
          ]
            .filter(Boolean)
            .join(' | '),

          route:
            '/mlss/MOEPV'
        }))


      /*
      |--------------------------------------------------------------------------
      | MTSS - OSTC
      |--------------------------------------------------------------------------
      */

      const mtssOstc = this.ostc
        .filter(item =>
          matchesSearch([
            item.client,
            item.certification_no,
            item.kind_of_sample,

            ...getLocationValues(item)
          ])
        )
        .map(item => ({
          section: 'MTSS',
          module: 'OSTC',

          name:
            item.client ||
            'Unnamed Record',

          extra: [
            item.certification_no,
            item.kind_of_sample,
            getLocationText(item)
          ]
            .filter(Boolean)
            .join(' | '),

          route:
            '/mtss/ostc'
        }))


      /*
      |--------------------------------------------------------------------------
      | MTSS - WPM
      |--------------------------------------------------------------------------
      */

      const mtssWpm = this.wpm
        .filter(item =>
          matchesSearch([
            item.text_field,
            item.month,

            ...getLocationValues(item)
          ])
        )
        .map(item => ({
          section: 'MTSS',
          module: 'WPM',

          name:
            item.text_field ||
            'Unnamed Record',

          extra: [
            item.month,
            getLocationText(item)
          ]
            .filter(Boolean)
            .join(' | '),

          route:
            '/mtss/wpm'
        }))


      /*
      |--------------------------------------------------------------------------
      | MTSS - MINAHANG BAYAN
      |--------------------------------------------------------------------------
      */

      const mtssMbm = this.mbm
        .filter(item =>
          matchesSearch([
            item.petitioner,

            ...getLocationValues(item)
          ])
        )
        .map(item => ({
          section: 'MTSS',
          module: 'Minahang Bayan Monitoring',

          name:
            item.petitioner ||
            'Unnamed Record',

          extra:
            getLocationText(item),

          route:
            '/mtss/mbm'
        }))


      /*
      |--------------------------------------------------------------------------
      | MTSS - INVESTIGATION
      |--------------------------------------------------------------------------
      */

      const mtssInvestigation = this.investigation
        .filter(item =>
          matchesSearch([
            item.complainant,
            item.text_field,

            ...getLocationValues(item)
          ])
        )
        .map(item => ({
          section: 'MTSS',
          module: 'Investigation',

          name:
            item.complainant ||
            item.text_field ||
            'Unnamed Record',

          extra: [
            item.text_field,
            getLocationText(item)
          ]
            .filter(Boolean)
            .join(' | '),

          route:
            '/mtss/investigation'
        }))


      /*
      |--------------------------------------------------------------------------
      | MTSS - DMPF
      |--------------------------------------------------------------------------
      */

      const mtssDmpf = this.dmpf
        .filter(item =>
          matchesSearch([
            item.dmpf_endorsed,
            item.month,

            ...getLocationValues(item)
          ])
        )
        .map(item => ({
          section: 'MTSS',
          module: 'DMPF',

          name:
            item.dmpf_endorsed ||
            'Unnamed Record',

          extra: [
            item.month,
            getLocationText(item)
          ]
            .filter(Boolean)
            .join(' | '),

          route:
            '/mtss/dmpf'
        }))


      /*
      |--------------------------------------------------------------------------
      | MTSS - PCMRB
      |--------------------------------------------------------------------------
      */

      const mtssPcmrb = this.pcmrb
        .filter(item =>
          matchesSearch([
            item.meetings_conducted,
            item.province_huc,

            ...getLocationValues(item)
          ])
        )
        .map(item => ({
          section: 'MTSS',
          module: 'PCMRB',

          name:
            item.meetings_conducted ||
            'Unnamed Record',

          extra:
            getLocationText(item),

          route:
            '/mtss/pcmrb'
        }))


      /*
      |--------------------------------------------------------------------------
      | ALL RESULTS
      |--------------------------------------------------------------------------
      */

      return [
        ...mtesResults,

        ...mtssOstc,
        ...mtssWpm,
        ...mtssMbm,
        ...mtssInvestigation,
        ...mtssDmpf,
        ...mtssPcmrb,

        ...mlssCsag,
        ...mlssIsag,
        ...mlssQuarry,
        ...mlssMoep
      ]
    }
  },

  methods: {
    navigateToMTSS() {
      window.location.href = 'mmd/mtss'
    },
    navigateToMTES() {
      window.location.href = 'mmd/mtes'
    },
    navigateToMLSS() {
      window.location.href = 'mmd/mlss'
    },

    openSearchResult(item) {
      if (!item?.route) return
      window.location.href = item.route
    },

    fetchDetails() {
      axios.get(`${API_BASE_URL}/get_details`)
        .then(response => {
          this.details = response.data || []
        })
        .catch(error => {
          console.error('Error fetching MTES details:', error)
        })
    },

    fetchData(endpoint, variable) {
      axios.get(`${API_BASE_URL}/api/${endpoint}`)
        .then(response => {
          this[variable] = response.data || []
        })
        .catch(error => {
          console.error(`Error fetching ${endpoint}:`, error)
        })
    }
  },

    mounted() {
      this.fetchDetails()
      this.fetchData('csag', 'csag')
      this.fetchData('isag', 'isag')
      this.fetchData('quarry', 'quarry')
      this.fetchData('MOEP', 'moep')

      this.fetchData('MonitoringOSTC', 'ostc')
      this.fetchData('MonitoringWPM', 'wpm')
      this.fetchData('MonitoringMB', 'mbm')
      this.fetchData('MonitoringInvestigation', 'investigation')
      this.fetchData('MonitoringDMPF', 'dmpf')
      this.fetchData('MonitoringPCMRB', 'pcmrb')
    }
}
</script>

<style>
.background-container {
  background-image: url('/src/assets/bg-img.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  min-height: 100vh;
}
</style>