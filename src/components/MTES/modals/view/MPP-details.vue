<template>
  <div
    class="
      fixed inset-0 z-10
      flex items-center justify-center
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

    <!-- MODAL -->
    <div
      class="
        relative mx-4 flex
        max-h-[90vh] w-full max-w-[50rem]
        flex-col overflow-hidden
        rounded-2xl bg-zinc-100 shadow-xl
      "
    >
      <!-- FIXED HEADER -->
      <h3
        class="
          flex-shrink-0 border-b bg-zinc-100
          px-5 py-4 text-center
          text-xl font-medium text-gray-900
        "
      >
        Application Details
      </h3>

      <!-- SCROLLABLE CONTENT -->
      <div
        class="
          table-container min-h-0 flex-1
          overflow-y-auto px-5 py-4
        "
      >
        <!-- APPLICATION DETAILS TABLE -->
        <table
          class="
            w-full overflow-hidden
            rounded-lg border-collapse
          "
        >
          <tbody>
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
                {{ details.tenement_name || '' }}
              </td>
            </tr>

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
                {{ details.tenement_number || '' }}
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
                <template
                  v-if="
                    formattedLocations &&
                    formattedLocations.length > 0
                  "
                >
                  <div
                    v-for="(location, index) in formattedLocations"
                    :key="index"
                    class="mb-1 last:mb-0"
                  >
                    {{ location }}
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
                {{ details.commodity || '' }}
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
                <template
                  v-if="
                    filteredAreas &&
                    filteredAreas.length > 0
                  "
                >
                  <div
                    v-for="(value, index) in filteredAreas"
                    :key="index"
                  >
                    {{ value }} hectare/s
                  </div>

                  <div class="mt-2 font-semibold">
                    Total:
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
                {{ details.date_filed || '' }}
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
                  v-if="
                    othersParagraphs &&
                    othersParagraphs.length > 0
                  "
                  class="others-content"
                >
                  <p
                    v-for="(paragraph, index) in othersParagraphs"
                    :key="index"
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
                {{ details.stage_of_processing || '' }}
              </td>
            </tr>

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
                {{ details.status || '' }}
              </td>
            </tr>
          </tbody>
        </table>

        <!-- APPLICANT DETAILS -->
        <h3
          class="
            p-4 text-center
            text-base font-medium text-gray-900
          "
        >
          Applicant's Details
        </h3>

        <table
          class="
            w-full overflow-hidden
            rounded-lg border-collapse
          "
        >
          <tbody>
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
                {{ details.category || '' }}
              </td>
            </tr>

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
                {{ details.authorized_rep || '' }}
              </td>
            </tr>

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
                {{ details.contact_no || '' }}
              </td>
            </tr>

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
                {{ details.email || '' }}
              </td>
            </tr>
          </tbody>
        </table>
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
          class="
            rounded-md bg-green-800
            px-4 py-2 text-white
            hover:bg-green-300 hover:text-black
            disabled:cursor-not-allowed
            disabled:bg-gray-400
          "
          :disabled="!details.id"
          @click="navigateToMandatoryReqMPP"
        >
          Next
        </button>

        <button
          type="button"
          class="
            rounded-md bg-red-800
            px-4 py-2 text-white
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
import { viewDetail } from '../../../../views/mtes/dashboards/MPP-dashboard.vue';
import axios from 'axios';
import { API_BASE_URL } from '../../../../config';

export default {
  name: 'MPPViewDetails',

  props: {
    detail_id: {
      type: [String, Number],
      required: true
    }
  },

  data() {
    return {
      details: {}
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
          barangay: this.details?.barangay,
          city: this.details?.city,
          province: this.details?.province
        },
        {
          barangay: this.details?.barangay1,
          city: this.details?.city1,
          province: this.details?.province1
        },
        {
          barangay: this.details?.barangay2,
          city: this.details?.city2,
          province: this.details?.province2
        },
        {
          barangay: this.details?.barangay3,
          city: this.details?.city3,
          province: this.details?.province3
        }
      ];

      return locations
        .map(location => {
          return [
            location.barangay,
            location.city,
            location.province
          ]
            .filter(value => {
              return (
                value !== null &&
                value !== undefined &&
                String(value).trim() !== '' &&
                String(value).trim().toLowerCase() !== 'null'
              );
            })
            .join(', ');
        })
        .filter(location => location !== '');
    },

    /*
    |--------------------------------------------------------------------------
    | FILTERED AREAS
    |--------------------------------------------------------------------------
    */

    filteredAreas() {
      return [
        this.details?.area_hectares,
        this.details?.area_hectares1,
        this.details?.area_hectares2,
        this.details?.area_hectares3
      ].filter(value => {
        return (
          value !== null &&
          value !== undefined &&
          String(value).trim() !== '' &&
          String(value).trim().toLowerCase() !== 'null'
        );
      });
    },

    /*
    |--------------------------------------------------------------------------
    | OTHERS PARAGRAPHS
    |--------------------------------------------------------------------------
    */

    othersParagraphs() {
      const value = this.details?.others;

      if (
        value === null ||
        value === undefined ||
        String(value).trim() === '' ||
        String(value).trim().toLowerCase() === 'null'
      ) {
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
    | TOTAL AREA
    |--------------------------------------------------------------------------
    */

    calculateRowArea(detail = {}) {
      const total =
        (parseFloat(detail.area_hectares) || 0) +
        (parseFloat(detail.area_hectares1) || 0) +
        (parseFloat(detail.area_hectares2) || 0) +
        (parseFloat(detail.area_hectares3) || 0);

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
    | FETCH DETAILS
    |--------------------------------------------------------------------------
    */

    async fetchDetails() {
      try {
        const response = await axios.get(
          `${API_BASE_URL}/get_details/`
        );

        const records = Array.isArray(response.data)
          ? response.data
          : Array.isArray(response.data?.data)
            ? response.data.data
            : [];

        this.details =
          records.find(record => {
            return (
              Number(record.id) ===
              Number(this.detail_id)
            );
          }) || {};
      } catch (error) {
        console.error(
          'Error fetching MPP details:',
          error
        );

        this.details = {};
      }
    },

    /*
    |--------------------------------------------------------------------------
    | GO TO MANDATORY REQUIREMENTS
    |--------------------------------------------------------------------------
    */

    navigateToMandatoryReqMPP() {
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
        path: `/MandatoryRequirements/${detailId}`
      });
    }
  }
};
</script>

<style scoped>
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