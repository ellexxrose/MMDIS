<template>
    <div class="fixed inset-0 flex items-center justify-center z-10">
        <!-- Background overlay -->
        <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
        
        <div class="relative mx-4 flex w-full max-w-[50rem] max-h-[90vh] flex-col overflow-hidden rounded-2xl bg-zinc-100 shadow-xl">
            <h3 id="modal-title" class="flex-shrink-0 border-b bg-zinc-100 px-5 py-4 text-center text-xl font-medium text-gray-900">
                Application Details
            </h3>
            
            <div class="table-container min-h-0 flex-1 overflow-y-auto px-5 py-4">
                <table class="w-full border-collapse rounded-lg overflow-hidden">
                    <tbody>
                        <tr>
                            <td class="border font-bold py-2 px-4 bg-green-300 w-60">Application Name:</td>
                            <td class="border py-2 px-4">{{ details.tenement_name }}</td>
                        </tr>
                        <tr>
                            <td class="border font-bold py-2 px-4 bg-green-300 w-60">Tenement Number:</td>
                            <td class="border py-2 px-4">{{ details.tenement_number }}</td>
                        </tr>
                        <tr>
                            <td class="border font-bold py-2 px-4 bg-green-300 w-60">Locations:</td>
                            <td class="border py-2 px-4">
                                <!-- First location (always displayed) -->
        <span>
            {{ details.barangay ? details.barangay + ', ' : '' }}
            {{ details.city ? details.city + ', ' : '' }}
            {{ details.province ? details.province : '' }}
        </span>
        <br v-if="details.barangay1 || details.city1 || details.province1">

        <!-- Loop through additional locations dynamically -->
        <template v-for="(barangay, index) in [details.barangay1, details.barangay2, details.barangay3]" :key="index">
            <span v-if="barangay || details[`city${index+1}`] || details[`province${index+1}`]">
                {{ barangay ? barangay + ', ' : '' }}
                {{ details[`city${index+1}`] ? details[`city${index+1}`] + ', ' : '' }}
                {{ details[`province${index+1}`] ? details[`province${index+1}`] : '' }}
                <br v-if="index < 2"> 
            </span>
        </template>
    </td>
                        </tr>
                        <tr>
                            <td class="border font-bold py-2 px-4 bg-green-300 w-60">Commodity:</td>
                            <td class="border py-2 px-4">{{ details.commodity }}</td>
                        </tr>
                        <tr>
                            <td class="border font-bold py-2 px-4 bg-green-300 w-60">Area (HA) per location/s:</td>
                            <td class="border py-2 px-4">
                                <template v-for="(value, index) in filteredAreas" :key="index">
                                    {{ value }}<span v-if="index !== filteredAreas.length - 1"><br></span>
                                </template>
                                <span v-if="filteredAreas.length > 0"> = total of {{ calculateRowArea(details) }} hectares</span>
                            </td>
                        </tr>
                        <tr>
                            <td class="border font-bold py-2 px-4 bg-green-300 w-60">Date Filed:</td>
                            <td class="border py-2 px-4">{{ details.date_filed }}</td>
                        </tr>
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
                                v-for="(paragraph, index) in (othersParagraphs || [])"
                                :key="index"
                                class="others-paragraph"
                            >
                                {{ paragraph }}
                            </p>
                            </div>

                            <span v-else class="text-gray-400">
                            No additional information
                            </span>
                        </td>
                        </tr>
                        <tr>
                            <td class="border font-bold py-2 px-4 bg-amber-200 w-60">Stage of Processing:</td>
                            <td class="border py-2 px-4">{{ details.stage_of_processing }}</td>
                        </tr>
                        <tr>
                            <td class="border font-bold py-2 px-4 bg-amber-200 w-60">Status:</td>
                            <td class="border py-2 px-4">{{ details.status }}</td>
                        </tr>
                    </tbody>
                </table>
  
                <h3 id="modal-title" class="text-base font-medium text-gray-900 text-center p-4">Applicant's Details</h3>
                <table class="w-full border-collapse rounded-lg overflow-hidden">
                    <tbody>
                        <tr>
                            <td class="border font-bold py-2 px-4 bg-green-300 w-60">Category:</td>
                            <td class="border py-2 px-4">{{ details.category }}</td>
                        </tr>
                        <tr>
                            <td class="border font-bold py-2 px-4 bg-green-300 w-60">Authorized Representative:</td>
                            <td class="border py-2 px-4">{{ details.authorized_rep }}</td>
                        </tr>
                        <tr>
                            <td class="border font-bold py-2 px-4 bg-green-300 w-60">Contact Number:</td>
                            <td class="border py-2 px-4">{{ details.contact_no }}</td>
                        </tr>
                        <tr>
                            <td class="border font-bold py-2 px-4 bg-green-300 w-60">Email:</td>
                            <td class="border py-2 px-4">{{ details.email }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
  
            <div
                class="
                    flex flex-shrink-0 justify-center gap-4
                    border-t bg-zinc-100 px-5 py-4
                "
                >
                <button @click="navigateToMandatoryReqFTTA(detail_id)" class="w-auto px-4 py-2 bg-green-800 text-white rounded-md hover:bg-green-300 hover:text-black">Next</button>
                <button @click="Exit" type="button" class="w-auto px-4 py-2 rounded-md hover:bg-red-700 bg-red-800 text-white">Close</button>
            </div>
        </div>
    </div>
  </template>
  
  <script>
  import { viewDetail } from '../../../../views/mtes/dashboards/FTAA-dashboard.vue';
  import axios from 'axios';
  import { API_BASE_URL } from '../../../../config'
  
  export default { 
    props: {
        detail_id: String,
    },
    data() {
        return {
            details: {},
        };
    },
    mounted() {
        this.fetchDetails();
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

            const hasBlankLines = /\n\s*\n/.test(normalizedText);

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
        calculateRowArea(detail) {
        return (
            (parseFloat(detail.area_hectares) || 0) +
            (parseFloat(detail.area_hectares1) || 0) +
            (parseFloat(detail.area_hectares2) || 0) +
            (parseFloat(detail.area_hectares3) || 0)
        );
        },
        Exit() {
            viewDetail.value = false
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
                det =>
                Number(det.id) === Number(this.detail_id)
            ) || {};
        } catch (error) {
            console.error(
            'Error fetching details:',
            error
            );

            this.details = {};
        }
        },

        navigateToMandatoryReqFTTA(detail_id) {
            this.$router.push({
                path: `/MandatoryRequirements/${detail_id}`
            });
        },
    }
  }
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
  margin: 0 0 10px 0;
  text-align: justify;
  text-justify: inter-word;
  overflow-wrap: anywhere;
  word-break: normal;
}

.others-paragraph:last-child {
  margin-bottom: 0;
}
</style>