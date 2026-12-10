<template>
  <div
    class="
      fixed inset-0 z-10
      flex items-center justify-center
      px-4 py-6
    "
  >
    <!-- BACKGROUND OVERLAY -->
    <div
      class="
        absolute inset-0
        bg-gray-500 opacity-75
      "
      @click="Exit"
    ></div>

    <!-- MODAL CONTAINER -->
    <div
      class="
        relative flex
        max-h-[90vh] w-full max-w-[50rem]
        flex-col overflow-hidden
        rounded-2xl bg-zinc-100 shadow-xl
      "
    >
      <!-- FIXED HEADER -->
      <div
        class="
          flex-shrink-0 border-b
          bg-zinc-100 px-5 py-4
        "
      >
        <h3
          class="
            text-center text-xl
            font-medium text-gray-900
          "
        >
          Application Details
        </h3>
      </div>

      <!-- SCROLLABLE CONTENT -->
      <div
        class="
          table-container min-h-0
          flex-1 overflow-y-auto
          px-5 py-4
        "
      >
        <!-- LOADING MESSAGE -->
        <div
          v-if="isLoading"
          class="
            flex min-h-[300px]
            items-center justify-center
            text-gray-500
          "
        >
          Loading application details...
        </div>

        <template v-else>
          <!-- APPLICATION DETAILS TABLE -->
          <table
            class="
              w-full overflow-hidden
              rounded-lg border-collapse
            "
          >
            <tbody>
              <!-- APPLICATION NAME -->
              <tr>
                <td
                  class="
                    w-60 border bg-green-300
                    px-4 py-2 font-bold
                  "
                >
                  Application Name:
                </td>

                <td class="border px-4 py-2">
                  {{ displayValue(details.tenement_name) }}
                </td>
              </tr>

              <!-- TENEMENT NUMBER -->
              <tr>
                <td
                  class="
                    w-60 border bg-green-300
                    px-4 py-2 font-bold
                  "
                >
                  Tenement Number:
                </td>

                <td class="border px-4 py-2">
                  {{ displayValue(details.tenement_number) }}
                </td>
              </tr>

              <!-- LOCATIONS -->
              <tr>
                <td
                  class="
                    w-60 border bg-green-300
                    px-4 py-2 align-top font-bold
                  "
                >
                  Locations:
                </td>

                <td class="border px-4 py-2 align-top">
                  <template v-if="formattedLocations.length > 0">
                    <div
                      v-for="(location, index) in formattedLocations"
                      :key="`location-${index}`"
                      class="mb-2 last:mb-0"
                    >
                      <span class="font-medium">
                        {{ location.label }}:
                      </span>

                      {{ location.value }}
                    </div>
                  </template>

                  <span
                    v-else
                    class="text-gray-400"
                  >
                    No location information
                  </span>
                </td>
              </tr>

              <!-- COMMODITY -->
              <tr>
                <td
                  class="
                    w-60 border bg-green-300
                    px-4 py-2 font-bold
                  "
                >
                  Commodity:
                </td>

                <td class="border px-4 py-2">
                  {{ displayValue(details.commodity) }}
                </td>
              </tr>

              <!-- AREA -->
              <tr>
                <td
                  class="
                    w-60 border bg-green-300
                    px-4 py-2 align-top font-bold
                  "
                >
                  Area (HA) per location/s:
                </td>

                <td class="border px-4 py-2 align-top">
                  <template v-if="formattedAreas.length > 0">
                    <div
                      v-for="(area, index) in formattedAreas"
                      :key="`area-${index}`"
                      class="mb-1"
                    >
                      <span class="font-medium">
                        {{ area.label }}:
                      </span>

                      {{ area.value }} hectare/s
                    </div>

                    <div
                      class="
                        mt-2 border-t pt-2
                        font-semibold text-gray-800
                      "
                    >
                      Total Area:
                      {{ calculateRowArea(details) }}
                      hectare/s
                    </div>
                  </template>

                  <span
                    v-else
                    class="text-gray-400"
                  >
                    No area information
                  </span>
                </td>
              </tr>

              <!-- DATE FILED -->
              <tr>
                <td
                  class="
                    w-60 border bg-green-300
                    px-4 py-2 font-bold
                  "
                >
                  Date Filed:
                </td>

                <td class="border px-4 py-2">
                  {{ displayValue(details.date_filed) }}
                </td>
              </tr>

              <!-- OTHERS -->
              <tr>
                <td
                  class="
                    w-60 border bg-green-300
                    px-4 py-2 align-top font-bold
                  "
                >
                  Others:
                </td>

                <td class="border px-4 py-2 align-top">
                  <div
                    v-if="othersParagraphs.length > 0"
                    class="others-content"
                  >
                    <p
                      v-for="(paragraph, index) in othersParagraphs"
                      :key="`others-${index}`"
                      class="others-paragraph"
                    >
                      {{ paragraph }}
                    </p>
                  </div>

                  <span
                    v-else
                    class="text-gray-400"
                  >
                    No additional information
                  </span>
                </td>
              </tr>

              <!-- STAGE OF PROCESSING -->
              <tr>
                <td
                  class="
                    w-60 border bg-amber-200
                    px-4 py-2 align-top font-bold
                  "
                >
                  Stage of Processing:
                </td>

                <td class="border px-4 py-2">
                  {{
                    displayValue(
                      details.stage_of_processing
                    )
                  }}
                </td>
              </tr>

              <!-- STATUS -->
              <tr>
                <td
                  class="
                    w-60 border bg-amber-200
                    px-4 py-2 font-bold
                  "
                >
                  Status:
                </td>

                <td class="border px-4 py-2">
                  {{ displayValue(details.status) }}
                </td>
              </tr>
            </tbody>
          </table>

          <!-- APPLICANT DETAILS TITLE -->
          <h3
            class="
              p-4 text-center
              text-base font-medium text-gray-900
            "
          >
            Applicant's Details
          </h3>

          <!-- APPLICANT DETAILS TABLE -->
          <table
            class="
              w-full overflow-hidden
              rounded-lg border-collapse
            "
          >
            <tbody>
              <!-- CATEGORY -->
              <tr>
                <td
                  class="
                    w-60 border bg-green-300
                    px-4 py-2 font-bold
                  "
                >
                  Category:
                </td>

                <td class="border px-4 py-2">
                  {{ displayValue(details.category) }}
                </td>
              </tr>

              <!-- AUTHORIZED REPRESENTATIVE -->
              <tr>
                <td
                  class="
                    w-60 border bg-green-300
                    px-4 py-2 font-bold
                  "
                >
                  Authorized Representative:
                </td>

                <td class="border px-4 py-2">
                  {{
                    displayValue(
                      details.authorized_rep
                    )
                  }}
                </td>
              </tr>

              <!-- CONTACT NUMBER -->
              <tr>
                <td
                  class="
                    w-60 border bg-green-300
                    px-4 py-2 font-bold
                  "
                >
                  Contact Number:
                </td>

                <td class="border px-4 py-2">
                  {{ displayValue(details.contact_no) }}
                </td>
              </tr>

              <!-- EMAIL -->
              <tr>
                <td
                  class="
                    w-60 border bg-green-300
                    px-4 py-2 font-bold
                  "
                >
                  Email:
                </td>

                <td class="border px-4 py-2">
                  {{ displayValue(details.email) }}
                </td>
              </tr>

              <!-- ADDRESS -->
              <tr>
                <td
                  class="
                    w-60 border bg-green-300
                    px-4 py-2 align-top font-bold
                  "
                >
                  Address:
                </td>

                <td class="border px-4 py-2">
                  {{ displayValue(details.address) }}
                </td>
              </tr>
            </tbody>
          </table>
        </template>
      </div>

      <!-- FIXED FOOTER -->
      <div
        class="
          flex flex-shrink-0 justify-center gap-4
          border-t bg-zinc-100 px-5 py-4
        "
      >
        <button
          type="button"
          :disabled="isLoading || !details.id"
          class="
            min-w-[90px] rounded-md
            bg-green-800 px-4 py-2 text-white
            hover:bg-green-300 hover:text-black
            disabled:cursor-not-allowed
            disabled:bg-gray-400
            disabled:text-white
          "
          @click="navigateToMandatoryReqSSMC"
        >
          {{ isLoading ? 'Loading...' : 'Next' }}
        </button>

        <button
          type="button"
          class="
            min-w-[90px] rounded-md
            bg-red-800 px-4 py-2 text-white
            hover:bg-red-700
          "
          @click="Exit"
        >
          Close
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import {
  viewDetail
} from '../../../../views/mtes/dashboards/SSMC-dashboard.vue';

import axios from 'axios';

import {
  API_BASE_URL
} from '../../../../config';

export default {
  name: 'SSMCViewDetails',

  props: {
    detail_id: {
      type: [String, Number],
      required: true
    }
  },

  data() {
    return {
      details: {},
      isLoading: false
    };
  },

  computed: {
    /*
    |--------------------------------------------------------------------------
    | FORMATTED LOCATIONS
    |--------------------------------------------------------------------------
    */

    formattedLocations() {
      const locations = [
        {
          label: 'Primary Location',
          barangay: this.details?.barangay,
          city: this.details?.city,
          province: this.details?.province
        },
        {
          label: 'Additional Location 1',
          barangay: this.details?.barangay1,
          city: this.details?.city1,
          province: this.details?.province1
        },
        {
          label: 'Additional Location 2',
          barangay: this.details?.barangay2,
          city: this.details?.city2,
          province: this.details?.province2
        },
        {
          label: 'Additional Location 3',
          barangay: this.details?.barangay3,
          city: this.details?.city3,
          province: this.details?.province3
        }
      ];

      return locations
        .map(location => {
          const value = [
            location.barangay,
            location.city,
            location.province
          ]
            .filter(value => {
              return this.hasValidValue(value);
            })
            .map(value => {
              return String(value).trim();
            })
            .join(', ');

          return {
            label: location.label,
            value
          };
        })
        .filter(location => {
          return location.value !== '';
        });
    },

    /*
    |--------------------------------------------------------------------------
    | FORMATTED AREAS
    |--------------------------------------------------------------------------
    */

    formattedAreas() {
      const areas = [
        {
          label: 'Primary Location',
          value: this.details?.area_hectares
        },
        {
          label: 'Additional Location 1',
          value: this.details?.area_hectares1
        },
        {
          label: 'Additional Location 2',
          value: this.details?.area_hectares2
        },
        {
          label: 'Additional Location 3',
          value: this.details?.area_hectares3
        }
      ];

      return areas.filter(area => {
        return this.hasValidValue(area.value);
      });
    },

    /*
    |--------------------------------------------------------------------------
    | FILTERED AREAS
    |--------------------------------------------------------------------------
    */

    filteredAreas() {
      return this.formattedAreas.map(area => {
        return area.value;
      });
    },

    /*
    |--------------------------------------------------------------------------
    | OTHERS PARAGRAPHS
    |--------------------------------------------------------------------------
    */

    othersParagraphs() {
      const value = this.details?.others;

      if (!this.hasValidValue(value)) {
        return [];
      }

      const normalizedText = String(value)
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/\\r\\n/g, '\n')
        .replace(/\\n/g, '\n')
        .replace(/\\r/g, '\n')
        .replace(/\r\n/g, '\n')
        .replace(/\r/g, '\n')
        .trim();

      if (!normalizedText) {
        return [];
      }

      const hasBlankLines =
        /\n\s*\n/.test(normalizedText);

      const paragraphs = hasBlankLines
        ? normalizedText.split(/\n\s*\n+/)
        : normalizedText.split(/\n+/);

      return paragraphs
        .map(paragraph => {
          return paragraph
            .replace(/\n+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
        })
        .filter(Boolean);
    }
  },

  mounted() {
    this.fetchDetails();
  },

  methods: {
    /*
    |--------------------------------------------------------------------------
    | VALID VALUE
    |--------------------------------------------------------------------------
    */

    hasValidValue(value) {
      if (
        value === null ||
        value === undefined
      ) {
        return false;
      }

      const normalizedValue =
        String(value).trim();

      return (
        normalizedValue !== '' &&
        normalizedValue.toLowerCase() !== 'null' &&
        normalizedValue.toLowerCase() !== 'undefined'
      );
    },

    /*
    |--------------------------------------------------------------------------
    | DISPLAY VALUE
    |--------------------------------------------------------------------------
    */

    displayValue(value) {
      return this.hasValidValue(value)
        ? value
        : '';
    },

    /*
    |--------------------------------------------------------------------------
    | CALCULATE TOTAL AREA
    |--------------------------------------------------------------------------
    */

    calculateRowArea(detail = {}) {
      const areaFields = [
        'area_hectares',
        'area_hectares1',
        'area_hectares2',
        'area_hectares3'
      ];

      const total = areaFields.reduce(
        (sum, field) => {
          const value = parseFloat(
            detail[field]
          );

          return (
            sum +
            (
              Number.isFinite(value)
                ? value
                : 0
            )
          );
        },
        0
      );

      return Number(total.toFixed(4));
    },

    /*
    |--------------------------------------------------------------------------
    | CLOSE MODAL
    |--------------------------------------------------------------------------
    */

    Exit() {
      viewDetail.value = false;
    },

    /*
    |--------------------------------------------------------------------------
    | FETCH SELECTED SSMC APPLICATION
    |--------------------------------------------------------------------------
    */

    async fetchDetails() {
      const detailId =
        Number(this.detail_id);

      if (!detailId) {
        console.error(
          'SSMC detail ID is unavailable.'
        );

        this.details = {};

        return;
      }

      this.isLoading = true;

      try {
        const response = await axios.get(
          `${API_BASE_URL}/get_details/${detailId}`
        );

        const responseData =
          response.data?.data ??
          response.data;

        if (Array.isArray(responseData)) {
          this.details =
            responseData.find(record => {
              return (
                Number(record.id) === detailId
              );
            }) || {};
        } else {
          this.details =
            responseData &&
            typeof responseData === 'object'
              ? responseData
              : {};
        }
      } catch (error) {
        console.error(
          'Error fetching SSMC details:',
          error
        );

        this.details = {};
      } finally {
        this.isLoading = false;
      }
    },

    /*
    |--------------------------------------------------------------------------
    | NAVIGATE TO MANDATORY REQUIREMENTS
    |--------------------------------------------------------------------------
    */

    navigateToMandatoryReqSSMC() {
      const detailId =
        this.details?.id ||
        this.detail_id;

      if (!detailId) {
        alert(
          'Application ID is unavailable.'
        );

        return;
      }

      viewDetail.value = false;

      this.$router.push({
        path:
          `/MandatoryRequirements/${detailId}`
      });
    }
  }
};
</script>

<style scoped>
.table-container {
  scrollbar-width: thin;
}

.others-content {
  display: block;
  width: 100%;
  text-align: justify;
  text-justify: inter-word;
  line-height: 1.6;
  overflow-wrap: anywhere;
  word-break: normal;
}

.others-paragraph {
  display: block;
  width: 100%;
  margin: 0 0 10px;
  text-align: justify;
  text-justify: inter-word;
  overflow-wrap: anywhere;
  word-break: normal;
}

.others-paragraph:last-child {
  margin-bottom: 0;
}
</style>