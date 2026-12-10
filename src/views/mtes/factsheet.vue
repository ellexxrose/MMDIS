<!-- MANDATORY FACTSHEET -->
<template>
    <!-- PAGE 1 -->
    <div v-if="showThisPage(1)" id="page-001" class="bg-white border-t flex flex-col items-stretch h-[297mm]" style="width: 100%; max-width: 816px; position: relative; overflow: hidden;">
      <img src="../../assets/icons/Header.png" class="flex" style="padding: 0px 20px" />

      <p class="mt-4 text-sm font-bold text-center" style="letter-spacing: 3px;">
        FACT SHEET / EVALUATION SHEET
      </p>

      <p class="mt-1 text-xs text-center font-semibold uppercase">
        <span class="font-normal">
          {{ formatApplication(detail.application) || '—' }}
        </span>
      </p>

      <div class="flex flex-col flex-1 ml-16">
        <!-- I. APPLICATION DETAILS -->
        <div>
          <p class="font-bold text-left text-xs mt-10 mb-4" style="letter-spacing: 3px;">
            {{ sectionNumber('application') }}.&nbsp;&nbsp;APPLICATION DETAILS
          </p>

          <table class="w-11/12 border border-gray-300 table-fixed" style="font-size: 10px;">
            <tbody>
              <tr>
                <td class="px-2 py-1 font-bold border border-gray-300 text-left w-72">NAME OF APPLICANT:</td>
                <td class="px-2 py-1 border border-gray-300 text-left">{{ detail.tenement_name }}</td>
              </tr>
              <tr>
                <td class="px-2 py-1 font-bold border border-gray-300 text-left">APPLICATION NUMBER:</td>
                <td class="px-2 py-1 border border-gray-300 text-left">{{ detail.tenement_number || '' }}</td>
              </tr>
              <tr>
                <td class="px-2 py-1 font-bold border border-gray-300 text-left">LOCATION:</td>
                <td class="px-2 py-1 border border-gray-300 text-left whitespace-pre-wrap break-words">
                  {{ formatLocation(detail) }}
                </td>
              </tr>
              <tr>
                <td class="px-2 py-1 font-bold border border-gray-300 text-left">COMMODITY:</td>
                <td class="px-2 py-1 border border-gray-300 text-left">{{ detail.commodity }}</td>
              </tr>
              <tr>
                <td class="px-2 py-1 font-bold border border-gray-300 text-left">
                  TOTAL AREA (HECTARES):
                </td>
                <td class="px-2 py-1 border border-gray-300 text-left">
                  {{ calculateTotalArea(detail) }}
                </td>
              </tr>
              <tr>
                <td class="px-2 py-1 font-bold border border-gray-300 text-left">DATE FILED:</td>
                <td class="px-2 py-1 border border-gray-300 text-left">{{ detail.date_filed }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- II. APPLICANT'S DETAILS -->
        <div>
          <p class="font-bold text-left text-xs mt-8 mb-4" style="letter-spacing: 3px;">
            {{ sectionNumber('applicant') }}.&nbsp;&nbsp;APPLICANT'S DETAILS
          </p>

          <table class="w-11/12 border border-gray-300 table-fixed" style="font-size: 10px;">
            <tbody>
              <tr>
                <td class="px-2 py-1 font-bold border border-gray-300 text-left w-72">CATEGORY:</td>
                <td class="px-2 py-1 border border-gray-300 text-left">{{ detail.category }}</td>
              </tr>
              <tr>
                <td class="px-2 py-1 font-bold border border-gray-300 text-left">AUTHORIZED REPRESENTATIVE:</td>
                <td class="px-2 py-1 border border-gray-300 text-left">{{ detail.authorized_rep }}</td>
              </tr>
              <tr>
                <td class="px-2 py-1 font-bold border border-gray-300 text-left">CONTACT NUMBER:</td>
                <td class="px-2 py-1 border border-gray-300 text-left">{{ detail.contact_no }}</td>
              </tr>
              <tr>
                <td class="px-2 py-1 font-bold border border-gray-300 text-left">EMAIL ADDRESS:</td>
                <td class="px-2 py-1 border border-gray-300 text-left">{{ detail.email }}</td>
              </tr>

            </tbody>
          </table>


          <!-- OTHERS - SEPARATE FULL-WIDTH SECTION -->
          <div
              v-if="mainOthersText"
              class="w-11/12 mt-5"
              >
              <p
                class="font-bold text-left text-xs mb-2"
                style="letter-spacing: 2px;"
              >
                OTHERS
              </p>

            <div class="others-section">
              <div class="others-content">
                <p
                  v-for="(paragraph, index) in getOthersParagraphs(mainOthersText)"
                  :key="index"
                  class="others-paragraph"
                >
                  {{ paragraph }}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div class="flex justify-center mt-auto pt-6 pb-4">
        <img src="../../assets/icons/Footer.png" style="width: 80%;" />
      </div>
    </div>

    <!-- OTHERS CONTINUATION PAGES -->
          <template
            v-for="(othersText, pageIndex) in othersOverflowPages"
            :key="'others-page-' + pageIndex"
            >
            <div
              :id="`page-others-${pageIndex + 1}`"
              v-if="showThisPage(pageIndex + 2)"
              class="bg-white border-t flex flex-col h-[297mm]"
              style="
                width: 100%;
                max-width: 816px;
                position: relative;
                overflow: hidden;
              "
              >
              <img
                src="../../assets/icons/Header.png"
                class="flex"
                style="padding: 0 20px"
              />

              <div class="flex flex-col flex-1 ml-16 mt-8">
                <p class="font-bold text-left text-xs mb-4" style="letter-spacing: 3px;">
                  OTHERS
                </p>
                <div class="w-11/12">
                  <div class="others-section others-continuation-section">

                    <div class="others-content">

                      <p
                        v-for="(paragraph, paragraphIndex) in getOthersParagraphs(othersText)"
                        :key="paragraphIndex"
                        class="others-paragraph"
                      >
                        {{ paragraph }}
                      </p>

                    </div>

                  </div>
                </div>
              </div>

              <div class="flex justify-center mt-auto pt-6 pb-4">
                <img
                  src="../../assets/icons/Footer.png"
                  style="width: 80%;"
                />
              </div>
            </div>
          </template>




      <!-- CHRONOLOGY PAGES -->
      <template
        v-for="(chunk, pageIndex) in chronologyPages"
        :key="'chronology-page-' + pageIndex"
      >
        <div
          :id="`page-chron-${pageIndex + 1}`"
          v-if="showThisPage(
            othersOverflowPages.length +
            pageIndex +
            2
          )"
          class="bg-white border-t flex flex-col h-[297mm]"
          style="
            width: 100%;
            max-width: 816px;
            position: relative;
            overflow: hidden;
          "
        >
          <img
            src="../../assets/icons/Header.png"
            class="flex"
            style="padding: 0 20px"
          />

          <div class="flex flex-col flex-1 ml-16 mt-8">
            <div>
              <p
                class="font-bold text-left text-xs mt-2 mb-4"
                style="letter-spacing: 3px;"
              >
                {{ sectionNumber('chronology') }}.&nbsp;&nbsp;CHRONOLOGY (APPLICATION PERIOD)
              </p>

              <table
                v-if="chunk.length > 0"
                class="w-11/12 border border-gray-300 table-fixed"
                style="font-size: 10px;"
              >
                <thead>
                  <tr>
                    <th
                      class="px-2 py-1 font-bold border border-gray-300 text-center w-1/4"
                    >
                      Date
                    </th>

                    <th
                      class="px-2 py-1 font-bold border border-gray-300 text-center"
                    >
                      Remarks
                    </th>
                  </tr>
                </thead>

                <tbody>
                  <tr
                    v-for="(item, index) in chunk"
                    :key="'chronology-' + pageIndex + '-' + index"
                  >
                    <td
                      class="px-2 py-1 border border-gray-300 text-left align-top whitespace-pre-wrap break-words"
                    >
                      {{ item.date }}
                    </td>

                  <td
                    class="
                      px-2 py-1
                      border border-gray-300
                      text-justify
                      align-top
                      whitespace-pre-wrap
                      break-words
                    "
                  >
                    {{ item.remarks }}
                  </td>
                  </tr>
                </tbody>
              </table>

              <p v-else class="text-xs text-gray-500">
                No records available
              </p>
            </div>
          </div>

          <div class="flex justify-center mt-auto pt-6 pb-4">
            <img
              src="../../assets/icons/Footer.png"
              style="width: 80%;"
            />
          </div>
        </div>
      </template>

    <!-- REQUIREMENT PAGES -->
    <template v-for="(reqChunk, pageIndex) in requirementPages" :key="'req-page-' + pageIndex">
    <div
          :id="`page-req-${pageIndex + 1}`"
          v-if="showThisPage(
            othersOverflowPages.length +
            chronologyPages.length +
            pageIndex +
            2
          )"
          class="bg-white border-t flex flex-col h-[297mm]"
          style="width: 100%; max-width: 816px; position: relative; overflow: hidden;"
        >
        <img src="../../assets/icons/Header.png" class="flex" style="padding: 0px 20px" />

    <div class="flex flex-col flex-1 ml-16 mt-8">
      <div>
        <p class="font-bold text-left text-xs mt-2 mb-4" style="letter-spacing: 3px;">
          {{ sectionNumber('requirements') }}.&nbsp;&nbsp;MANDATORY REQUIREMENTS
        </p>

        <table class="w-11/12 border border-gray-300 table-fixed" style="font-size: 10px;">
          <thead>
            <tr class="text-center">
              <th class="border px-2 py-1 align-middle font-bold" style="width: 40%;">Requirement</th>
              <th v-if="!viewMode" class="border px-2 py-1 align-middle font-bold" style="width: 18%;">Uploads</th>
              <th class="border px-2 py-1 align-middle font-bold" :style="viewMode ? 'width: 30%;' : 'width: 21%;'">Remarks / Status</th>
              <th class="border px-2 py-1 align-middle font-bold" :style="viewMode ? 'width: 30%;' : 'width: 21%;'">Recommendation</th>
            </tr>
          </thead>
            <tbody>
              <template
                v-for="(req, index) in reqChunk"
                :key="req.id || `req-${pageIndex}-${index}`"
              >
                <!-- SECTION HEADER -->
                  <tr
                    v-if="req.row_type === 'header'"
                    class="requirement-print-row bg-gray-200"
                  >
                  <td
                    :colspan="viewMode ? 3 : 4"
                    class="
                      border border-gray-300
                      px-2 py-2
                      text-left font-bold uppercase
                    "
                  >
                    {{ req.requirement_text }}
                  </td>
                </tr>

                <!-- NORMAL REQUIREMENT -->
                <tr
                  v-else
                  class="requirement-print-row"
                >
                  <td
                    class="
                      border border-gray-300
                      px-2 py-2
                      text-left align-top
                      whitespace-pre-wrap break-words leading-tight
                    "
                  >
                    {{ getRequirementDisplayNumber(pageIndex, index) }}.
                    {{ req.requirement_text }}
                  </td>

                  <td
                    v-if="!viewMode"
                    class="
                      border border-gray-300
                      px-2 py-2 text-left align-top
                    "
                  >
                    <div
                      v-for="file in (req.uploads || [])"
                      :key="file.id || file.file_name"
                      class="whitespace-pre-wrap break-words leading-tight"
                    >
                      *{{ file.file_name }}
                    </div>
                  </td>

                  <td
                    class="
                      border border-gray-300
                      px-2 py-2
                      text-left align-top
                      whitespace-pre-wrap break-words leading-tight
                    "
                  >
                    {{ req.remarks }}
                  </td>

                  <td
                    class="
                      border border-gray-300
                      px-2 py-2
                      text-left align-top
                      whitespace-pre-wrap break-words
                      leading-tight text-red-600
                    "
                  >
                    {{ req.recommendation }}
                  </td>
                </tr>
              </template>

              <tr v-if="reqChunk.length === 0">
                <td
                  :colspan="viewMode ? 3 : 4"
                  class="
                    border border-gray-300
                    px-2 py-2 text-center text-gray-500
                  "
                >
                  No requirements
                </td>
              </tr>
            </tbody>
        </table>
      </div>
    </div>

    <div class="flex justify-center mt-auto pt-6 pb-4">
      <img src="../../assets/icons/Footer.png" style="width: 80%;" />
      </div>
    </div>
  </template>


      

    <!-- SUMMARY PAGES -->
    <template v-for="(sumChunk, pageIndex) in summaryPages" :key="'sum-page-' + pageIndex">
      <div
        :id="`page-sum-${pageIndex + 1}`"
        v-if="showThisPage(
          othersOverflowPages.length +
          chronologyPages.length +
          requirementPages.length +
          pageIndex +
          2
        )"
        class="bg-white border-t flex flex-col h-[297mm]"
        style="width: 100%; max-width: 816px; position: relative; overflow: hidden;"
      >
      <img src="../../assets/icons/Header.png" class="flex" style="padding: 0px 20px" />

  <div class="flex flex-col flex-1 ml-16">
    <div>
      <p class="font-bold text-left text-xs mt-8 mb-4" style="letter-spacing: 3px;">
        {{ sectionNumber('summary') }}.&nbsp;&nbsp;SUMMARY OF LACKING REQUIREMENTS
      </p>

      <table class="w-11/12 border border-gray-300 table-fixed" style="font-size: 10px;">
        <thead>
          <tr class="text-center">
            <th class="border px-2 py-1 align-middle font-bold" style="width: 50%;">Requirement</th>
            <th class="border px-2 py-1 align-middle font-bold" style="width: 50%;">Recommendation or Lacking Submission</th>
          </tr>
          </thead>
          <tbody>
            <template
              v-for="(req, index) in sumChunk"
              :key="'summary-' + pageIndex + '-' + index"
            >
              <!-- SUMMARY SECTION HEADER -->
              <tr
                v-if="req.row_type === 'header'"
                class="bg-gray-200"
              >
                <td
                  colspan="2"
                  class="
                    border border-gray-300
                    px-2 py-2
                    text-left font-bold uppercase
                  "
                >
                  {{ req.requirement_text }}
                </td>
              </tr>

              <!-- NORMAL SUMMARY REQUIREMENT -->
              <tr v-else>
                <td
                  class="
                    border border-gray-300
                    px-2 py-2
                    text-left align-top
                    whitespace-pre-wrap break-words leading-tight
                  "
                >
                  {{ getSummaryDisplayNumber(pageIndex, index) }}.
                  {{ req.requirement_text }}
                </td>

                <td
                  class="
                    border border-gray-300
                    px-2 py-2
                    text-left align-top
                    whitespace-pre-wrap break-words
                    leading-tight text-red-600
                  "
                >
                  {{ req.recommendation }}
                </td>
              </tr>
            </template>

            <tr v-if="sumChunk.length === 0">
              <td
                colspan="2"
                class="
                  border border-gray-300
                  px-2 py-2 text-center text-gray-500
                "
              >
                No summary items
              </td>
            </tr>
          </tbody>
      </table>
    </div>
  </div>

<div class="flex justify-center mt-auto pt-6 pb-4">
<img src="../../assets/icons/Footer.png" style="width: 80%;" />
</div>
</div>
    </template>


      

    <!-- STATUS / OVERALL / SIGNATURE PAGES -->
    <template v-for="(sigPage, pageIndex) in statusSignaturePages" :key="'status-page-' + pageIndex">
  <div
    :id="pageIndex === 0 ? 'page-status' : `page-status-${pageIndex + 1}`"
    v-if="showThisPage(
      othersOverflowPages.length +
      chronologyPages.length +
      requirementPages.length +
      summaryPages.length +
      pageIndex +
      2
    )"
    class="bg-white border-t flex flex-col h-[297mm]"
    style="width: 100%; max-width: 816px; position: relative; overflow: hidden;"
  >
  <img src="../../assets/icons/Header.png" class="flex" style="padding: 0px 20px" />

<div class="flex flex-col flex-1 ml-16">
  <!-- Only first status/signature page shows status + overall -->
  <template v-if="pageIndex === 0">
    <div>
      <p class="font-bold text-left text-xs mt-8 mb-4" style="letter-spacing: 3px;">
        {{ sectionNumber('status') }}.&nbsp;&nbsp;STATUS OF THE APPLICATION
      </p>

      <table class="w-11/12 border border-gray-300 table-fixed" style="font-size: 10px;">
        <thead>
          <tr class="text-center">
            <th class="border px-2 py-1 font-bold w-1/2">Field</th>
            <th class="border px-2 py-1 font-bold w-1/2">Remarks / Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="px-2 py-1 border border-gray-300 text-left align-top">Status</td>
            <td class="px-2 py-1 border border-gray-300 text-left align-top whitespace-pre-wrap break-words">
              <span>{{ detail.status }}</span>
              <span v-if="detail.status === 'On-going Process'" class="italic block mt-1">
                {{ detail.stage_of_processing }}
              </span>
            </td>
          </tr>
          <tr v-if="detail.status === 'Issued' && detail.expiration_date">
            <td class="px-2 py-1 border border-gray-300 text-left align-top">Expiration Date</td>
            <td class="px-2 py-1 border border-gray-300 text-left align-top whitespace-pre-wrap break-words">
              {{ detail.expiration_date }}
            </td>
          </tr>
          <tr v-if="detail.status === 'Issued' && detail.renewal">
            <td class="px-2 py-1 border border-gray-300 text-left align-top">Renewal</td>
            <td class="px-2 py-1 border border-gray-300 text-left align-top whitespace-pre-wrap break-words">
              {{ detail.renewal }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div>
      <p class="font-bold text-left text-xs mt-8 mb-4" style="letter-spacing: 3px;">
        {{ sectionNumber('overall') }}.&nbsp;&nbsp;OVERALL REMARKS / RECOMMENDATIONS
      </p>

      <table class="w-11/12 border border-gray-300 table-fixed" style="font-size: 10px;">
        <thead>
          <tr class="text-center">
            <th class="border px-2 py-1 align-middle font-bold" style="width: 40%;">Field</th>
            <th class="border px-2 py-1 align-middle font-bold" style="width: 60%;">Remarks / Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="px-2 py-2 border border-gray-300 text-left align-top">
              Overall Remarks / Status / Recommendation
            </td>
            <td class="px-2 py-2 border border-gray-300 text-left align-top whitespace-pre-wrap break-words">
              {{ overallvalue }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </template>

  <!-- Signatures -->
  <div :class="pageIndex === 0 ? 'mt-8' : 'mt-12'">
    <p class="font-bold text-left text-xs mb-4" style="letter-spacing: 3px;">
      {{ sectionNumber('signature') }}.&nbsp;&nbsp;SIGNATURES
      <span v-if="statusSignaturePages.length > 1">
        ({{ pageIndex + 1 }} of {{ statusSignaturePages.length }})
      </span>
    </p>

    <!-- Prepared by -->
    <div class="signature-block" v-if="sigPage.prepared.length">
      <p class="signature-title text-left">Prepared by:</p>
      <div class="signature-grid">
        <div
          v-for="(p, i) in sigPage.prepared"
          :key="'prep-' + pageIndex + '-' + i"
          class="signature-item"
        >
          <p class="signature-name with-line">{{ p.name }}</p>
          <p class="signature-role">{{ p.designation }}</p>
        </div>
      </div>
    </div>

    <!-- Received by -->
    <div class="signature-block" v-if="sigPage.received.length">
      <p class="signature-title text-left">Received by:</p>
      <div class="signature-grid">
        <div
          v-for="(p, i) in sigPage.received"
          :key="'rec-' + pageIndex + '-' + i"
          class="signature-item"
        >
          <p class="signature-name with-line">{{ p.name }}</p>
          <p class="signature-role">{{ p.designation }}</p>
        </div>
      </div>
    </div>

    <!-- Received / Noted by -->
    <div class="signature-block" v-if="sigPage.receivedNoted.length">
      <p class="signature-title text-left">Received / Noted by:</p>
      <div class="signature-grid">
        <div
          v-for="(p, i) in sigPage.receivedNoted"
          :key="'note-' + pageIndex + '-' + i"
          class="signature-item"
        >
          <p class="signature-name with-line">{{ p.name }}</p>
          <p class="signature-role">{{ p.designation }}</p>
        </div>
      </div>
    </div>

    <div
      v-if="!sigPage.prepared.length && !sigPage.received.length && !sigPage.receivedNoted.length"
      class="text-xs text-gray-500"
    >
      
    </div>
  </div>
</div>

<div class="flex justify-center mt-auto pt-6 pb-4">
<img src="../../assets/icons/Footer.png" style="width: 80%;" />
</div>
</div>

</template>

 

    <!-- PAGE CONTROLS -->
    <div class="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white p-4 rounded-lg shadow-xl border z-50 flex items-center gap-4 max-w-md">
      <div class="flex items-center gap-2 text-xs">
        <label class="font-medium">Preview:</label>
        <select v-model="previewMode" @change="onPreviewModeChange" class="border px-2 py-1 rounded text-xs">
          <option value="single">Single Page</option>
        </select>
      </div>
  
      <div class="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white p-4 rounded-lg shadow-xl border z-50 flex items-center gap-4 max-w-md">
        <div class="flex items-center gap-2 text-sm font-medium">
        <span>Page</span>
        <input
          v-model.number="currentPage"
          @change="goToPage(currentPage)"
          type="number"
          :min="1"
          :max="totalPages"
          class="w-16 border px-2 py-1 rounded text-center"
        />
        <span>of {{ totalPages }}</span>
        <button
          @click="goBack"
          :disabled="currentPage <= 1"
          class="px-3 py-1 bg-blue-500 text-white rounded disabled:opacity-50"
        >
          ←
        </button>
        <button
          @click="goNext"
          :disabled="currentPage >= totalPages"
          class="px-3 py-1 bg-blue-500 text-white rounded disabled:opacity-50"
        >
          →
        </button>
      </div>

      <button
        type="button"
        @click="downloadWord('initial', applicationType)"
        :disabled="isDownloadingWord"
        class="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-2 rounded"
      >
        {{
          isDownloadingWord
            ? 'Preparing Word...'
            : 'Download Word'
        }}
      </button>
    </div>
    </div>
  </template>

  <script>
  import html2pdf from 'html2pdf.js';
  import jsPDF from 'jspdf';
  import axios from 'axios';
  import { API_BASE_URL } from '../../config';

  export default {
    props: {
      detail_id: String,
    },

    data() {
      return {
        
        preparedBy: [],
        receivedBy: [],
        receivedNotedBy: [],
        details: [],
        overallvalue: '',
        requirements: [],
        chronology: [],
        currentPage: 1,
        forceRenderPages: false,
        viewMode: true,
        isDownloadingWord: false,
        previewMode: 'single',  // New: 'all' | 'single'
      };
    },

    computed: {

    applicationType() {
      const application = String(
        this.detail?.application || ''
      )
        .trim()
        .toLowerCase();

      const aliases = {
        ep: 'ep',
        'exploration permit': 'ep',

        ftta: 'ftaa',
        ftaa: 'ftaa',
        'financial or technical assistance agreement': 'ftaa',

        mpsa: 'mpsa',
        'mineral production sharing agreement': 'mpsa',

        isg: 'isag',
        isag: 'isag',
        'industrial sand and gravel permit': 'isag',
        'industrial sand and gravel': 'isag',

        mpp: 'mpp',
        'mineral processing permit': 'mpp',

        otp: 'otp',
        'ore transport permit': 'otp',

        dmb: 'dmb',
        'declaration of minahang bayan': 'dmb',

        ssmc: 'ssmc',
        'small-scale mining contract': 'ssmc',

        mpl: 'mpl',
        "mineral processor's license": 'mpl',
        'mineral processor’s license': 'mpl',

        amtrd: 'amtrd',
        'accreditation as mineral trader, retailer, and dealer':
          'amtrd',

        moep: 'moep',
        'mineral ore export permit': 'moep',
      };

      return aliases[application] || '';
    },
      showAllPages() {
        return this.previewMode === 'all' || this.forceRenderPages;
      },

      chronologyItems() {
      return (this.chronology || [])
        .map((item, index) => ({
          id: item.id || index + 1,
          date: item.date || item.chronology_date || '',
          remarks: item.remarks || item.chronology_remarks || ''
        }))
        .filter(item => {
          const hasDate = String(item.date || '').trim() !== ''
          const hasRemarks = String(item.remarks || '').trim() !== ''
          return hasDate || hasRemarks
        })
    },
      allPages() {
        const pages = [];

        pages.push({
          id: 'page-001',
          type: 'main'
        });

        this.othersOverflowPages.forEach((text, index) => {
          pages.push({
            id: `page-others-${index + 1}`,
            type: 'others',
            text,
            index
          });
        });

        this.chronologyPages.forEach((chunk, index) => {
          pages.push({
            id: `page-chron-${index + 1}`,
            type: 'chronology',
            chunk,
            index
          });
        });

        this.requirementPages.forEach((chunk, index) => {
          pages.push({
            id: `page-req-${index + 1}`,
            type: 'requirement',
            chunk,
            index
          });
        });

        this.summaryPages.forEach((chunk, index) => {
          pages.push({
            id: `page-sum-${index + 1}`,
            type: 'summary',
            chunk,
            index
          });
        });

        this.statusSignaturePages.forEach((chunk, index) => {
          pages.push({
            id: index === 0 ? 'page-status' : `page-status-${index + 1}`,
            type: 'status',
            chunk,
            index
          });
        });

        return pages;
      },

      detail() {
        return this.details[0] || {};
      },


      othersPages() {
        const text = this.formatOthers(this.detail.others);

        return this.splitOthersIntoPages(text);
      },

      mainOthersText() {
        return this.othersPages[0] || '';
      },

      othersOverflowPages() {
        return this.othersPages.slice(1);
      },

      chronologyPages() {
        const chunks = this.chunkChronologyByWeight(
          this.chronologyItems,
          42
        );

        return chunks.length ? chunks : [[]];
      },

      requirementPages() {
        const chunks = this.chunkRequirementsByWeight(
          this.requirements,
          40
        )

        return chunks.length ? chunks : [[]]
      },

      summaryItems() {
        return this.requirements.map(req => ({
          id: req.id,

          requirement_text:
            req.requirement_text || '',

          row_type:
            req.row_type === 'header'
              ? 'header'
              : 'requirement',

          recommendation:
            req.row_type === 'header'
              ? ''
              : (req.recommendation || '')
        }));
      },

      summaryPages() {
        const chunks = this.chunkSummaryByWeight(
          this.summaryItems,
          50
        );

        return chunks.length
          ? chunks
          : [[]];
      },

      statusSignaturePages() {
        const pages = this.buildStatusSignaturePages();
        return pages.length ? pages : [{ prepared: [], received: [], receivedNoted: [] }];
      },

      allPageIds() {
        return this.allPages.map(page => page.id);
      },

      totalPages() {
        return this.allPages.length;
      },
    },

    methods: {

      async downloadWord(mode = 'initial', applicationType = '') {
        const detailId =
          this.$route.params.detail_id ||
          this.detail_id;

        if (!detailId) {
          alert('Application ID is unavailable.');
          return;
        }

        if (!applicationType) {
          console.error(
            'Unknown application:',
            this.detail?.application
          );

          alert(
            `Application type is unavailable: ${
              this.detail?.application || 'blank'
            }`
          );

          return;
        }

        this.isDownloadingWord = true;

        try {
          const response = await axios.get(
            `${API_BASE_URL}/api/factsheets/${mode}/${applicationType}/${detailId}/word`,
            {
              responseType: 'blob',
            }
          );

          const blob = new Blob([response.data], {
            type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          });

          const downloadUrl = URL.createObjectURL(blob);
          const link = document.createElement('a');

          const tenementNumber = String(
            this.detail?.tenement_number || detailId
          ).replace(/[<>:"/\\|?*]+/g, '-');

          link.href = downloadUrl;
          link.download =
            `${mode}-${applicationType}-${tenementNumber}.docx`;

          document.body.appendChild(link);
          link.click();
          link.remove();

          setTimeout(() => {
            URL.revokeObjectURL(downloadUrl);
          }, 30000);
        } catch (error) {
          console.error(
            'Unable to download Word factsheet:',
            error
          );

          alert('Unable to generate the Word factsheet.');
        } finally {
          this.isDownloadingWord = false;
        }
      },

      toRoman(num) {
        const roman = [
          { value: 1000, symbol: 'M' },
          { value: 900, symbol: 'CM' },
          { value: 500, symbol: 'D' },
          { value: 400, symbol: 'CD' },
          { value: 100, symbol: 'C' },
          { value: 90, symbol: 'XC' },
          { value: 50, symbol: 'L' },
          { value: 40, symbol: 'XL' },
          { value: 10, symbol: 'X' },
          { value: 9, symbol: 'IX' },
          { value: 5, symbol: 'V' },
          { value: 4, symbol: 'IV' },
          { value: 1, symbol: 'I' },
        ];

        let result = '';

        for (const item of roman) {
          while (num >= item.value) {
            result += item.symbol;
            num -= item.value;
          }
        }

        return result;
      },


      sectionNumber(section) {

        const sections = [
          'application',
          'applicant',
          'chronology',
          'requirements',
          'summary',
          'status',
          'overall',
          'signature'
        ];

        const index = sections.indexOf(section);

        return index >= 0
          ? this.toRoman(index + 1)
          : '';

      },
      getOthersParagraphs(value) {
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

        return normalizedText
          // Two or more line breaks represent a new paragraph.
          .split(/\n\s*\n+/)
          .map(paragraph =>
            paragraph
              // Single line breaks inside a paragraph become spaces.
              .replace(/\n+/g, ' ')
              .replace(/\s+/g, ' ')
              .trim()
          )
          .filter(Boolean);
      },




      calculateTotalArea(detail) {
        const areaValues = [
          detail.area_hectares,
          detail.area_hectares1,
          detail.area_hectares2,
          detail.area_hectares3
        ].filter(value => {
          return (
            value !== null &&
            value !== undefined &&
            String(value).trim() !== '' &&
            String(value).trim().toLowerCase() !== 'null'
          );
        });

        if (areaValues.length === 0) {
          return '';
        }

        const total = areaValues.reduce((sum, value) => {
          return sum + (parseFloat(value) || 0);
        }, 0);

        return Number.isInteger(total)
          ? total
          : parseFloat(total.toFixed(4));
      },

      splitOthersIntoPages(
        value,
        firstPageMaximumLines = 32,
        continuationMaximumLines = 48,
        approximateCharactersPerLine = 58
        ) {
        if (!value || !String(value).trim()) {
          return [];
        }

        const text = String(value)
          .replace(/\r\n/g, '\n')
          .replace(/\r/g, '\n')
          .trim();

        const wrappedLines = [];

        text.split('\n').forEach((paragraph) => {
          const cleanParagraph = paragraph.trim();

          if (!cleanParagraph) {
            wrappedLines.push('');
            return;
          }

          const words = cleanParagraph.split(/\s+/);
          let currentLine = '';

          words.forEach((word) => {
            const proposedLine = currentLine
              ? `${currentLine} ${word}`
              : word;

            if (proposedLine.length > approximateCharactersPerLine) {
              if (currentLine) {
                wrappedLines.push(currentLine);
              }

              currentLine = word;
            } else {
              currentLine = proposedLine;
            }
          });

          if (currentLine) {
            wrappedLines.push(currentLine);
          }

          // Preserve paragraph spacing.
          wrappedLines.push('');
        });

        // Remove unnecessary empty line at the end.
        while (
          wrappedLines.length &&
          wrappedLines[wrappedLines.length - 1] === ''
        ) {
          wrappedLines.pop();
        }

        const pages = [];
        let currentIndex = 0;

        if (wrappedLines.length > 0) {
          pages.push(
            wrappedLines
              .slice(0, firstPageMaximumLines)
              .join('\n')
              .trim()
          );

          currentIndex = firstPageMaximumLines;
        }

        while (currentIndex < wrappedLines.length) {
          pages.push(
            wrappedLines
              .slice(
                currentIndex,
                currentIndex + continuationMaximumLines
              )
              .join('\n')
              .trim()
          );

          currentIndex += continuationMaximumLines;
        }

        return pages.filter(page => page !== '');
      },

      formatOthers(value) {
        if (
            value === null ||
            value === undefined ||
            String(value).trim() === '' ||
            String(value).trim().toLowerCase() === 'null'
        ) {
            return '';
        }

        return String(value)
            .replace(/<br\s*\/?>/gi, '\n')
            .replace(/\\r\\n/g, '\n')
            .replace(/\\n/g, '\n')
            .replace(/\\r/g, '\n')
            .replace(/\r\n/g, '\n')
            .replace(/\r/g, '\n')
            .trim();
    },
      showThisPage(pageNum) {
        if (this.forceRenderPages) return true; // for PDF only
        return this.currentPage === pageNum;
      },

      onPreviewModeChange() {
        if (this.previewMode === 'all') {
          this.currentPage = 1; // Reset when showing all
        }
      },

      goNext() {
        if (this.currentPage < this.totalPages) {
          this.currentPage++;
          this.scrollToTop();
        }
      },

      goBack() {
        if (this.currentPage > 1) {
          this.currentPage--;
          this.scrollToTop();
        }
      },

      goToPage(pageNum) {
        pageNum = Math.max(1, Math.min(this.totalPages, pageNum || 1));
        this.currentPage = pageNum;
        this.scrollToTop();
      },

      scrollToTop() {
        this.$nextTick(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      },

      formatApplication(app) {
        const map = {
          ftta: 'Financial or Technical Assistance Agreement',
          mpsa: 'Mineral Production Sharing Agreement',
          ep: 'Exploration Permit',
          mpp: 'Mineral Processing Permit',
          isg: 'Industrial Sand and Gravel',
          otp: 'Ore Transportation Permit',
          dmb: 'Declaration of Minahang Bayan',
          ssmc: 'Small-Scale Mining Contracts',
          mpl: 'Mineral Processors License',
          amtrd: 'Accreditation as Mineral Trader, Retailer, and Dealer',
          moep: 'Mineral Ore Export Permit',
        };
        return map[app] || app;
      },

      formatLocation(detail) {
        const locations = [
          [detail.barangay, detail.city, detail.province, detail.area_hectares],
          [detail.barangay1, detail.city1, detail.province1, detail.area_hectares1],
          [detail.barangay2, detail.city2, detail.province2, detail.area_hectares2],
          [detail.barangay3, detail.city3, detail.province3, detail.area_hectares3],
        ];

        return locations
          .filter(([barangay, city, province]) => {
            return [barangay, city, province].some(
              (value) => value !== null && value !== undefined && String(value).trim() !== '' && String(value) !== 'null'
            );
          })
          .map(([barangay, city, province, hectares]) => {
            const location = [barangay, city, province]
              .filter((value) => value !== null && value !== undefined && String(value).trim() !== '' && String(value) !== 'null')
              .join(', ');

            return hectares ? `${location} (${hectares} hectare/s)` : location;
          })
          .join('\n');
      },

      estimateRequirementWeight(req) {
        // Section headers occupy only a short row
        if (req.row_type === 'header') {
          return 2
        }

        const estimateLines = (value, charactersPerLine) => {
          const text = String(value || '')

          if (!text.trim()) {
            return 1
          }

          return text
            .split(/\r?\n/)
            .reduce((total, line) => {
              const trimmedLine = line.trim()

              return total + Math.max(
                1,
                Math.ceil(trimmedLine.length / charactersPerLine)
              )
            }, 0)
        }

        const requirementLines = estimateLines(
          req.requirement_text,
          42
        )

        const remarksLines = estimateLines(
          req.remarks,
          30
        )

        const recommendationLines = estimateLines(
          req.recommendation,
          30
        )

        const uploadLines = Math.max(
          1,
          (req.uploads || []).length * 2
        )

        // A table row's height follows its tallest column
        return Math.max(
          requirementLines,
          remarksLines,
          recommendationLines,
          uploadLines
        ) + 2
      },

        estimateSummaryWeight(req) {
          if (req.row_type === 'header') {
            return 2;
          }

          const estimateLines = (value, charactersPerLine) => {
            const text = String(value || '');

            return text
              .split(/\r?\n/)
              .reduce((total, line) => {
                const trimmedLine = line.trim();

                return (
                  total +
                  Math.max(
                    1,
                    Math.ceil(trimmedLine.length / charactersPerLine)
                  )
                );
              }, 0);
          };

          const requirementLines = estimateLines(
            req.requirement_text,
            52
          );

          const recommendationLines = estimateLines(
            req.recommendation,
            45
          );

          // Use whichever column needs more vertical space.
          return Math.max(
            requirementLines,
            recommendationLines
          ) + 2;
        },

    estimateChronologyWeight(item) {
          const remarks = item.remarks || '';
          const explicitLines = remarks.split('\n').length;
          const wrappedLines = Math.ceil(remarks.length / 110);
          return Math.max(2, Math.max(explicitLines, wrappedLines));
    },

    chunkRequirementsByWeight(items, maxWeight = 40) {
      const chunks = []
      const groups = []

      /*
      * Group every section header with the first requirement
      * immediately following it.
      */
      for (let index = 0; index < items.length; index++) {
        const item = items[index]
        const nextItem = items[index + 1]

        if (
          item.row_type === 'header' &&
          nextItem &&
          nextItem.row_type !== 'header'
        ) {
          groups.push([item, nextItem])
          index++
        } else {
          groups.push([item])
        }
      }

      let currentChunk = []
      let currentWeight = 0

      for (const group of groups) {
        const groupWeight = group.reduce(
          (total, item) =>
            total + this.estimateRequirementWeight(item),
          0
        )

        if (
          currentChunk.length > 0 &&
          currentWeight + groupWeight > maxWeight
        ) {
          chunks.push(currentChunk)
          currentChunk = []
          currentWeight = 0
        }

        currentChunk.push(...group)
        currentWeight += groupWeight
      }

      if (currentChunk.length > 0) {
        chunks.push(currentChunk)
      }

      console.log(
        `Requirements chunked: ${chunks.length} pages for ${items.length} items`
      )

      return chunks.length ? chunks : [[]]
    },

    chunkSummaryByWeight(items, maxWeight = 50) {
      const chunks = []
      const groups = []

      /*
      * Keep each section header with the first requirement
      * following it.
      */
      for (let index = 0; index < items.length; index++) {
        const item = items[index]
        const nextItem = items[index + 1]

        if (
          item.row_type === 'header' &&
          nextItem &&
          nextItem.row_type !== 'header'
        ) {
          groups.push([item, nextItem])
          index++
        } else {
          groups.push([item])
        }
      }

      let currentChunk = []
      let currentWeight = 0

      for (const group of groups) {
        const groupWeight = group.reduce(
          (total, item) =>
            total + this.estimateSummaryWeight(item),
          0
        )

        if (
          currentChunk.length > 0 &&
          currentWeight + groupWeight > maxWeight
        ) {
          chunks.push(currentChunk)
          currentChunk = []
          currentWeight = 0
        }

        currentChunk.push(...group)
        currentWeight += groupWeight
      }

      if (currentChunk.length > 0) {
        chunks.push(currentChunk)
      }

      return chunks.length ? chunks : [[]]
    },


    chunkChronologyByWeight(items, maxWeight = 42) {
      if (!items.length) return [];

      const chunks = [];
      let currentChunk = [];
      let currentWeight = 0;

      for (const item of items) {
        const weight = this.estimateChronologyWeight(item);

        if (currentChunk.length > 0 && currentWeight + weight > maxWeight) {
          chunks.push(currentChunk);
          currentChunk = [];
          currentWeight = 0;
        }

        currentChunk.push(item);
        currentWeight += weight;
      }

      if (currentChunk.length) {
        chunks.push(currentChunk);
      }

      // Rebalance: move first row of next page back if previous page still has room
      for (let i = 0; i < chunks.length - 1; i++) {
        const current = chunks[i];
        const next = chunks[i + 1];

        if (!next.length) continue;

        const currentWeightSum = current.reduce(
          (sum, row) => sum + this.estimateChronologyWeight(row),
          0
        );

        const nextFirstWeight = this.estimateChronologyWeight(next[0]);

        if (currentWeightSum + nextFirstWeight <= maxWeight) {
          current.push(next.shift());
        }
      }

      return chunks.filter(chunk => chunk.length > 0);
    },

      chunkArrayBySize(array, size) {
        const chunks = [];
        for (let i = 0; i < array.length; i += size) {
          chunks.push(array.slice(i, i + size));
        }
        return chunks;
      },

      buildStatusSignaturePages() {
        const preparedChunks = this.chunkArrayBySize(this.preparedBy, 4);
        const receivedChunks = this.chunkArrayBySize(this.receivedBy, 4);
        const receivedNotedChunks = this.chunkArrayBySize(this.receivedNotedBy, 4);

        const maxLen = Math.max(preparedChunks.length, receivedChunks.length, receivedNotedChunks.length, 1);

        const pages = [];

        for (let i = 0; i < maxLen; i++) {
          pages.push({
            prepared: preparedChunks[i] || [],
            received: receivedChunks[i] || [],
            receivedNoted: receivedNotedChunks[i] || [],
          });
        }

        return pages;
      },

      getRequirementDisplayNumber(pageIndex, rowIndex) {
        /*
        * Determine the item's absolute position in requirements.
        */
        let absoluteIndex = rowIndex;

        for (let page = 0; page < pageIndex; page++) {
          absoluteIndex += this.requirementPages[page].length;
        }

        let visibleNumber = 0;

        for (
          let index = 0;
          index <= absoluteIndex;
          index++
        ) {
          const row = this.requirements[index];

          if (!row) {
            continue;
          }

          /*
          * Restart numbering after every section header.
          */
          if (row.row_type === 'header') {
            visibleNumber = 0;
            continue;
          }

          visibleNumber++;
        }

        return visibleNumber;
      },

      getSummaryDisplayNumber(pageIndex, rowIndex) {
        let absoluteIndex = rowIndex;

        for (let page = 0; page < pageIndex; page++) {
          absoluteIndex += this.summaryPages[page].length;
        }

        let visibleNumber = 0;

        for (
          let index = 0;
          index <= absoluteIndex;
          index++
        ) {
          const row = this.summaryItems[index];

          if (!row) {
            continue;
          }

          if (row.row_type === 'header') {
            visibleNumber = 0;
            continue;
          }

          visibleNumber++;
        }

        return visibleNumber;
      },

      async downloadAllPDFs() {
        this.forceRenderPages = true;
        await this.$nextTick();

        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4',
        });

        const pdfWidth = 210;
        const folioIds = this.allPageIds;

        for (let i = 0; i < folioIds.length; i++) {
          const element = document.getElementById(folioIds[i]);
          if (!element) continue;

          const canvas = await html2pdf()
            .from(element)
            .set({
              html2canvas: {
                scale: 2,
                useCORS: true,
              },
            })
            .toCanvas()
            .get('canvas');

          const imgData = canvas.toDataURL('image/png');
          const imgHeight = (canvas.height * pdfWidth) / canvas.width;

          if (i !== 0) {
            pdf.addPage('a4', 'portrait');
          }

          pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, imgHeight);
        }

        pdf.save('evaluation-sheet.pdf');
        this.forceRenderPages = false;
      },

      async fetchDetails() {
        const detailId = this.$route.params.detail_id;

        try {
          const detailsResponse = await axios.get(`${API_BASE_URL}/get_details/${detailId}`);
          this.details = detailsResponse.data ? [detailsResponse.data] : [];
        } catch (error) {
          console.error('Error fetching details:', error);
          this.details = [];
        }

        try {
          const requirementsResponse = await axios.get(`${API_BASE_URL}/api/mandatory_requirements/${detailId}`);

          const rawRequirements = Array.isArray(requirementsResponse.data)
            ? requirementsResponse.data
            : Array.isArray(requirementsResponse.data?.data)
              ? requirementsResponse.data.data
              : [];

          this.requirements = rawRequirements
            .map((req, index) => {
              const rowType =
                req.row_type === 'header'
                  ? 'header'
                  : 'requirement';

              return {
                id: req.id,

                requirement_no:
                  Number(req.requirement_no) || index + 1,

                requirement_text:
                  req.requirement_text || '',

                row_type: rowType,

                remarks:
                  rowType === 'header'
                    ? ''
                    : (req.remarks || ''),

                recommendation:
                  rowType === 'header'
                    ? ''
                    : (req.recommendation || ''),

                uploads:
                  rowType === 'header'
                    ? []
                    : (
                        Array.isArray(req.uploads)
                          ? req.uploads
                          : []
                      )
              };
            })
            .sort(
              (a, b) =>
                a.requirement_no - b.requirement_no
            );
        } catch (error) {
          console.error('Error fetching requirements:', error);
          this.requirements = [];
        }

        try {
          const chronologyResponse = await axios.get(`${API_BASE_URL}/api/chronology/${detailId}`);

          const rawChronology = Array.isArray(chronologyResponse.data)
            ? chronologyResponse.data
            : Array.isArray(chronologyResponse.data?.data)
              ? chronologyResponse.data.data
              : [];

          this.chronology = rawChronology.map((item) => ({
            id: item.id,
            date: item.chronology_date || '',
            remarks: item.chronology_remarks || '',
          }));
        } catch (error) {
          console.error('Error fetching chronology:', error);
          this.chronology = [];
        }

        try {
          const overallstatus = await axios.get(`${API_BASE_URL}/api/get_mtsrstatus`);
          const filteredoverall = overallstatus.data.find(
            (req) => req.id_reference === parseInt(detailId)
          );
          this.overallvalue = filteredoverall?.overallstatus || '';
        } catch (error) {
          console.error('Error fetching overall status:', error);
          this.overallvalue = '';
        }

        try {
          const signaturesResponse = await axios.get(`${API_BASE_URL}/api/signatures/${detailId}`);
          const rawSignatures = Array.isArray(signaturesResponse.data)
            ? signaturesResponse.data
            : Array.isArray(signaturesResponse.data?.data)
              ? signaturesResponse.data.data
              : [];

          this.preparedBy = rawSignatures
            .filter((item) => item.signature_type === 'prepared')
            .map((item) => ({
              id: item.id,
              name: item.name || '',
              designation: item.designation || '',
            }));

          this.receivedBy = rawSignatures
            .filter((item) => item.signature_type === 'received')
            .map((item) => ({
              id: item.id,
              name: item.name || '',
              designation: item.designation || '',
            }));

          this.receivedNotedBy = rawSignatures
            .filter((item) => item.signature_type === 'received_noted')
            .map((item) => ({
              id: item.id,
              name: item.name || '',
              designation: item.designation || '',
            }));
        } catch (error) {
          console.error('Error fetching signatures:', error);
          this.preparedBy = [];
          this.receivedBy = [];
          this.receivedNotedBy = [];
        }

        // Auto-adjust current page if out of bounds
        if (this.currentPage > this.totalPages) {
          this.currentPage = this.totalPages || 1;
        }
      },
    },

    mounted() {
      this.fetchDetails();
      this.viewMode = true;
      this.previewMode = 'all'; // Default to show all pages
    },

    watch: {
      totalPages(newTotal) {
        if (this.currentPage > newTotal) {
          this.currentPage = newTotal || 1;
        }
      }
    }
  };
  </script>

  <style scoped>
    .others-section {
      display: block;
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #d1d5db;
      box-sizing: border-box;
    }
    .others-continuation-section {
      width: 100%;
      min-height: 40px;
      max-height: 225mm;
      overflow: hidden;
    }

    .others-continuation-section .others-content {
      width: 100%;
      white-space: normal;
      overflow-wrap: break-word;
      word-break: normal;
    }
    .others-content {
      display: block;
      width: 100%;
      max-width: none;
      font-size: 10px;
      line-height: 1.6;
      box-sizing: border-box;
    }

    .others-paragraph {
      display: block;
      width: 100%;
      margin: 0 0 10px 0;

      text-align: justify;
      text-justify: inter-word;

      white-space: normal;
      overflow-wrap: break-word;
      word-break: normal;
    }

    .others-paragraph:last-child {
      margin-bottom: 0;
    }

  .signature-block {
    margin-bottom: 24px;
  }

  .signature-title {
    font-size: 10px;
    font-weight: bold;
    margin-bottom: 12px;
  }

  .signature-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 60px;
    row-gap: 28px;
  }

  .signature-item {
    text-align: center;
  }

  .signature-name.with-line {
    display: inline-block;
    font-size: 10px;
    font-weight: bold;
    padding: 0 8px 2px;
    border-bottom: 1px solid #000;
    margin-bottom: 4px;
    max-width: 100%;
    word-break: break-word;
  }

  .signature-role {
    font-size: 9px;
    font-style: italic;
    word-break: break-word;
  }

  table {
    border-collapse: collapse;
  }

  td,
  th {
    word-break: break-word;
  }

  /* Page controls styling */
  input[type="number"]::-webkit-outer-spin-button,
  input[type="number"]::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  input[type="number"] {
    -moz-appearance: textfield;
  }

  /* Print/PDF pagination fixes */
  @media print {
    .requirement-print-row {
    break-inside: avoid !important;
    page-break-inside: avoid !important;
    }
    .page1-chronology-table {
      page-break-inside: avoid !important;
      max-height: 140mm !important;
      overflow: hidden !important;
    }
    
    .page1-chronology-table tbody tr {
      page-break-inside: avoid !important;
      page-break-after: auto !important;
    }
    
    #page-001 {
      page-break-after: always !important;
      overflow: hidden !important;
    }
    
    /* Ensure flex footer stays at bottom */
    #page-001 > div:last-child {
      flex-shrink: 0 !important;
      position: sticky !important;
      bottom: 0 !important;
    }
  }
  </style>

