<template>
  <div class="table">
    <div v-if="isLoading" class="flex justify-center items-center py-10">
      <div class="text-green-800 font-semibold text-lg">Loading MOEP table...</div>
    </div>

    <transition name="fade-slide">
      <div v-if="showTable">
        <!-- Status Section -->
        <div v-if="!isViewer" class="flex justify-center">
          <p class="m-8 border border-green-800 p-2 rounded-lg">On-going Process: {{ statusCount('On-going Process') }}</p>
          <p class="m-8 border border-green-800 p-2 rounded-lg">Denied: {{ statusCount('Denied') }}</p>
          <p class="m-8 border border-green-800 p-2 rounded-lg">With Order of Finality: {{ statusCount('With Order of Finality') }}</p>
          <p class="m-8 border border-green-800 p-2 rounded-lg">Issued: {{ statusCount('Issued') }}</p>
          <p class="m-8 border border-green-800 p-2 rounded-lg">Endorsed to MGB CO for Clearance: {{ statusCount('Endorsed to MGB CO for Clearance') }}</p>
          <p class="m-8 border border-green-800 p-2 rounded-lg">Endorsed to MGB CO for Approval: {{ statusCount('Endorsed to MGB CO for Approval') }}</p>
          <p class="m-8 border border-green-800 p-2 rounded-lg">Expired: {{ statusCount('Expired') }}</p>
        </div>

        <!-- Search and Add Section -->
        <div v-if="!isViewer" class="flex justify-between mt-8">
          <div class="h-10 flex w-2/5 ml-6">
            <div class="flex items-center bg-blue-100 rounded-l-lg px-3 pointer-events-none">
              <svg class="w-4 h-8 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
              </svg>
            </div>
            <input
              v-model="searchQuery"
              @input="debouncedSearch"
              type="search"
              id="default-search"
              class="block w-full p-4 text-sm text-gray-900 border border-gray-300 rounded-r-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Search Tenement Name or Location of the application ..."
              required
            />
          </div>

          <div class="flex lg:justify-end mb-5" v-if="type !== 'permit' && userRole !== 'mmd' && !isViewer && !isCrossSectionViewer">
            <button
              @click="navigateTomodal"
              class="text-black bg-amber-400 hover:bg-amber-100 hover:text-gray-950 focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-sm pl-4 pr-2 py-2 text-center flex items-center mr-8"
            >
              New Application
              <img class="w-4 m-2" src="../../../assets/icons/plus.png" />
            </button>
          </div>
        </div>

        <div v-else v-if="!isViewer" class="flex justify-center mt-8">
          <div class="flex w-4/5">
            <input
              v-model="searchQuery"
              @input="debouncedSearch"
              type="search"
              id="default-search-viewer"
              class="block w-full p-4 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Search Tenement Name or Location of the application ..."
              required
            />
          </div>
        </div>

        <!-- Comment Modal -->
        <div
          v-if="viewComment"
          class="fixed top-0 left-0 w-full h-full flex items-center justify-center"
          style="background-color: rgba(0, 0, 0, 0.5); z-index: 1000;"
          @click.self="closeComment"
        >
          <div
            class="bg-white rounded-lg"
            style="width: 400px; max-width: 90%; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); animation: fadeIn 0.3s ease-in-out;"
          >
            <div class="flex justify-between items-center p-4" style="border-bottom: 1px solid #ddd;">
              <h2 class="text-lg font-bold">Comments</h2>
            </div>

            <div class="p-4">
              <textarea
                v-model="selectedDetail.comments"
                class="w-full border rounded p-2"
                rows="4"
              ></textarea>
            </div>

            <div class="p-4 text-right space-x-2">
              <button
                @click="updateComment"
                class="py-1 px-3 rounded bg-green-700 text-white"
              >
                Save
              </button>

              <button
                @click="closeComment"
                class="py-1 px-3 rounded bg-red-800 text-white"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>

        <div class="scrollable">
          <table class="w-full text-sm text-left text-black-300 dark:text-gray-400 shadow-xl overflow-y-auto max-h-100px">
            <thead class="sticky top-0 z-50 border-y-50" style="z-index: 1;">
              <tr class="bg-green-800 text-white">
                <th class="border text-center p-2">Stages of Processing</th>
                <th class="border text-center p-2 cursor-pointer" @click="sortmethod('status')">
                  Status
                  <span v-if="sortKey === 'status'" aria-label="Sorted ascending">
                    <template v-if="sortOrder === 'asc'">▲</template>
                    <template v-else>▼</template>
                  </span>
                </th>
                <th
                  class="border text-center p-2 cursor-pointer"
                  @click="sortmethod('tenement_number')"
                >
                  Tenement No.

                  <span v-if="sortKey === 'tenement_number'">
                    <template v-if="sortOrder === 'asc'">▲</template>
                    <template v-else>▼</template>
                  </span>
                </th>
                <th class="border text-center p-2 cursor-pointer" @click="sortmethod('tenement_name')">
                  Tenement Name
                  <span v-if="sortKey === 'tenement_name'" aria-label="Sorted ascending">
                    <template v-if="sortOrder === 'asc'">▲</template>
                    <template v-else>▼</template>
                  </span>
                </th>
                <th class="border text-center p-2">Total Area (HA)</th>
                <th class="border text-center p-2 cursor-pointer" @click="sortmethod('date_filed')">
                  Date Filed
                  <span v-if="sortKey === 'date_filed'" aria-label="Sorted ascending">
                    <template v-if="sortOrder === 'asc'">▲</template>
                    <template v-else>▼</template>
                  </span>
                </th>
                <th class="border text-center p-2">Locations</th>
                <th class="border text-center p-2">Commodity</th>
                <th class="border text-center p-2">Action</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="(detail, index) in filteredEntries" :key="index">
                <td class="border text-center p-2">{{ detail.stage_of_processing }}</td>
                <td class="border text-center p-2">{{ detail.status }}</td>
                <td class="border text-center p-2">{{ detail.tenement_number || '' }}</td>
                <td class="border text-center p-2">{{ detail.tenement_name }}</td>
                <td class="border text-center p-2">{{ calculateRowArea(detail) }}</td>
                <td class="border text-center p-2">{{ detail.date_filed }}</td>
                <td class="border text-center p-2"><span v-html="formatLocation(detail)"></span></td>
                <td class="border text-center p-2">{{ detail.commodity }}</td>
                <td class="border p-2 text-center">
                  <div class="flex flex-col items-center justify-center gap-2">
                    <button @click="navigateTomodalView(detail.id)" class="rounded">
                      <img src="../../../assets/icons/eye.png" class="w-6" />
                    </button>

                    <div v-if="!isViewer && !isCrossSectionViewer" class="relative">
                      <button @click="showComment(detail)" class="rounded">
                        <img src="../../../assets/icons/comment.png" class="w-5" />
                      </button>
                      <span
                        v-if="detail.comments && detail.comments.length > 0"
                        class="absolute top-0 right-0 w-2 h-2 bg-red-600 rounded-full transform translate-x-1/2 -translate-y-1/2"
                      ></span>
                    </div>

                    <button
                      v-if="!isViewer && userRole !== 'mmd' && !isCrossSectionViewer"
                      @click="deleteDetail(detail.id)"
                      class="rounded"
                    >
                      <img src="../../../assets/icons/remove.png" class="w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import axios from 'axios';
import { ref } from 'vue';
import { API_BASE_URL } from '../../../config';
import { addDetail, viewDetail, detailToggle, detail_id } from '../dashboards/MOEP-dashboard.vue';
import { fetchViewerMtesDetails } from '../../asViewer/tables/viewerTableUtils';

export default {
  name: 'typeofapp',
  props: {
    type: String
  },
  data() {
    return {
      details: [],
      selectedDetail: null,
      viewComment: false,
      searchQuery: '',
      addDetail: false,
      viewDetail: false,
      detail_id: null,
      sortKey: 'tenement number',
      sortOrder: 'asc',
      totalArea: 0,
      userRole: localStorage.getItem('userRole'),
      isLoading: true,
      showTable: false
    };
  },
  computed: {
    isCrossSectionViewer() {
      const ownSection = (localStorage.getItem('section') || localStorage.getItem('userRole') || '')
        .trim()
        .toLowerCase()

      const allowedSections = JSON.parse(localStorage.getItem('allowed_sections') || '[]')

      const pageSection = 'mtes' // this FTAA table belongs to MTES

      return allowedSections.includes(pageSection) && ownSection !== pageSection
    },
    isViewer() {
      return (localStorage.getItem('section') || localStorage.getItem('userRole') || '')
        .trim()
        .toLowerCase() === 'asviewer'
    },
    sortedEntries() {
      return [...this.details].sort((a, b) => {
        if (this.sortKey === 'tenement_number') {
          const numberA = this.extractTenementNumber(
            a.tenement_number
          );

          const numberB = this.extractTenementNumber(
            b.tenement_number
          );

          const result = numberA - numberB;

          return this.sortOrder === 'asc'
            ? result
            : -result;
        }

        const valueA = String(a[this.sortKey] || '');
        const valueB = String(b[this.sortKey] || '');

        const result = valueA.localeCompare(valueB);

        return this.sortOrder === 'asc'
          ? result
          : -result;
      });
    },
    filteredEntries() {
      // Filter the sorted entries based on the search query
      const query = this.searchQuery.toLowerCase();
      return this.sortedEntries.filter((detail) => {
        return (
          (detail.tenement_name && detail.tenement_name.toLowerCase().includes(query)) ||
          (detail.province && detail.province.toLowerCase().includes(query)) ||
          (detail.city && detail.city.toLowerCase().includes(query)) ||
          (detail.barangay && detail.barangay.toLowerCase().includes(query))
        );
      });
    },
    statusCount() {
      // Return the count of entries with a specific status
      return (status) => this.details.filter((detail) => detail.status === status).length;
    },
  },
  mounted() {
    this.fetchDetails();
  },
  methods: {
        extractTenementNumber(tenementNumber) {
      const match = String(tenementNumber || '').match(/\d+/);

      return match
        ? Number(match[0])
        : Number.MAX_SAFE_INTEGER;
    },
    calculateRowArea(detail) {
      const total =
        (parseFloat(detail.area_hectares) || 0) +
        (parseFloat(detail.area_hectares1) || 0) +
        (parseFloat(detail.area_hectares2) || 0) +
        (parseFloat(detail.area_hectares3) || 0);

      return Number(total.toFixed(4));
    },
    formatLocation(detail) {
      const locations = [
        `${detail.barangay}, ${detail.city}, ${detail.province}`,
        `${detail.barangay1}, ${detail.city1}, ${detail.province1}`,
        `${detail.barangay2}, ${detail.city2}, ${detail.province2}`,
        `${detail.barangay3}, ${detail.city3}, ${detail.province3}`
      ];

      // Filter out any locations that are `null`, `undefined`, or empty
      const validLocations = locations.filter(loc => !loc.includes('null') && !loc.includes('undefined') && loc.trim() !== ', , ');

      return validLocations.join('<br>'); // Join locations with a line break
    },

    async fetchDetails() {
    this.isLoading = true
    this.showTable = false
    this.$emit('loading', true)

    try {
      const userRole = (
        localStorage.getItem('section') ||
        localStorage.getItem('userRole') ||
        ''
      ).trim().toLowerCase()

      let fetchedDetails = []

      if (userRole === 'asviewer') {
        fetchedDetails = await fetchViewerMtesDetails(
          'moep',
          this.type === 'permit' ? 'permit' : 'new'
        )
      } else {
        const response = await axios.get(`${API_BASE_URL}/get_details/`)
        const permitStatuses = ['issued', 'expired']

        fetchedDetails = response.data.filter(det => {
          const application = String(det.application || '')
            .trim()
            .toLowerCase()

          const status = String(det.status || '')
            .trim()
            .toLowerCase()

          // Only display FTAA applications
          if (application !== 'moep') {
            return false
          }

          // Issued and Expired must not appear in New Applications
          if (this.type === 'new') {
            return !permitStatuses.includes(status)
          }

          // Issued and Expired must appear in Permit
          if (this.type === 'permit') {
            return permitStatuses.includes(status)
          }

          return true
        })
      }

      this.details = fetchedDetails

      setTimeout(() => {
        this.showTable = true
        this.$emit('loading', false)
      }, 150)
    } catch (error) {
      console.error('Error fetching details:', error)
      this.$emit('loading', false)
    } finally {
      this.isLoading = false
    }
  },

    navigateTomodal() {
      addDetail.value = true;
    },
    navigateTomodalView(id) {
      detail_id.value = id;
      viewDetail.value = true; // Define your navigation logic here
    },
    async updateComment() {
      try {
        const response = await axios.post(`${API_BASE_URL}/update_comment`, {
          id: this.selectedDetail.id,
          comments: this.selectedDetail.comments
        });

        if (response.status === 200) {
          alert("Comment updated successfully!");
          this.viewComment = false;

          // OPTIONAL: update UI immediately
          this.details = this.details.map(d =>
            d.id === this.selectedDetail.id
              ? { ...d, comments: this.selectedDetail.comments }
              : d
          );
        }
      } catch (error) {
        console.error("Error updating comment:", error);
      }
    },
    showComment(detail) {
      this.selectedDetail = { ...detail }; // clone
      this.viewComment = true;
    },
    closeComment() {
      this.viewComment = false;
      this.selectedDetail = null;
    },
    sortmethod(key) {
      if (this.sortKey === key) {
        this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
      } else {
        this.sortKey = key;
        this.sortOrder = 'asc';
      }
    },
    async deleteDetail(id) {
      const confirmed = confirm("Are you sure you want to delete this item?");
      if (confirmed) {
        try {
          const response = await axios.delete(`${API_BASE_URL}/delete_detail/${id}`);
          if (response.status === 200) {
            // Remove the deleted detail from the list
            this.details = this.details.filter((detail) => detail.id !== id);
          }
        } catch (error) {
            console.error('Error deleting detail:', error);
        }
      }
    },    
    debouncedSearch() {
      clearTimeout(this.debounceTimeout);
      this.debounceTimeout = setTimeout(() => {
        // Handle debounce logic
      }, 300);
    },
  },
};
</script>

<style scoped>
.table {
  flex: auto;
  flex-direction: column;
  border-collapse: collapse;
  width: 100%;
}

.scrollable {
  margin: 15px;
  box-shadow: 2px 3px 5px rgb(175, 175, 175);
  max-height: 369px;
  overflow-y: auto;
}

.close-button {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
}

.btn-close {
  
  border: none;
  
  padding: 8px 16px;
  
}

.btn-close:hover {
  background-color: #0056b3;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
