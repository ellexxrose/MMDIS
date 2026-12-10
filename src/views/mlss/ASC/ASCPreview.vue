<!-- ASCPreview VUE -->

<template>
  <div class="max-w-4xl mx-auto p-10">
    <h1 class="text-2xl font-bold">
      Area Status Clearance Preview
    </h1>

    <p class="mt-2 text-gray-600">
      Case: {{ caseType }}
    </p>

    <div
      v-if="draftFound"
      class="mt-6 border rounded-lg bg-white p-6 shadow"
    >
      <div class="mb-4">
        <span class="font-semibold">Applicant:</span>
        {{ form.applicant || "N/A" }}
      </div>

      <div class="mb-4">
        <span class="font-semibold">Application Number:</span>
        {{ form.application_no || "N/A" }}
      </div>

      <div class="mb-4">
        <span class="font-semibold">Location:</span>
        {{ form.location || "N/A" }}
      </div>

      <div v-if="savedAt" class="text-sm text-gray-500">
        Draft saved: {{ formattedSavedAt }}
      </div>

      <div class="flex gap-3 mt-6">
        <button
          type="button"
          class="bg-gray-700 hover:bg-gray-800 text-white px-5 py-3 rounded"
          @click="backToForm"
        >
          Back to Form
        </button>

        <button
          type="button"
          class="bg-blue-700 hover:bg-blue-800 text-white px-5 py-3 rounded"
          @click="printPreview"
        >
          Print Preview
        </button>

        <button
            type="button"
            :disabled="isDownloading"
            class="bg-blue-700 hover:bg-blue-800 text-white px-5 py-3 rounded
                    disabled:opacity-50"
            @click="downloadWord"
            >
            {{ isDownloading ? "Generating Word..." : "Download Word" }}
        </button>
      </div>
    </div>

    <div
      v-else
      class="mt-6 border border-yellow-400 bg-yellow-50 p-5 rounded"
    >
      <p>No saved draft was found for {{ caseType }}.</p>

      <button
        type="button"
        class="mt-4 bg-gray-700 text-white px-5 py-2 rounded"
        @click="backToForm"
      >
        Return to Form
      </button>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { API_BASE_URL } from "../../../config";
export default {
  data() {
    return {
      caseType: this.$route.query.case || "",
      form: {
        applicant: "",
        application_no: "",
        location: ""
      },
      savedAt: "",
      isDownloading: false,
      draftFound: false
    };
  },

  computed: {
    draftKey() {
      return `ASC_DRAFT_${this.caseType || "UNKNOWN"}`;
    },

    formattedSavedAt() {
      if (!this.savedAt) {
        return "";
      }

      return new Date(this.savedAt).toLocaleString();
    }
  },

  mounted() {
    this.loadDraft();
  },

  methods: {
    async downloadWord() {
        this.isDownloading = true;

        try {
            const response = await axios.post(
            `${API_BASE_URL}/api/mlss/asc/download-word`,
            {
                case_type: this.caseType,
                applicant: this.form.applicant,
                application_no: this.form.application_no,
                location: this.form.location
            },
            {
                responseType: "blob"
            }
            );

            const blob = new Blob(
            [response.data],
            {
                type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            }
            );

            const downloadUrl = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = downloadUrl;
            link.download =
            `ASC-${this.caseType}-${this.form.application_no}.docx`;

            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => {
              URL.revokeObjectURL(downloadUrl);
            }, 1000);

            
        } catch (error) {
            console.error("Unable to generate Word document:", error);
            alert("Unable to generate the Word document.");
        } finally {
            this.isDownloading = false;
        }
        },
    loadDraft() {
      const storedDraft = localStorage.getItem(this.draftKey);

      if (!storedDraft) {
        return;
      }

      try {
        const draft = JSON.parse(storedDraft);

        this.form = {
          ...this.form,
          ...(draft.form || {})
        };

        this.savedAt = draft.savedAt || "";
        this.draftFound = true;
      } catch (error) {
        console.error("Unable to load ASC draft:", error);
      }
    },

    backToForm() {
      this.$router.push({
        path: "/mmd/mlss",
        query: {
          openASC: this.caseType
        }
      });
    },

    printPreview() {
      window.print();
    }
  }
};
</script>

<style scoped>
@media print {
  button {
    display: none;
  }
}
</style>