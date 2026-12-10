<!-- ASCForm VUE -->

<template>
  <div
    class="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
    @click.self="closeModal"
  >
    <div
      role="dialog"
      aria-modal="true"
      class="w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-xl bg-white shadow-2xl"
    >
      <!-- Modal header -->
      <div class="flex items-start justify-between border-b px-6 py-4">
        <div>
          <h1 class="text-2xl font-bold">
            Area Status Clearance
          </h1>

          <p class="mt-1 text-gray-600">
            Case: {{ caseType }}
          </p>
        </div>

        <button
          type="button"
          aria-label="Close form"
          class="rounded px-3 py-1 text-3xl text-gray-500 hover:bg-gray-100 hover:text-red-600"
          @click="closeModal"
        >
          &times;
        </button>
      </div>

      <!-- Scrollable modal content -->
      <form
        class="max-h-[calc(90vh-85px)] overflow-y-auto p-6"
        @submit.prevent="saveDraft(true)"
      >
<div class="space-y-6">
  <!-- Application details -->
  <section class="rounded-lg border p-5">
    <h2 class="mb-4 text-lg font-bold text-green-800">
      Application Details
    </h2>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div>
        <label class="mb-1 block font-semibold">Application No.</label>
          <input
            v-model.trim="form.application_no"
            type="text"
            class="w-full rounded border p-2"
          />
      </div>

      <div>
        <label class="mb-1 block font-semibold">Type of Application</label>
        <input
          v-model.trim="form.type_of_application"
          type="text"
          class="w-full rounded border p-2"
        />
      </div>

      <div>
        <label class="mb-1 block font-semibold">Endorsed By</label>
        <input
          v-model.trim="form.endorsed_by"
          type="text"
          class="w-full rounded border p-2"
        />
      </div>

      <div>
        <label class="mb-1 block font-semibold">Date Endorsed</label>
        <input
          v-model="form.date_endorsed"
          type="date"
          class="w-full rounded border p-2"
        />
      </div>

      <div>
        <label class="mb-1 block font-semibold">Date Received</label>
        <input
          v-model="form.date_received"
          type="date"
          class="w-full rounded border p-2"
        />
      </div>
    </div>
  </section>

  <!-- Applicant details -->
  <section class="rounded-lg border p-5">
    <h2 class="mb-4 text-lg font-bold text-green-800">
      Applicant Details and Business Address
    </h2>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div>
        <label class="mb-1 block font-semibold">Applicant<span class="text-red-600" aria-hidden="true">*</span></label>
          <input
            v-model.trim="form.applicant"
            type="text"
            required
            class="w-full rounded border p-2"
          />
      </div>

      <div>
        <label class="mb-1 block font-semibold">Contact No.</label>
        <input
          v-model.trim="form.contact_no"
          type="text"
          class="w-full rounded border p-2"
        />
      </div>

      <div>
        <label class="mb-1 block font-semibold">Business Name</label>
        <input
          v-model.trim="form.business_name"
          type="text"
          class="w-full rounded border p-2"
        />
      </div>

      <div>
        <label class="mb-1 block font-semibold">Address</label>
        <input
          v-model.trim="form.location"
          type="text"
          class="w-full rounded border p-2"
        />
      </div>
    </div>
  </section>

  <!-- Site description -->
  <section class="rounded-lg border p-5">
    <h2 class="mb-4 text-lg font-bold text-green-800">
      Quarry Site Description
    </h2>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div>
        <label class="mb-1 block font-semibold">Name of River</label>
        <input
          v-model.trim="form.river"
          type="text"
          class="w-full rounded border p-2"
        />
      </div>

      <div>
        <label class="mb-1 block font-semibold">Barangay</label>
        <input
          v-model.trim="form.barangay"
          type="text"
          class="w-full rounded border p-2"
        />
      </div>

      <div>
        <label class="mb-1 block font-semibold">City/Municipality</label>
        <input
          v-model.trim="form.city_municipality"
          type="text"
          class="w-full rounded border p-2"
        />
      </div>

      <div>
        <label class="mb-1 block font-semibold">Province</label>
        <input
          v-model.trim="form.province"
          type="text"
          class="w-full rounded border p-2"
        />
      </div>
    </div>
  </section>

  <!-- Sketch plan -->
  <section class="rounded-lg border p-5">
    <h2 class="mb-4 text-lg font-bold text-green-800">
      Sketch Plan
    </h2>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label class="mb-1 block font-semibold">Deputized GE</label>
          <input
            v-model.trim="form.deputized_ge"
            type="text"
            class="w-full rounded border p-2"
          />
        </div>

        <div>
          <label class="mb-1 block font-semibold">Date Surveyed</label>
          <input
            v-model="form.date_surveyed"
            type="date"
            class="w-full rounded border p-2"
          />
        </div>

        <div>
          <label class="mb-1 block font-semibold">Tie Point</label>
          <input
            v-model.trim="form.tie_point"
            type="text"
            class="w-full rounded border p-2"
          />
        </div>

        <div>
          <label class="mb-1 block font-semibold">Tie Line</label>
          <input
            v-model.trim="form.tie_line"
            type="text"
            class="w-full rounded border p-2"
          />
        </div>

        <div>
          <label class="mb-1 block font-semibold">
            Area Original (sq. m.)
          </label>
          <input
            v-model="form.area_original"
            type="number"
            min="0"
            step="any"
            class="w-full rounded border p-2"
          />
        </div>

        <div>
          <label class="mb-1 block font-semibold">
            Area Expansion (sq. m.)
          </label>
          <input
            v-model="form.area_expan"
            type="number"
            min="0"
            step="any"
            class="w-full rounded border p-2"
          />
        </div>

        <div>
          <label class="mb-1 block font-semibold">
            Area Total (sq. m.)
          </label>
          <input
            v-model="form.area_total"
            type="number"
            min="0"
            step="any"
            class="w-full rounded border p-2"
          />
        </div>
      </div>
    </section>

    <div class="col-span-full mt-4 border-t pt-4">
      <h3 class="mb-3 font-bold text-gray-800">
        Corner Coordinates
      </h3>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-4">

        <div>
          <label class="mb-1 block font-semibold">
            Latitude
          </label>

          <input
            v-model.trim="form.latitude"
            type="text"
            placeholder="Example: 8°15'09.70&quot; N"
            class="w-full rounded border p-2"
          />
        </div>

        <div>
          <label class="mb-1 block font-semibold">
            Longitude
          </label>

          <input
            v-model.trim="form.longitude"
            type="text"
            placeholder="Example: 125°16'10.10&quot; E"
            class="w-full rounded border p-2"
          />
        </div>

        <div>
          <label class="mb-1 block font-semibold">
            Remarks
          </label>

          <input
            v-model.trim="form.remarks"
            type="text"
            placeholder="Example: Downstream"
            class="w-full rounded border p-2"
          />
        </div>
      </div>
    </div>

    <!-- Documents submitted -->
    <section class="rounded-lg border p-5">
      <h2 class="mb-4 text-lg font-bold text-green-800">
        Documents Submitted
      </h2>

      <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div
          v-for="document in documentOptions"
          :key="document.key"
          class="flex items-center justify-between gap-4 rounded border p-3"
        >
          <span class="text-sm font-medium">
            {{ document.label }}
          </span>

          <div class="flex items-center gap-3">
            <label
              class="flex cursor-pointer items-center gap-1 text-green-700"
              title="Submitted"
            >
              <input
                v-model="form.documents_submitted[document.key]"
                type="radio"
                :name="`document-${document.key}`"
                value="check"
              />

              <span class="text-xl font-bold">✓</span>
            </label>

            <label
              class="flex cursor-pointer items-center gap-1 text-red-700"
              title="Not submitted"
            >
              <input
                v-model="form.documents_submitted[document.key]"
                type="radio"
                :name="`document-${document.key}`"
                value="x"
              />

              <span class="text-xl font-bold">✗</span>
            </label>

            <button
              type="button"
              class="text-xs text-gray-500 hover:text-gray-900"
              @click="form.documents_submitted[document.key] = ''"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      <div class="mt-4 grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto]">
        <div>
          <label class="mb-1 block font-semibold">
            Other Document
          </label>

          <input
            v-model.trim="form.other_document"
            type="text"
            placeholder="Enter another document"
            class="w-full rounded border p-2"
          />
        </div>

        <div class="flex items-end gap-4 pb-2">
          <label class="flex cursor-pointer items-center gap-1 text-green-700">
            <input
              v-model="form.other_document_status"
              type="radio"
              name="other-document-status"
              value="check"
            />
            <span class="text-xl font-bold">✓</span>
          </label>

          <label class="flex cursor-pointer items-center gap-1 text-red-700">
            <input
              v-model="form.other_document_status"
              type="radio"
              name="other-document-status"
              value="x"
            />
            <span class="text-xl font-bold">✗</span>
          </label>
        </div>
      </div>
    </section>

    <!-- Preparation -->
    <section class="rounded-lg border p-5">
      <h2 class="mb-4 text-lg font-bold text-green-800">
        Preparation Details
      </h2>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label class="mb-1 block font-semibold">Prepared By</label>
          <input
            v-model.trim="form.prepared_by"
            type="text"
            class="w-full rounded border p-2"
          />
        </div>

        <div>
          <label class="mb-1 block font-semibold">Date Prepared</label>
          <input
            v-model="form.date_prepared"
            type="date"
            class="w-full rounded border p-2"
          />
        </div>
      </div>
    </section>
  </div>

        <div
          class="sticky bottom-0 mt-8 flex flex-wrap items-center gap-3 border-t bg-white py-4"
        >
          <button
            type="submit"
            class="rounded bg-green-700 px-5 py-3 text-white hover:bg-green-800"
          >
            Save Draft
          </button>

          <button
            type="button"
            :disabled="isDownloading"
            class="rounded bg-blue-700 px-5 py-3 text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
            @click="downloadWord"
          >
            {{ isDownloading ? "Generating Word..." : "Download Word" }}
          </button>

          <span v-if="savedAt" class="text-sm text-green-700">
            Draft saved at {{ formattedSavedAt }}
          </span>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { API_BASE_URL } from "../../../config";


export default {
  props: {
    caseType: {
      type: String,
      required: true
    }
  },

  emits: ["close"],


  data() {
    return {
      documentOptions: [
        { key: "benro_endorsement", label: "BENRO Endorsement" },
        { key: "mylar_sketch_plan", label: "1 Mylar Sketch Plan" },
        { key: "blueprint_sketch_plan", label: "2 Blueprint Sketch Plan" },
        { key: "lot_data_computation", label: "Lot Data Computation" },
        { key: "traverse_computation", label: "Traverse Computation" },
        { key: "field_notes_cover", label: "Field Notes and Cover" },
        { key: "v37", label: "V-37" },
        { key: "cadastral_map", label: "Cadastral Map" },
        { key: "geotagged_photos", label: "Geo-tagged Photos" },
        {
          key: "lgu_report",
          label: "LGU Investigation/Verification Report"
        },
        {
          key: "tax_declaration",
          label: "Tax Declaration/Lot Title"
        },
        { key: "ecopy_td", label: "E-copy of TD" }
      ],

      form: {
        application_no: "",
        type_of_application: "",
        endorsed_by: "",
        date_endorsed: "",
        date_received: "",

        applicant: "",
        contact_no: "",
        business_name: "",
        location: "",

        river: "",
        barangay: "",
        city_municipality: "",
        province: "",

        deputized_ge: "",
        date_surveyed: "",
        tie_point: "",
        tie_line: "",
        area_original: "",
        area_expan: "",
        area_total: "",
        latitude: "",
        longitude: "",
        remarks: "",

        // This must be inside form
        documents_submitted: {
          benro_endorsement: "",
          mylar_sketch_plan: "",
          blueprint_sketch_plan: "",
          lot_data_computation: "",
          traverse_computation: "",
          field_notes_cover: "",
          v37: "",
          cadastral_map: "",
          geotagged_photos: "",
          lgu_report: "",
          tax_declaration: "",
          ecopy_td: ""
        },

        other_document: "",
        other_document_status: "",

        prepared_by: "",
        date_prepared: ""
      },

      savedAt: "",
      saveTimer: null,
      isDownloading: false
    };
  },

  computed: {
    draftKey() {
      return `ASC_DRAFT_${this.caseType}`;
    },

    formattedSavedAt() {
      return this.savedAt
        ? new Date(this.savedAt).toLocaleTimeString()
        : "";
    }
  },

  watch: {
    form: {
      deep: true,
      handler() {
        clearTimeout(this.saveTimer);

        this.saveTimer = setTimeout(() => {
          this.saveDraft(false);
        }, 700);
      }
    }
  },

  mounted() {
    this.loadDraft();
    window.addEventListener("keydown", this.handleKeydown);
  },

  beforeUnmount() {
    clearTimeout(this.saveTimer);
    window.removeEventListener("keydown", this.handleKeydown);
  },

  methods: {

    async downloadWord() {
    
      const missingFields = [];


      if (!this.form.applicant?.trim()) {
        missingFields.push("Applicant");
      }

      if (missingFields.length > 0) {
        alert(
          "Please complete the following required fields:\n\n" +
          missingFields.join("\n")
        );

        return;
      }




      this.saveDraft(false);
      this.isDownloading = true;

      try {
        const response = await axios.post(
          `${API_BASE_URL}/api/mlss/asc/download-word`,
          {
            case_type: this.caseType,
            ...this.form
          },
          {
            responseType: "blob"
          }
        );

        const blob = new Blob([response.data], {
          type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        });

        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = downloadUrl;
        link.download =
          `ASC-${this.caseType}-${this.form.application_no || "draft"}.docx`;

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => {
          URL.revokeObjectURL(downloadUrl);
        }, 30000);
      } catch (error) {
        console.error("Unable to generate Word document:", error);
        alert("Unable to generate the Word document.");
      } finally {
        this.isDownloading = false;
      }
    },
    saveDraft(showMessage = true) {
      this.savedAt = new Date().toISOString();

      localStorage.setItem(
        this.draftKey,
        JSON.stringify({
          caseType: this.caseType,
          form: this.form,
          savedAt: this.savedAt
        })
      );

      if (showMessage) {
        alert("Draft saved successfully.");
      }
    },

    loadDraft() {
      const storedDraft = localStorage.getItem(this.draftKey);

      if (!storedDraft) {
        return;
      }

      try {
        const draft = JSON.parse(storedDraft);

        const savedForm =
          draft.form && typeof draft.form === "object"
            ? draft.form
            : {};

        const savedDocuments =
          savedForm.documents_submitted &&
          typeof savedForm.documents_submitted === "object"
            ? savedForm.documents_submitted
            : {};

        this.form = {
          ...this.form,
          ...savedForm,

          documents_submitted: {
            ...this.form.documents_submitted,
            ...savedDocuments
          }
        };

        this.savedAt = draft.savedAt || "";
      } catch (error) {
        console.error("Unable to load ASC draft:", error);
      }
    },

    closeModal() {
      // Save automatically before closing
      this.saveDraft(false);
      this.$emit("close");
    },

    handleKeydown(event) {
      if (event.key === "Escape") {
        this.closeModal();
      }
    },

  }
};
</script>