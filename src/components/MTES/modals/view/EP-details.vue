<template>
  <div class="fixed inset-0 z-10 flex items-center justify-center">
    <!-- Background overlay -->
    <div class="absolute inset-0 bg-gray-500 opacity-75"></div>

    <!-- Modal container -->
    <div
      class="
        relative mx-4 flex w-full max-w-[50rem]
        max-h-[90vh] flex-col overflow-hidden
        rounded-2xl bg-zinc-100 shadow-xl
      "
    >
      <!-- Fixed header -->
      <h3
        id="modal-title"
        class="
          flex-shrink-0 border-b bg-zinc-100
          px-5 py-4 text-center text-xl
          font-medium text-gray-900
        "
      >
        Application Details
      </h3>

      <!-- Scrollable modal content -->
      <div
        class="
          table-container min-h-0 flex-1
          overflow-y-auto px-5 py-4
        "
      >
        <table class="w-full overflow-hidden rounded-lg border-collapse">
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
                {{ details.tenement_name }}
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
                {{ details.tenement_number }}
              </td>
            </tr>

            <tr>
              <td
                class="
                  w-60 border bg-green-300
                  px-4 py-2 align-top font-bold
                "
              >
                Locations:
              </td>

              <td class="border px-4 py-2">
                <!-- Primary location -->
                <span v-if="hasLocation(details)">
                  {{ formatLocationPart(
                    details.barangay,
                    details.city,
                    details.province
                  ) }}
                </span>

                <!-- Additional locations -->
                <template
                  v-for="location in additionalLocations"
                  :key="location.key"
                >
                  <br v-if="location.text" />

                  <span v-if="location.text">
                    {{ location.text }}
                  </span>
                </template>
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
                {{ details.commodity }}
              </td>
            </tr>

            <tr>
              <td
                class="
                  w-60 border bg-green-300
                  px-4 py-2 align-top font-bold
                "
              >
                Area (HA) per location/s:
              </td>

              <td class="border px-4 py-2">
                <template
                  v-for="(value, index) in filteredAreas"
                  :key="index"
                >
                  {{ value }}

                  <br
                    v-if="
                      index !== filteredAreas.length - 1
                    "
                  />
                </template>

                <span v-if="filteredAreas.length > 0">
                  = total of
                  {{ calculateRowArea(details) }}
                  hectares
                </span>

                <span
                  v-else
                  class="text-gray-400"
                >
                  No area provided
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
                {{ details.date_filed }}
              </td>
            </tr>

            <!-- Others -->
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
                    v-for="(
                      paragraph,
                      index
                    ) in othersParagraphs"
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
                  px-4 py-2 font-bold
                "
              >
                Stage of Processing:
              </td>

              <td class="border px-4 py-2">
                {{ details.stage_of_processing }}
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
                {{ details.status }}
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Applicant details -->
        <h3
          class="
            p-4 text-center text-base
            font-medium text-gray-900
          "
        >
          Applicant's Details
        </h3>

        <table class="w-full overflow-hidden rounded-lg border-collapse">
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
                {{ details.category }}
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
                {{ details.authorized_rep }}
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
                {{ details.contact_no }}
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
                {{ details.email }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Fixed footer -->
      <div
        class="
          flex flex-shrink-0 justify-center gap-4
          border-t bg-zinc-100 px-5 py-4
        "
      >
        <button
          type="button"
          @click="navigateToMandatoryReqEP(detail_id)"
          class="
            w-auto rounded-md bg-green-800
            px-4 py-2 text-white
            hover:bg-green-300 hover:text-black
          "
        >
          Next
        </button>

        <button
          type="button"
          @click="Exit"
          class="
            w-auto rounded-md bg-red-800
            px-4 py-2 text-white
            hover:bg-red-700
          "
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
} from '../../../../views/mtes/dashboards/EP-dashboard.vue';

import axios from 'axios';
import { API_BASE_URL } from '../../../../config';

export default {
  name: 'EPDetails',

  props: {
    detail_id: {
      type: String,
      required: true
    }
  },

  data() {
    return {
      details: {}
    };
  },

  computed: {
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

    additionalLocations() {
      return [
        {
          key: 1,
          text: this.formatLocationPart(
            this.details?.barangay1,
            this.details?.city1,
            this.details?.province1
          )
        },
        {
          key: 2,
          text: this.formatLocationPart(
            this.details?.barangay2,
            this.details?.city2,
            this.details?.province2
          )
        },
        {
          key: 3,
          text: this.formatLocationPart(
            this.details?.barangay3,
            this.details?.city3,
            this.details?.province3
          )
        }
      ].filter(location => location.text);
    },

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
        .map(paragraph =>
          paragraph
            .replace(/\n+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
        )
        .filter(Boolean);
    }
  },

  methods: {
    isValidText(value) {
      return (
        value !== null &&
        value !== undefined &&
        String(value).trim() !== '' &&
        String(value).trim().toLowerCase() !== 'null'
      );
    },

    hasLocation(detail = {}) {
      return [
        detail.barangay,
        detail.city,
        detail.province
      ].some(value => this.isValidText(value));
    },

    formatLocationPart(
      barangay,
      city,
      province
    ) {
      return [
        barangay,
        city,
        province
      ]
        .filter(value => this.isValidText(value))
        .map(value => String(value).trim())
        .join(', ');
    },

    calculateRowArea(detail = {}) {
      const total =
        (parseFloat(detail.area_hectares) || 0) +
        (parseFloat(detail.area_hectares1) || 0) +
        (parseFloat(detail.area_hectares2) || 0) +
        (parseFloat(detail.area_hectares3) || 0);

      return Number(total.toFixed(4));
    },

    Exit() {
      viewDetail.value = false;
    },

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
          records.find(
            detail =>
              Number(detail.id) ===
              Number(this.detail_id)
          ) || {};
      } catch (error) {
        console.error(
          'Error fetching EP details:',
          error
        );

        this.details = {};
      }
    },

    navigateToMandatoryReqEP(detailId) {
      this.$router.push({
        path: `/MandatoryRequirements/${detailId}`
      });
    }
  },

  mounted() {
    this.fetchDetails();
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