<!-- MLSS DASHBOARD -->
<template>
  <div>
    <!-- Header and User Button Section -->
    <div class="flex">
      <Header />
      <UserBtn />
    </div>

    <!-- Unified dashboard filters -->
    <div class="mx-4 mt-5 rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <button type="button" @click="showDashboardFilters = !showDashboardFilters"
          :aria-expanded="showDashboardFilters" aria-controls="dashboard-filters"
          class="rounded-lg bg-green-800 px-4 py-2 font-medium text-white hover:bg-green-700">
          Dashboard Filters ({{ activeFilterCount }}) {{ showDashboardFilters ? '▲' : '▼' }}
        </button>
        <button type="button" @click="resetDashboardFilters"
          class="rounded-lg border border-gray-300 px-3 py-2 text-sm hover:bg-gray-100">
          Reset Filters
        </button>
      </div>
      <p v-if="ascLoading > 0" class="mt-2 text-sm text-gray-600">Loading application records…</p>
      <p v-if="ascLoadErrors.length" class="mt-2 text-sm text-red-700">
        Could not load {{ ascLoadErrors.join(', ') }} records. Results may be incomplete.
      </p>
      <div v-show="showDashboardFilters" id="dashboard-filters"
        class="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <fieldset v-for="group in dashboardFilterGroups" :key="group.key"
          class="min-w-0 rounded-lg border border-gray-200 p-3">
          <legend class="px-1 text-sm font-semibold text-gray-700">{{ group.label }}</legend>
          <div class="max-h-44 overflow-y-auto space-y-2 text-sm">
            <label class="flex items-center gap-2 cursor-pointer font-medium">
              <input type="checkbox" :checked="dashboardFilters[group.key].length === 0"
                @change="dashboardFilters[group.key] = []" /> All
            </label>
            <label v-for="option in group.options" :key="option"
              class="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" :value="option" v-model="dashboardFilters[group.key]" class="mt-1" />
              <span v-if="group.key === 'types'" class="mt-1 inline-block h-3 w-3 shrink-0 rounded-sm"
                :style="{ backgroundColor: applicationColors[option] }"></span>
              <span class="break-words">{{ option }}</span>
            </label>
            <p v-if="!group.options.length" class="text-gray-500">No options available</p>
          </div>
        </fieldset>
      </div>
      <p v-if="dashboardFilters.rivers.length" class="mt-2 text-xs text-gray-600">
        River filters apply to ISAG and CSAG only; quarry records do not have a river field.
      </p>
    </div>

    <!-- Map and Chart Dashboard Section -->
    <div
      class="dashboard-grid"
      style="display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 16px; margin: 20px 16px 0; align-items: stretch;"
    >
      <!-- LEFT: ISAG polygon map -->
      <div
        class="dashboard-map bg-white rounded-lg shadow-md p-3"
        style="display: flex; flex-direction: column; min-width: 0; height: 640px; box-sizing: border-box; overflow: hidden;"
      >
        <h2 class="text-lg font-semibold text-green-800 mb-3">
          Area Status Clearance – Application Map
        </h2>
        <div class="dashboard-map-body" style="flex: 1; min-height: 0; min-width: 0; position: relative; isolation: isolate;">
          <ApplicationMap
              :application-keys="filteredApplicationKeys"
              @more-info="openApplicationDetails"
          />
        </div>
      </div>

      <!-- RIGHT: two stacked charts -->
      <div
        class="dashboard-charts"
        style="display: grid; grid-template-rows: repeat(2, minmax(0, 1fr)); gap: 16px; min-width: 0; height: 640px;"
      >
        <div class="dashboard-chart bg-white rounded-lg shadow-md p-3" style="display: flex; align-items: center; justify-content: center; min-width: 0; min-height: 0; overflow: hidden;">
          <MonthBarChart :monthlyTotals="combinedMonthlyTotals" />
        </div>
        <div class="dashboard-chart bg-white rounded-lg shadow-md p-3" style="display: flex; align-items: center; justify-content: center; min-width: 0; min-height: 0; overflow: hidden;">
          <PieChart
            :key="pieChartKey"
            :provinceData="combinedProvinceData"
          />
        </div>
      </div>
    </div>
    <!-- Display the overall total sum -->
    <div class="flex bg-white justify-between items-start px-4 py-3">
      <div>
        <h2 class="text-xl font-semibold">
          {{ overallTotalSum }} released Area Status Clearance applications
          {{ activeFilterCount ? 'matching the selected filters' : 'for all years' }}.
        </h2>

        <div class="flex flex-wrap gap-3 mt-3 text-sm font-medium">
          <span class="bg-pink-100 text-pink-700 px-3 py-1 rounded-lg">
            CSAG: {{ csagTotalSum }}
          </span>
          <span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-lg">
            ISAG: {{ isagTotalSum }}
          </span>
          <span class="bg-red-100 text-red-700 px-3 py-1 rounded-lg">
            QUARRY: {{ quarryTotalSum }}
          </span>
        </div>
      </div>

      <pdf />
    </div>

    <div class="mt-8">
      <!-- Interactive Buttons and Dropdowns Section -->
      
        <div class="w-full max-w-3xl mb-8">
          <div class="flex items-center">
            <div class="rounded-l-lg bg-blue-100 px-3 py-4 pointer-events-none">
              <svg class="w-5 h-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
              </svg>
            </div>
            <input
              v-model="searchQuery"
              type="search"
              class="block w-full p-4 text-sm text-gray-900 border border-gray-300 rounded-r-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Search company/client name across CSAG, ISAG, MQUARRY, and MOEP Validation..."
            />
          </div>

          <div v-if="searchQuery.trim()" class="mt-4 bg-gray-50 border rounded-lg shadow-sm max-h-96 overflow-y-auto">
            <div v-if="filteredApplications.length === 0" class="p-4 text-gray-600 text-sm">
              No matching applications found.
            </div>

            <div v-else class="divide-y">
              <button
                v-for="(item, index) in filteredApplications"
                :key="index"
                @click="navigateTo(item.route)"
                class="w-full text-left px-4 py-3 hover:bg-amber-100 transition"
              >
                <div class="font-semibold text-green-800">{{ item.name }}</div>
                <div class="text-sm text-gray-600">{{ item.section }}</div>
                <div v-if="item.extra" class="text-xs text-gray-500">{{ item.extra }}</div>
              </button>
            </div>
          </div>
        </div>
      
      <div class="flex flex-col relative bg-white items-center p-8 mt-4 w-full">
  
        <div class="w-full flex justify-center mb-8">
          <button
            @click="!isCrossViewer && goToViewerRequests()"
            :disabled="isCrossViewer"
            class="bg-green-800 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg shadow disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Viewer Access Requests
          </button>
        </div>



        <div class="grid grid-cols-2 gap-8">
          <!-- Area Status Clearance Dropdown -->
          <div>
            <button
              @click="toggleDropdown('isDropdownASC')"
              class="flex items-center justify-center w-64 gap-4 text-lg mb-4 p-3 rounded-xl bg-amber-400 hover:bg-amber-100"
              :aria-expanded="isDropdownASC.toString()"
              aria-controls="area-status-dropdown"
            >
              Area Status Clearance
              <img class="w-4" src="../../assets/icons/drop-down.png" alt="dropdown-icon">
            </button>
            <div
              v-if="isDropdownASC"
              id="area-status-dropdown"
              class="mt-2 w-64 rounded-lg bg-amber-400 shadow-lg"
            >
              <button
                v-for="item in areaStatusItems"
                :key="item.case"
                type="button"
                :disabled="isCrossViewer"
                class="block w-full text-left px-4 py-2 text-sm text-gray-700
                      hover:bg-amber-100 disabled:opacity-50
                      disabled:cursor-not-allowed"
                @click="openASC(item.case)"
              >
                {{ item.label }}
              </button>
            </div>
          </div>

          <!-- Database Dropdown -->
          <div>
            <button
              @click="toggleDropdown('isDropdownDatabase')"
              class="flex justify-center items-center w-64 gap-4 text-lg mb-4 p-3 rounded-xl bg-amber-400 hover:bg-amber-100"
              :aria-expanded="isDropdownDatabase.toString()"
              aria-controls="database-dropdown"
            >
              Database
              <img class="w-4" src="../../assets/icons/drop-down.png" alt="dropdown-icon">
            </button>
            <div v-if="isDropdownDatabase" id="database-dropdown" class="mt-2 w-64 bg-amber-400 rounded-lg shadow-lg text-left">
              <a @click="MOEPValidation" class="block px-4 py-2 text-sm text-gray-700 hover:bg-amber-100">MOEP Validation</a>
              <a @click="MiningTenementMaps" class="block px-4 py-2 text-sm text-gray-700 hover:bg-amber-100">Mining Tenement Maps</a>

              <!-- New Dropdown under Area Status Clearance -->
              <div>
                <button
                  @click="toggleDropdown('isDropdownASCNew')"
                  class="flex justify-between items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  :aria-expanded="isDropdownASCNew.toString()"
                  aria-controls="area-status-new-dropdown"
                >
                  Area Status Clearance
                  <img class="w-4" src="../../assets/icons/drop-down.png" alt="dropdown-icon">
                </button>
                <div v-if="isDropdownASCNew" id="area-status-new-dropdown" class="mt-2 w-64 rounded-lg z-10 bg-amber-400 shadow-lg">
                  <a
                    @click="navigateTo('/mlss/CSAG')"
                    class="block px-4 py-2 text-sm text-gray-700 hover:bg-amber-100"
                  >
                    CSAG
                  </a>
                  <a
                    @click="navigateTo('/mlss/ISAG')"
                    class="block px-4 py-2 text-sm text-gray-700 hover:bg-amber-100"
                  >
                    ISAG
                  </a>
                  <a
                    @click="navigateTo('/mlss/MQUARRY')"
                    class="block px-4 py-2 text-sm text-gray-700 hover:bg-amber-100"
                  >
                    MQUARRY
                  </a>
                </div>
              </div>
              <!-- End of New Dropdown -->
            </div>
          </div>
        </div>


      </div>
    </div>

    <ASCForm
      v-if="showASCModal"
      :case-type="selectedCaseType"
      @close="closeASCModal"
    />
  </div>
</template>

<script>
import Header from '../../components/header.vue';
import UserBtn from '../../components/user-dbbtn.vue';
import MonthBarChart from '../../components/bymonth-barchart.vue';
import PieChart from '../../components/byprovince-piechart.vue';
import pdf from '../../components/MLSS/pdf-generator-btn.vue';
import axios from 'axios';
import router from '../../router';
import { API_BASE_URL } from '../../config'
import ASCForm from "./ASC/ASCForm.vue";
import ApplicationMap from "./maps/ApplicationMap.vue";

export default {
components: {
    ASCForm,
    ApplicationMap,
    Header,
    UserBtn,
    MonthBarChart,
    PieChart,
    pdf
},
  data() {
    return {
      isDropdownASC: false,
      isDropdownDatabase: false,
      showDashboardFilters: true,
      dashboardFilters: {
        years: [], types: [], provinces: [], cities: [], rivers: []
      },
      applicationColors: { ISAG: '#2563eb', CSAG: '#FF10F0', QUARRY: '#ef4444' },
      ascLoading: 3,
      ascLoadErrors: [],
      searchQuery: '',
      isDropdownASCNew: false,
      showASCModal: false,
      selectedCaseType: "",
      areaStatusItems: [
        {
          case: "C1",
          label: "C1: New No Conflict"
        },
        {
          case: "C2",
          label: "C2: Amendment"
        },
        {
          case: "C3_1_CSAG",
          label: "C3.1: CSAG Expansion"
        },
        {
          case: "C3_1_QUARRY",
          label: "C3.1: Quarry Expansion"
        },
        {
          case: "C3_2",
          label: "C3.2: Reduction"
        },
        {
          case: "C4",
          label: "C4: Downgrade/Upgrade"
        },
        {
          case: "C5",
          label: "C5: Change Name"
        },
        {
          case: "C6",
          label: "C6: Change Barangay Location"
        },
        {
          case: "C7",
          label: "C7: Within No-Go-Zone SAFDZ/ARC"
        },
        {
          case: "C8",
          label: "C8: Conflict Denied"
        },
        {
          case: "C9",
          label: "C9: Not Conforming Along River"
        },
        {
          case: "C10",
          label: "C10: Inconsistent Tie Line"
        },
        {
          case: "C11",
          label: "C11: Verify Correct Form Name"
        }
      ],
      areaStatusNewItems: [
        { label: 'CSAG', route: '/mlss/CSAG' },
        { label: 'ISAG', route: '/mlss/ISAG' },
        { label: 'MQUARRY', route: '/mlss/MQUARRY' },
      ],
      csag: [],
      isag: [],
      quarry: [],
      moep: [],
      

    };
  },
  computed: {
    // Each application has a category-specific ID; IDs may overlap across tables.
    releasedAscRecords() {
      return [
        ...this.isag.map(item => ({ ...item, application_type: 'ISAG' })),
        ...this.csag.map(item => ({ ...item, application_type: 'CSAG' })),
        ...this.quarry.map(item => ({ ...item, application_type: 'QUARRY' }))
      ].filter(item => item.released && !isNaN(new Date(item.released).getTime()));
    },
    dashboardFilterGroups() {
      const records = this.releasedAscRecords;
      const distinct = values => [...new Set(values.filter(Boolean))]
        .sort((a, b) => a.localeCompare(b));
      return [
        { key: 'years', label: 'Released Year', options: distinct(records.map(item =>
            String(new Date(item.released).getFullYear()))).sort((a, b) => Number(b) - Number(a)) },
        { key: 'types', label: 'Application Type', options: ['ISAG', 'CSAG', 'QUARRY'] },
        { key: 'provinces', label: 'Province', options: distinct(records.map(item => this.filterText(item.province))) },
        { key: 'cities', label: 'City/Municipality', options: distinct(records.map(item => this.filterText(item.city_municipality))) },
        { key: 'rivers', label: 'River', options: distinct(records.filter(item => item.application_type !== 'QUARRY')
            .map(item => this.filterText(item.river))) }
      ];
    },
    activeFilterCount() {
      return Object.values(this.dashboardFilters).reduce((sum, values) => sum + values.length, 0);
    },
    filteredAscRecords() {
      const f = this.dashboardFilters;
      const matches = (selected, value) => !selected.length || selected.includes(value);
      return this.releasedAscRecords.filter(item =>
        matches(f.years, String(new Date(item.released).getFullYear())) &&
        matches(f.types, item.application_type) &&
        matches(f.provinces, this.filterText(item.province)) &&
        matches(f.cities, this.filterText(item.city_municipality)) &&
        (!f.rivers.length || (item.application_type !== 'QUARRY' &&
          matches(f.rivers, this.filterText(item.river))))
      );
    },
    filteredApplicationKeys() {
      return this.filteredAscRecords.filter(item => item.id != null)
        .map(item => `${item.application_type}:${item.id}`);
    },
    isCrossViewer() {
      const own = (localStorage.getItem('section') || '').toLowerCase()
      const allowed = JSON.parse(localStorage.getItem('allowed_sections') || '[]')
      return allowed.includes('mlss') && own !== 'mlss'
    },

    filteredApplications() {
      const query = this.searchQuery
        .trim()
        .toLowerCase()

      if (!query) return []

      /*
      |--------------------------------------------------------------------------
      | SEARCH TERMS
      |--------------------------------------------------------------------------
      | Splitting the query allows searches such as:
      |
      |   Carmen Cagayan
      |   Opol Misamis
      |   Tagoloan Baluarte
      |--------------------------------------------------------------------------
      */

      const searchTerms = query
        .split(/\s+/)
        .filter(Boolean)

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
              value !== undefined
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
      | LOCATION DISPLAY HELPER
      |--------------------------------------------------------------------------
      */

      const getLocation = (item) => {
        const sitio =
          item.sitio ||
          item.sitio_purok ||
          ''

        const barangay =
          item.barangay ||
          item.brgy ||
          ''

        const city =
          item.city_municipality ||
          item.cityMunicipality ||
          item.city ||
          item.municipality ||
          ''

        const province =
          item.province ||
          ''

        return [
          sitio,
          barangay,
          city,
          province
        ]
          .filter(value => value)
          .join(', ')
      }

      /*
      |--------------------------------------------------------------------------
      | CSAG
      |--------------------------------------------------------------------------
      */

      const csagMatches = this.csag
        .filter(item =>
          matchesSearch([
            item.name,

            // LOCATION
            item.sitio,
            item.sitio_purok,
            item.barangay,
            item.brgy,
            item.city_municipality,
            item.cityMunicipality,
            item.city,
            item.municipality,
            item.province
          ])
        )
        .map(item => ({
          section: 'CSAG',

          name:
            item.name ||
            'Unnamed Record',

          route:
            '/mlss/CSAG',

          extra:
            getLocation(item)
        }))

      /*
      |--------------------------------------------------------------------------
      | ISAG
      |--------------------------------------------------------------------------
      */

      const isagMatches = this.isag
        .filter(item =>
          matchesSearch([
            item.name,

            // LOCATION
            item.sitio,
            item.sitio_purok,
            item.barangay,
            item.brgy,
            item.city_municipality,
            item.cityMunicipality,
            item.city,
            item.municipality,
            item.province
          ])
        )
        .map(item => ({
          section: 'ISAG',

          name:
            item.name ||
            'Unnamed Record',

          route:
            '/mlss/ISAG',

          extra:
            getLocation(item)
        }))

      /*
      |--------------------------------------------------------------------------
      | MQUARRY
      |--------------------------------------------------------------------------
      */

      const quarryMatches = this.quarry
        .filter(item =>
          matchesSearch([
            item.name,

            // LOCATION
            item.sitio,
            item.sitio_purok,
            item.barangay,
            item.brgy,
            item.city_municipality,
            item.cityMunicipality,
            item.city,
            item.municipality,
            item.province
          ])
        )
        .map(item => ({
          section:
            'MQUARRY',

          name:
            item.name ||
            'Unnamed Record',

          route:
            '/mlss/MQUARRY',

          extra:
            getLocation(item)
        }))

      /*
      |--------------------------------------------------------------------------
      | MOEP VALIDATION
      |--------------------------------------------------------------------------
      */

      const moepMatches = this.moep
        .filter(item =>
          matchesSearch([
            item.applicant,
            item.moep_no,
            item.permit_no,

            // LOCATION
            item.sitio,
            item.sitio_purok,
            item.barangay,
            item.brgy,
            item.city_municipality,
            item.cityMunicipality,
            item.city,
            item.municipality,
            item.province
          ])
        )
        .map(item => {

          const permitInfo = [
            item.moep_no,
            item.permit_no
          ]
            .filter(Boolean)
            .join(' | ')

          const location =
            getLocation(item)

          return {
            section:
              'MOEP Validation',

            name:
              item.applicant ||
              'Unnamed Record',

            route:
              '/mlss/MOEPV',

            extra: [
              permitInfo,
              location
            ]
              .filter(Boolean)
              .join(' — ')
          }
        })

      /*
      |--------------------------------------------------------------------------
      | COMBINE RESULTS
      |--------------------------------------------------------------------------
      */

      return [
        ...csagMatches,
        ...isagMatches,
        ...quarryMatches,
        ...moepMatches
      ]
    },

    csagTotals() {
      return this.calculateTotals(this.filteredAscRecords.filter(item => item.application_type === 'CSAG'));
    },
    csagTotalSum() {
      return this.csagTotals.totalSum;
    },
    csagMonthlyTotals() {
      return this.csagTotals.monthlyData;
    },
    csagProvinceData() {
      return this.csagTotals.provinceTotals;
    },

    isagTotals() {
      return this.calculateTotals(this.filteredAscRecords.filter(item => item.application_type === 'ISAG'));
    },
    isagTotalSum() {
      return this.isagTotals.totalSum;
    },
    isagMonthlyTotals() {
      return this.isagTotals.monthlyData;
    },
    isagProvinceData() {
      return this.isagTotals.provinceTotals;
    },

    quarryTotals() {
      return this.calculateTotals(this.filteredAscRecords.filter(item => item.application_type === 'QUARRY'));
    },
    quarryTotalSum() {
      return this.quarryTotals.totalSum;
    },
    quarryMonthlyTotals() {
      return this.quarryTotals.monthlyData;
    },
    quarryProvinceData() {
      return this.quarryTotals.provinceTotals;
    },

    year() {
      return new Date().getFullYear();
    },

    overallTotalSum() {
      return this.csagTotalSum + this.isagTotalSum + this.quarryTotalSum;
    },

    combinedMonthlyTotals() {
      const combinedTotals = Array(12).fill(0);

      [this.csagMonthlyTotals, this.isagMonthlyTotals, this.quarryMonthlyTotals].forEach(monthlyTotals => {
        monthlyTotals.forEach((total, index) => {
          combinedTotals[index] += total;
        });
      });

      return combinedTotals;
    },

    combinedProvinceData() {
      const combinedData = {};

      [
        this.csagProvinceData,
        this.isagProvinceData,
        this.quarryProvinceData
      ].forEach(provinceData => {
        Object.keys(provinceData).forEach(province => {
          combinedData[province] =
            (combinedData[province] || 0) + provinceData[province];
        });
      });

      return combinedData;
    },

    pieChartKey() {
      return `${JSON.stringify(this.dashboardFilters)}-${JSON.stringify(
        this.combinedProvinceData
      )}`;
    },


  },

  watch: {
  "$route.query.openASC": {
    immediate: true,

    handler(caseType) {
      if (caseType) {
        this.openASC(String(caseType));
      }
    }
  }
  },

  methods: {
    filterText(value) {
      return String(value ?? '').trim().replace(/\s+/g, ' ').toUpperCase();
    },
    resetDashboardFilters() {
      this.dashboardFilters = { years: [], types: [], provinces: [], cities: [], rivers: [] };
    },
    highlightIsagRow(event) {
        this.highlightedIsagId = String(event.detail.mmdisId)

        document
          .getElementById('isagDetailsTable')
          ?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          })

        setTimeout(() => {
          this.highlightedIsagId = null
        }, 3000)
    },

    openApplicationDetails(properties) {
        const id = properties?.mmdis_id;
        const type = properties?.application_type;

        if (id == null || id === '') return;

        const routes = {
            ISAG: '/mlss/ISAG',
            CSAG: '/mlss/CSAG',
            QUARRY: '/mlss/MQUARRY'
        };

        const path = routes[type];

        if (!path) return;

        this.$router.push({
            path: path,
            query: {
                highlight: String(id)
            }
        });
    },

    
    openASC(caseType) {
      this.selectedCaseType = caseType;
      this.showASCModal = true;
      this.isDropdownASC = false;

      document.body.style.overflow = "hidden";
    },

    closeASCModal() {
      this.showASCModal = false;
      this.selectedCaseType = "";
      document.body.style.overflow = "";

      if (this.$route.query.openASC) {
        const query = { ...this.$route.query };
        delete query.openASC;

        this.$router.replace({
          path: this.$route.path,
          query
        });
      }
    },

    fetchMOEP() {
      this.fetchData('MOEP', 'moep');
    },
    goToViewerRequests() {
      router.push('/mlss/viewer-access-requests');
    },

    calculateTotals(dataset) {
      if (!Array.isArray(dataset) || dataset.length === 0) {
        return {
          totalSum: 0,
          monthlyData: Array(12).fill(0),
          provinceTotals: {}
        };
      }

      const monthlyData = Array(12).fill(0);
      const provinceTotals = {};
      let totalSum = 0;

      dataset.forEach(item => {
        if (!item.released) return;

        const releaseDate = new Date(item.released);

        if (isNaN(releaseDate.getTime())) return;

        totalSum++;
        monthlyData[releaseDate.getMonth()]++;

        const cityMunicipality = String(
          item.city_municipality ||
          item.cityMunicipality ||
          item.city ||
          ''
        )
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '');

        const province = String(item.province || 'UNKNOWN')
          .trim()
          .toUpperCase();

        const isCagayanDeOro =
          cityMunicipality.includes('cagayandeoro') ||
          cityMunicipality === 'cdo';

        const chartLabel = isCagayanDeOro
          ? 'CAGAYAN DE ORO CITY'
          : province;

        provinceTotals[chartLabel] =
          (provinceTotals[chartLabel] || 0) + 1;
      });

      return {
        totalSum,
        monthlyData,
        provinceTotals
      };
    },

    toggleDropdown(dropdown) {
      this[dropdown] = !this[dropdown];
    },
    openPDF(pdfUrl) {
      window.open(window.location.origin + "/" + pdfUrl, '_blank');
    },
    navigateTo(route) {
      router.push(route);
    },
    MOEPValidation() {
      router.push('/mlss/MOEPV');
    },
    MiningTenementMaps() {
      router.push('/mlss/MTM');
    },
    fetchData(endpoint, variable) {
      const isAsc = ['csag', 'isag', 'quarry'].includes(variable);
      axios.get(`${API_BASE_URL}/api/${endpoint}`)
        .then(response => {
          if (!Array.isArray(response.data)) throw new Error('Expected an array of records');
          this[variable] = response.data;
        })
        .catch(error => {
          if (isAsc) this.ascLoadErrors.push(endpoint.toUpperCase());
          console.error(`Error fetching ${endpoint.toUpperCase()}:`, error);
        })
        .finally(() => {
          if (isAsc) this.ascLoading--;
        });
    },
    fetchCSAG() {
      this.fetchData('csag', 'csag');
    },
    fetchISAG() {
      this.fetchData('isag', 'isag');
    },
    fetchQUARRY() {
      this.fetchData('quarry', 'quarry');
    }
  },
  mounted() {
      this.fetchCSAG();
      this.fetchISAG();
      this.fetchQUARRY();
      this.fetchMOEP();
  },

};
</script>

<style scoped>
.dashboard-map-body > :deep(*) {
  width: 100% !important;
  height: 100% !important;
  min-width: 0;
  min-height: 0;
  box-sizing: border-box;
}
.dashboard-map-body :deep(.leaflet-container) {
  width: 100% !important;
  height: 100% !important;
  max-width: 100%;
}
.dashboard-chart > :deep(*) {
  width: 100% !important;
  min-width: 0;
  max-width: 100%;
  max-height: 100%;
  box-sizing: border-box;
}
.dashboard-chart :deep(canvas) {
  max-width: 100% !important;
  max-height: 280px !important;
  object-fit: contain;
}
@media (max-width: 700px) {
  .dashboard-grid { grid-template-columns: minmax(0, 1fr) !important; }
  .dashboard-map { height: 450px !important; }
  .dashboard-charts { height: 640px !important; }
}
</style>
