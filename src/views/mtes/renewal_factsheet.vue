<!-- RENEWAL FACTSHEET -->
<template>
  <div class="renewal-factsheet">
    <!-- PAGE 1: APPLICATION DETAILS, APPLICANT DETAILS, AND OTHERS -->
    <div
      v-if="showThisPage(1)"
      id="page-001"
      class="factsheet-page bg-white border-t flex flex-col items-stretch h-[297mm]"
    >
      <img src="../../assets/icons/Header.png" class="page-header" />

      <p class="mt-4 text-sm font-bold text-center" style="letter-spacing: 3px;">
        FACT SHEET / EVALUATION SHEET
      </p>

      <p class="mt-1 text-xs text-center font-semibold uppercase">
        <span class="font-normal">
          {{ formatApplication(details?.application) || '—' }}
        </span>
      </p>

      <div class="page-content compact-content flex flex-col ml-16">
        <!-- I. APPLICATION DETAILS -->
        <section>
          <p class="section-title mt-10 mb-4">
            {{ sectionNumber('application') }}.&nbsp;&nbsp;APPLICATION DETAILS
          </p>

          <table class="factsheet-table requirement-table w-11/12 border border-gray-300 table-fixed">
            <tbody>
              <tr>
                <td class="label-cell w-72">NAME OF APPLICANT:</td>
                <td class="value-cell">{{ cleanValue(details?.tenement_name) }}</td>
              </tr>
              <tr>
                <td class="label-cell">APPLICATION NUMBER:</td>
                <td class="value-cell">{{ cleanValue(details?.tenement_number) }}</td>
              </tr>
              <tr>
                <td class="label-cell">LOCATION:</td>
                <td class="value-cell whitespace-pre-wrap break-words">
                  {{ cleanValue(formatLocation(details)) }}
                </td>
              </tr>
              <tr>
                <td class="label-cell">COMMODITY:</td>
                <td class="value-cell">{{ cleanValue(details?.commodity) }}</td>
              </tr>
              <tr>
                <td class="label-cell">TOTAL AREA (HECTARES):</td>
                <td class="value-cell">{{ cleanValue(calculateTotalArea(details)) }}</td>
              </tr>
              <tr>
                <td class="label-cell">RENEWAL FILING DATE:</td>
                <td class="value-cell">{{ cleanValue(details?.renewal_file_date) }}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <!-- II. APPLICANT'S DETAILS -->
        <section>
          <p class="section-title mt-8 mb-4">
            {{ sectionNumber('applicant') }}.&nbsp;&nbsp;APPLICANT'S DETAILS
          </p>

          <table class="factsheet-table chronology-table w-11/12 border border-gray-300 table-fixed">
            <tbody>
              <tr>
                <td class="label-cell w-72">CATEGORY:</td>
                <td class="value-cell">{{ cleanValue(details?.category) }}</td>
              </tr>
              <tr>
                <td class="label-cell">AUTHORIZED REPRESENTATIVE:</td>
                <td class="value-cell">{{ cleanValue(details?.authorized_rep) }}</td>
              </tr>
              <tr>
                <td class="label-cell">CONTACT NUMBER:</td>
                <td class="value-cell">{{ cleanValue(details?.contact_no) }}</td>
              </tr>
              <tr>
                <td class="label-cell">EMAIL ADDRESS:</td>
                <td class="value-cell">{{ cleanValue(details?.email) }}</td>
              </tr>
            </tbody>
          </table>

          <!-- OTHERS: SAME DISPLAY FORMAT AS THE MANDATORY FACTSHEET -->
          <div v-if="mainOthersText" class="w-11/12 mt-5">
            <p class="font-bold text-left text-xs mb-2" style="letter-spacing: 2px;">
              OTHERS
            </p>

            <div class="others-section">
              <div class="others-content">
                <p
                  v-for="(paragraph, index) in getTextParagraphs(mainOthersText)"
                  :key="`main-others-${index}`"
                  class="others-paragraph"
                >
                  {{ paragraph }}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div class="page-footer flex justify-center mt-auto">
        <img src="../../assets/icons/Footer.png" />
      </div>
    </div>

    <!-- OTHERS CONTINUATION PAGES -->
    <template
      v-for="(othersText, pageIndex) in othersOverflowPages"
      :key="`others-page-${pageIndex}`"
    >
      <div
        v-if="showThisPage(pageIndex + 2)"
        :id="`page-others-${pageIndex + 1}`"
        class="factsheet-page bg-white border-t flex flex-col h-[297mm]"
      >
        <img src="../../assets/icons/Header.png" class="page-header" />

        <div class="page-content flex flex-col flex-1 ml-16">
          <p class="section-title mb-4">
            OTHERS <span class="continuation-label"></span>
          </p>

          <div class="w-11/12">
            <div class="others-section others-continuation-section">
              <div class="others-content">
                <p
                  v-for="(paragraph, paragraphIndex) in getTextParagraphs(othersText)"
                  :key="`others-${pageIndex}-${paragraphIndex}`"
                  class="others-paragraph"
                >
                  {{ paragraph }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="page-footer flex justify-center mt-auto">
          <img src="../../assets/icons/Footer.png" />
        </div>
      </div>
    </template>

    <!-- III. CHRONOLOGY PAGES -->
    <template
      v-for="(chunk, pageIndex) in chronologyPages"
      :key="`chronology-page-${pageIndex}`"
    >
      <div
        v-if="showThisPage(othersOverflowPages.length + pageIndex + 2)"
        :id="`page-chron-${pageIndex + 1}`"
        class="factsheet-page bg-white border-t flex flex-col h-[297mm]"
      >
        <img src="../../assets/icons/Header.png" class="page-header" />

        <div class="page-content flex flex-col flex-1 ml-16">
          <p class="section-title mt-8 mb-4">
            {{ sectionNumber('chronology') }}.&nbsp;&nbsp;CHRONOLOGY (APPLICATION PERIOD)
            <span v-if="pageIndex > 0" class="continuation-label"></span>
          </p>

          <table
            v-if="chunk.length"
            class="factsheet-table w-11/12 border border-gray-300 table-fixed"
          >
            <thead>
              <tr>
                <th class="table-heading w-1/4">Date</th>
                <th class="table-heading">Remarks</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in chunk" :key="`chronology-${pageIndex}-${index}`">
                <td class="table-cell whitespace-pre-wrap break-words">
                  {{ cleanValue(item.date, '') }}
                </td>
                <td class="table-cell text-justify whitespace-pre-wrap break-words">
                  {{ cleanValue(item.remarks, '') }}
                </td>
              </tr>
            </tbody>
          </table>

          <p v-else class="text-xs text-gray-500">No records available</p>
        </div>

        <div class="page-footer flex justify-center mt-auto">
          <img src="../../assets/icons/Footer.png" />
        </div>
      </div>
    </template>

    <!-- IV. RENEWAL REQUIREMENT PAGES -->
    <template
      v-for="(reqChunk, pageIndex) in requirementPages"
      :key="`requirement-page-${pageIndex}`"
    >
      <div
        v-if="showThisPage(
          othersOverflowPages.length +
          chronologyPages.length +
          pageIndex +
          2
        )"
        :id="`page-req-${pageIndex + 1}`"
        class="factsheet-page bg-white border-t flex flex-col h-[297mm]"
      >
        <img src="../../assets/icons/Header.png" class="page-header" />

        <div class="page-content flex flex-col flex-1 ml-16">
          <p class="section-title mt-8 mb-4">
            {{ sectionNumber('requirements') }}.&nbsp;&nbsp;RENEWAL REQUIREMENTS
            <span v-if="pageIndex > 0" class="continuation-label"></span>
          </p>

          <table class="factsheet-table w-11/12 border border-gray-300 table-fixed">
            <thead>
              <tr class="text-center">
                <th class="table-heading" style="width: 40%;">Requirement</th>
                <th v-if="!viewMode" class="table-heading" style="width: 18%;">Uploads</th>
                <th
                  class="table-heading"
                  :style="viewMode ? 'width: 30%;' : 'width: 21%;'"
                >
                  Remarks / Status
                </th>
                <th
                  class="table-heading"
                  :style="viewMode ? 'width: 30%;' : 'width: 21%;'"
                >
                  Recommendation
                </th>
              </tr>
            </thead>
            <tbody>
              <template
                v-for="(req, index) in reqChunk"
                :key="req.rowKey || `req-${pageIndex}-${index}`"
              >
                <tr v-if="req.row_type === 'header'" class="bg-gray-200">
                  <td
                    :colspan="viewMode ? 3 : 4"
                    class="border border-gray-300 px-2 py-2 text-left font-bold uppercase"
                  >
                    {{ req.requirement_text }}
                  </td>
                </tr>

                <tr v-else>
                  <td class="table-cell leading-tight">
                    {{ getRequirementDisplayNumber(pageIndex, index) }}.
                    {{ req.requirement_text }}
                  </td>

                  <td v-if="!viewMode" class="table-cell leading-tight">
                    <div
                      v-for="file in (req.uploads || [])"
                      :key="file.id || file.file_name"
                      class="whitespace-pre-wrap break-words"
                    >
                      *{{ file.file_name }}
                    </div>
                  </td>

                  <td class="table-cell leading-tight">
                    {{ req.remarks }}
                  </td>

                  <td class="table-cell leading-tight text-red-600">
                    {{ req.recommendation }}
                  </td>
                </tr>
              </template>

              <tr v-if="!reqChunk.length">
                <td
                  :colspan="viewMode ? 3 : 4"
                  class="border border-gray-300 px-2 py-2 text-center text-gray-500"
                >
                  No requirements
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="page-footer flex justify-center mt-auto">
          <img src="../../assets/icons/Footer.png" />
        </div>
      </div>
    </template>

    <!-- V. SUMMARY OF REQUIREMENTS PAGES -->
    <template
      v-for="(sumChunk, pageIndex) in summaryPages"
      :key="`summary-page-${pageIndex}`"
    >
      <div
        v-if="showThisPage(
          othersOverflowPages.length +
          chronologyPages.length +
          requirementPages.length +
          pageIndex +
          2
        )"
        :id="`page-sum-${pageIndex + 1}`"
        class="factsheet-page bg-white border-t flex flex-col h-[297mm]"
      >
        <img src="../../assets/icons/Header.png" class="page-header" />

        <div class="page-content flex flex-col flex-1 ml-16">
          <p class="section-title mt-8 mb-4">
            {{ sectionNumber('summary') }}.&nbsp;&nbsp;SUMMARY OF LACKING REQUIREMENTS
            <span v-if="pageIndex > 0" class="continuation-label"></span>
          </p>

          <table class="factsheet-table summary-table w-11/12 border border-gray-300 table-fixed">
            <thead>
              <tr class="text-center">
                <th class="table-heading" style="width: 50%;">Requirement</th>
                <th class="table-heading" style="width: 50%;">
                  Recommendation or Lacking Submission
                </th>
              </tr>
            </thead>
            <tbody>
              <template
                v-for="(row, index) in sumChunk"
                :key="row.rowKey || `summary-${pageIndex}-${index}`"
              >
                <tr v-if="row.row_type === 'header'" class="bg-gray-200">
                  <td
                    colspan="2"
                    class="border border-gray-300 px-2 py-2 text-left font-bold uppercase"
                  >
                    {{ row.requirement_text }}
                  </td>
                </tr>

                <tr v-else>
                  <td class="table-cell leading-tight">
                    {{ getSummaryDisplayNumber(pageIndex, index) }}.
                    {{ row.requirement_text }}
                  </td>
                  <td class="table-cell leading-tight text-red-600">
                    {{ cleanValue(row.recommendation, '') }}
                  </td>
                </tr>
              </template>

              <tr v-if="!sumChunk.length">
                <td colspan="2" class="border border-gray-300 px-2 py-2 text-center text-gray-500">
                  No summary items
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="page-footer flex justify-center mt-auto">
          <img src="../../assets/icons/Footer.png" />
        </div>
      </div>
    </template>
<!-- VI-VIII. STATUS, OVERALL, SIGNATURES PAGE -->
<div
  v-if="showThisPage(statusPageNumber)"
  id="page-status"
  class="factsheet-page bg-white border-t flex flex-col h-[297mm]"
>
  <img src="../../assets/icons/Header.png" class="page-header" />

  <div class="page-content flex flex-col ml-16">

    <!-- VI STATUS -->
    <p class="section-title mt-8 mb-4">
      {{ sectionNumber('status') }}.&nbsp;&nbsp;STATUS OF THE APPLICATION
    </p>

    <table class="factsheet-table w-11/12 border border-gray-300 table-fixed">
      <thead>
        <tr class="text-center">
          <th class="table-heading w-1/2">
            Field
          </th>
          <th class="table-heading w-1/2">
            Remarks / Status
          </th>
        </tr>
      </thead>

      <tbody>

        <tr>
          <td class="table-cell">
            Status
          </td>

          <td class="table-cell">
            {{ cleanValue(details?.status) }}
          </td>
        </tr>


        <tr
          v-if="details?.status === 'Issued'
          && details?.expiration_date"
        >
          <td class="table-cell">
            Expiration Date
          </td>

          <td class="table-cell">
            {{ details.expiration_date }}
          </td>
        </tr>


        <tr
          v-if="details?.status === 'Issued'
          && details?.renewal"
        >
          <td class="table-cell">
            Renewal
          </td>

          <td class="table-cell">
            {{ details.renewal }}
          </td>
        </tr>


      </tbody>

    </table>


    <!-- VII OVERALL -->
    <p class="section-title mt-8 mb-4">
      {{ sectionNumber('overall') }}.&nbsp;&nbsp;OVERALL REMARKS / RECOMMENDATIONS
    </p>


    <div class="w-11/12">

      <div class="overall-section">

        <div class="others-content">

          <template v-if="overallvalue">

            <p
              v-for="(paragraph,index) in getTextParagraphs(overallvalue)"
              :key="index"
              class="others-paragraph"
            >
              {{ paragraph }}
            </p>

          </template>

          <p
            v-else
            class="text-xs text-gray-500 text-left"
          >
            No overall remarks or recommendations
          </p>

        </div>

      </div>

    </div>



    <!-- VIII SIGNATURE -->

    <p class="section-title mt-8 mb-4">
      {{ sectionNumber('signature') }}.&nbsp;&nbsp;SIGNATURES
    </p>


    <template v-if="signaturePages.length">


      <div
        v-for="(sigPage,index)
        in signaturePages"
        :key="index"
      >


        <div
          v-if="sigPage.prepared.length"
          class="signature-block"
        >

          <p class="signature-title">
            Prepared by:
          </p>


          <div class="signature-grid">

            <div
              v-for="person in sigPage.prepared"
              class="signature-item"
            >

              <p class="signature-name with-line">
                {{ person.name }}
              </p>

              <p class="signature-role">
                {{ person.designation }}
              </p>

            </div>

          </div>

        </div>


      </div>


    </template>


    <p
      v-else
      class="text-xs text-gray-500"
    >
      No signatures
    </p>


  </div>


  <div class="page-footer flex justify-center mt-auto">

    <img src="../../assets/icons/Footer.png" />

  </div>

</div>

    <!-- PAGE CONTROLS -->
    <div class="page-controls fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white p-4 rounded-lg shadow-xl border z-50 flex items-center gap-4">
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
      </div>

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

      <button
        type="button"
        @click="downloadWord"
        :disabled="
          isDownloadingWord ||
          !applicationType
        "
        class="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-2 rounded font-medium"
      >
        {{
          isDownloadingWord
            ? 'Preparing Word...'
            : 'Download Renewal Word'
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
    details: {
      type: Object,
      default: () => ({}),
    },
    requirements: {
      type: Array,
      default: () => [],
    },
    chronology: {
      type: Array,
      default: () => [],
    },
    overallvalue: {
      type: String,
      default: '',
    },
    preparedBy: {
      type: Array,
      default: () => [],
    },
    receivedBy: {
      type: Array,
      default: () => [],
    },
    receivedNotedBy: {
      type: Array,
      default: () => [],
    },
  },

  data() {
    return {
      currentPage: 1,
      forceRenderPages: false,
      viewMode: true,
      isDownloadingWord: false,
    };
  },

  computed: {
    applicationType() {
      const application = String(
        this.details?.application || ''
      )
        .trim()
        .toLowerCase();

      const aliases = {
        ep: 'ep',
        'exploration permit': 'ep',

        ftta: 'ftaa',
        ftaa: 'ftaa',
        'financial or technical assistance agreement':
          'ftaa',

        mpsa: 'mpsa',
        'mineral production sharing agreement':
          'mpsa',

        isg: 'isag',
        isag: 'isag',
        'industrial sand and gravel permit':
          'isag',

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

        amtrd: 'amtrd',
        'accreditation as mineral trader, retailer, and dealer':
          'amtrd',

        moep: 'moep',
        'mineral ore export permit': 'moep',
      };

      return aliases[application] || '';
    },
    
    normalizedRequirements() {
      return (this.requirements || [])
        .map((req, index) => {
          const rowType =
            req.row_type === 'header' || req.type === 'group'
              ? 'header'
              : 'requirement';

          return {
            id: req.id || index + 1,
            requirement_no: Number(req.requirement_no) || index + 1,
            requirement_text:
              rowType === 'header'
                ? (req.requirement_text || req.groupTitle || '')
                : (req.requirement_text || ''),
            row_type: rowType,
            remarks: rowType === 'header' ? '' : (req.remarks || ''),
            recommendation:
              rowType === 'header' ? '' : (req.recommendation || ''),
            uploads:
              rowType === 'header'
                ? []
                : (Array.isArray(req.uploads) ? req.uploads : []),
            rowKey: req.rowKey || `req-${req.id || index + 1}`,
          };
        })
        .sort((a, b) => a.requirement_no - b.requirement_no);
    },

    chronologyItems() {
      return (this.chronology || [])
        .map((item, index) => ({
          id: item.id || index + 1,
          date: item.chronology_date || item.date || '',
          remarks: item.chronology_remarks || item.remarks || '',
        }))
        .filter((item) => {
          const hasDate = String(item.date || '').trim() !== '';
          const hasRemarks = String(item.remarks || '').trim() !== '';
          return hasDate || hasRemarks;
        });
    },

    othersPages() {
      const text = this.normalizeLongText(this.details?.others);

      return this.splitTextIntoPages(
        text,
        this.firstPageOthersLineLimit,
        60,
        65
      );
    },

    mainOthersText() {
      return this.othersPages[0] || '';
    },

    othersOverflowPages() {
      return this.othersPages.slice(1);
    },

    firstPageOthersLineLimit() {
      const locationLines = this.estimateTextLines(this.formatLocation(this.details), 72);
      const applicantLines = this.estimateTextLines(this.details?.tenement_name, 65);
      const representativeLines = this.estimateTextLines(this.details?.authorized_rep, 65);
      const emailLines = this.estimateTextLines(this.details?.email, 65);

      const additionalLines =
        Math.max(0, locationLines - 2) +
        Math.max(0, applicantLines - 1) +
        Math.max(0, representativeLines - 1) +
        Math.max(0, emailLines - 1);

      return Math.max(18, 38 - additionalLines);
    },

    chronologyPages() {
      const chunks = this.chunkRowsByWeight(
        this.chronologyItems,
        this.estimateChronologyWeight,
        48
      );

      return chunks.length ? chunks : [[]];
    },

    requirementPages() {
      const chunks = this.chunkRequirementsByWeight(
        this.normalizedRequirements,
        75
      );

      return chunks.length ? chunks : [[]];
    },

    summaryItems() {
      return this.normalizedRequirements.map((req) => ({
        id: req.id,
        requirement_no: req.requirement_no,
        requirement_text: req.requirement_text,
        row_type: req.row_type,
        recommendation:
          req.row_type === 'header' ? '' : (req.recommendation || ''),
        rowKey: `summary-${req.rowKey}`,
      }));
    },

summaryPages() {

  const chunks = [];

  let current = [];
  let height = 0;

  this.summaryItems.forEach((item)=>{

    const itemHeight = this.estimateSummaryWeight(item);

    if (
      current.length &&
      height + itemHeight > 55
    ) {
      chunks.push(current);
      current = [];
      height = 0;
    }

    current.push(item);
    height += itemHeight;

  });


  if(current.length){
    chunks.push(current);
  }


  return chunks.length ? chunks : [[]];

},


    signaturePages() {
      const pages = this.buildSignaturePages();

      return pages.length
        ? pages
        : [
            {
              prepared: [],
              received: [],
              receivedNoted: []
            }
          ];
    },

statusPageNumber(){

 return this.allPages.findIndex(
   page=>page.id==='page-status'
 ) + 1;

},



allPages() {

  const pages = [
    {
      id:'page-001',
      type:'main'
    }
  ];


  this.othersOverflowPages.forEach((text,index)=>{

    pages.push({
      id:`page-others-${index+1}`,
      type:'others',
      text
    });

  });



  this.chronologyPages.forEach((chunk,index)=>{

    pages.push({
      id:`page-chron-${index+1}`,
      type:'chronology',
      chunk
    });

  });



  this.requirementPages.forEach((chunk,index)=>{

    pages.push({
      id:`page-req-${index+1}`,
      type:'requirement',
      chunk
    });

  });



  this.summaryPages.forEach((chunk,index)=>{

    pages.push({
      id:`page-sum-${index+1}`,
      type:'summary',
      chunk
    });

  });



  // FINAL COMBINED PAGE
  pages.push({
    id:'page-status',
    type:'status'
  });



  return pages;

},

    allPageIds() {
      return this.allPages.map((page) => page.id);
    },

    totalPages() {
      return this.allPages.length;
    },
  },

  methods: {
    async downloadWord() {
      const detailId =
        this.details?.id ||
        this.detail_id ||
        this.$route.params.detail_id;

      if (!detailId) {
        alert('Renewal application ID is unavailable.');
        return;
      }

      if (!this.applicationType) {
        alert(
          `Unknown application type: ${
            this.details?.application || 'blank'
          }`
        );
        return;
      }

      this.isDownloadingWord = true;

      try {
        const endpoint =
          `${API_BASE_URL}/api/factsheets/` +
          `renewal/${this.applicationType}/` +
          `${detailId}/word`;

        console.log(
          'Downloading renewal Word factsheet:',
          endpoint
        );

        const response = await axios.get(
          endpoint,
          {
            responseType: 'blob',
          }
        );

        const blob = new Blob(
          [response.data],
          {
            type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          }
        );

        const downloadUrl =
          URL.createObjectURL(blob);

        const link =
          document.createElement('a');

        const tenementNumber = String(
          this.details?.tenement_number ||
          detailId
        ).replace(/[<>:"/\\|?*]+/g, '-');

        link.href = downloadUrl;

        link.download =
          `Renewal-${this.applicationType}-` +
          `${tenementNumber}.docx`;

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => {
          URL.revokeObjectURL(downloadUrl);
        }, 30000);
      } catch (error) {
        let serverMessage = '';

        if (error.response?.data instanceof Blob) {
          serverMessage =
            await error.response.data.text();
        } else {
          serverMessage =
            error.response?.data?.message ||
            error.message;
        }

        console.error(
          'Renewal Word download failed:',
          serverMessage
        );

        alert(
          serverMessage ||
          'Unable to generate the renewal Word factsheet.'
        );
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
    cleanValue(value, fallback = '—') {
      if (value === null || value === undefined) return fallback;

      const normalized = String(value).trim();

      if (!normalized || normalized.toLowerCase() === 'null') {
        return fallback;
      }

      return value;
    },

    normalizeLongText(value) {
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

    getTextParagraphs(value) {
      const normalizedText = this.normalizeLongText(value);

      if (!normalizedText) return [];

      return normalizedText
        .split(/\n\s*\n+/)
        .map((paragraph) =>
          paragraph
            .replace(/\n+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
        )
        .filter(Boolean);
    },

    splitTextIntoPages(
      value,
      firstPageMaximumLines = 33,
      continuationMaximumLines = 44,
      approximateCharactersPerLine = 58
    ) {
      const text = this.normalizeLongText(value);

      if (!text) return [];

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
          if (word.length > approximateCharactersPerLine) {
            if (currentLine) {
              wrappedLines.push(currentLine);
              currentLine = '';
            }

            for (let index = 0; index < word.length; index += approximateCharactersPerLine) {
              wrappedLines.push(
                word.slice(index, index + approximateCharactersPerLine)
              );
            }

            return;
          }

          const proposedLine = currentLine
            ? `${currentLine} ${word}`
            : word;

          if (proposedLine.length > approximateCharactersPerLine) {
            if (currentLine) wrappedLines.push(currentLine);
            currentLine = word;
          } else {
            currentLine = proposedLine;
          }
        });

        if (currentLine) wrappedLines.push(currentLine);
        wrappedLines.push('');
      });

      while (
        wrappedLines.length &&
        wrappedLines[wrappedLines.length - 1] === ''
      ) {
        wrappedLines.pop();
      }

      const pages = [];
      let currentIndex = 0;

      if (wrappedLines.length) {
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

      return pages.filter(Boolean);
    },

    estimateTextLines(value, charactersPerLine = 60) {
      const text = this.normalizeLongText(value);

      if (!text) return 1;

      return text.split('\n').reduce((total, line) => {
        return total + Math.max(1, Math.ceil(line.length / charactersPerLine));
      }, 0);
    },

    calculateTotalArea(detail) {
      const values = [
        detail?.area_hectares,
        detail?.area_hectares1,
        detail?.area_hectares2,
        detail?.area_hectares3,
      ].filter((value) => {
        return (
          value !== null &&
          value !== undefined &&
          String(value).trim() !== '' &&
          String(value).trim().toLowerCase() !== 'null'
        );
      });

      if (!values.length) return '';

      const total = values.reduce(
        (sum, value) => sum + (parseFloat(value) || 0),
        0
      );

      return Number.isInteger(total)
        ? total
        : parseFloat(total.toFixed(4));
    },

    showThisPage(pageNum) {
      if (this.forceRenderPages) return true;
      return this.currentPage === pageNum;
    },

    goNext() {
      if (this.currentPage < this.totalPages) {
        this.currentPage += 1;
        this.scrollToTop();
      }
    },

    goBack() {
      if (this.currentPage > 1) {
        this.currentPage -= 1;
        this.scrollToTop();
      }
    },

    goToPage(pageNum) {
      const normalizedPage = Math.max(
        1,
        Math.min(this.totalPages, Number(pageNum) || 1)
      );

      this.currentPage = normalizedPage;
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
        [detail?.barangay, detail?.city, detail?.province, detail?.area_hectares],
        [detail?.barangay1, detail?.city1, detail?.province1, detail?.area_hectares1],
        [detail?.barangay2, detail?.city2, detail?.province2, detail?.area_hectares2],
        [detail?.barangay3, detail?.city3, detail?.province3, detail?.area_hectares3],
      ];

      return locations
        .filter(([barangay, city, province]) =>
          [barangay, city, province].some((value) => {
            return (
              value !== null &&
              value !== undefined &&
              String(value).trim() !== '' &&
              String(value).trim().toLowerCase() !== 'null'
            );
          })
        )
        .map(([barangay, city, province, hectares]) => {
          const location = [barangay, city, province]
            .filter((value) => {
              return (
                value !== null &&
                value !== undefined &&
                String(value).trim() !== '' &&
                String(value).trim().toLowerCase() !== 'null'
              );
            })
            .join(', ');

          return hectares
            ? `${location} (${hectares} hectare/s)`
            : location;
        })
        .join('\n');
    },

    estimateChronologyWeight(item) {
      const dateLines = this.estimateTextLines(item.date, 20);

      const remarksLines = this.estimateTextLines(
        item.remarks,
        55
      );

      return Math.max(
        4,
        remarksLines + dateLines + 2
      );
    },

    estimateRequirementWeight(row) {
      if (row.row_type === 'header') return 3;

      const requirementLines = this.estimateTextLines(row.requirement_text,32);
      const remarksLines = this.estimateTextLines(row.remarks, 34);
      const recommendationLines = this.estimateTextLines(row.recommendation, 34);
      const uploadLines = (row.uploads || []).reduce((total, file) => {
        return total + this.estimateTextLines(file.file_name, 25);
      }, 0);

      return Math.max(
        1,
        Math.max(
          requirementLines,
          remarksLines,
          recommendationLines,
          uploadLines
        )
      );
    },

    estimateSummaryWeight(row) {
      if (row.row_type === 'header') return 1;

      const requirementLines =
        this.estimateTextLines(row.requirement_text, 60);

      const recommendationLines =
        this.estimateTextLines(row.recommendation, 60);

      return Math.max(
        1,
        Math.max(requirementLines, recommendationLines)
      );
    },
    chunkRowsByWeight(items, estimator, maxWeight) {
      if (!items.length) return [];

      const chunks = [];
      let currentChunk = [];
      let currentWeight = 0;

      items.forEach((item) => {
        const itemWeight = estimator.call(this, item);

        if (
          currentChunk.length &&
          currentWeight + itemWeight > maxWeight
        ) {
          chunks.push(currentChunk);
          currentChunk = [];
          currentWeight = 0;
        }

        currentChunk.push(item);
        currentWeight += itemWeight;
      });

      if (currentChunk.length) chunks.push(currentChunk);

      return chunks;
    },

    chunkRequirementsByWeight(items, maxWeight = 36) {
      if (!items.length) return [];

      const chunks = [];
      let currentChunk = [];
      let currentWeight = 0;

      for (let index = 0; index < items.length; index += 1) {
        const item = items[index];
        const itemWeight = this.estimateRequirementWeight(item);
        const nextItem = items[index + 1];

        const protectedWeight =
          item.row_type === 'header' && nextItem
            ? itemWeight + this.estimateRequirementWeight(nextItem)
            : itemWeight;

        if (
          currentChunk.length &&
          currentWeight + protectedWeight > maxWeight
        ) {
          chunks.push(currentChunk);
          currentChunk = [];
          currentWeight = 0;
        }

        currentChunk.push(item);
        currentWeight += itemWeight;
      }

      if (currentChunk.length) chunks.push(currentChunk);

      return chunks;
    },

    chunkSummaryByWeight(items, maxWeight = 150) {
      if (!items.length) return [];

      const chunks = [];
      let currentChunk = [];
      let currentWeight = 0;

      for (const item of items) {
        const weight = this.estimateSummaryWeight(item);

        if (
          currentChunk.length &&
          currentWeight + weight > maxWeight
        ) {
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

      return chunks;
    },

    chunkArrayBySize(array, size) {
      const chunks = [];

      for (let index = 0; index < array.length; index += size) {
        chunks.push(array.slice(index, index + size));
      }

      return chunks;
    },

    buildSignaturePages() {
      const cleanPeople = (people) =>
        (people || []).filter((person) => {
          return person?.name && String(person.name).trim() !== '';
        });

      const preparedChunks = this.chunkArrayBySize(
        cleanPeople(this.preparedBy),
        4
      );
      const receivedChunks = this.chunkArrayBySize(
        cleanPeople(this.receivedBy),
        4
      );
      const receivedNotedChunks = this.chunkArrayBySize(
        cleanPeople(this.receivedNotedBy),
        4
      );

      const pageCount = Math.max(
        preparedChunks.length,
        receivedChunks.length,
        receivedNotedChunks.length
      );

      if (!pageCount) {
        return [];
      }

      const pages = [];

      for (let index = 0; index < pageCount; index += 1) {
        pages.push({
          prepared: preparedChunks[index] || [],
          received: receivedChunks[index] || [],
          receivedNoted: receivedNotedChunks[index] || [],
        });
      }

      return pages;
    },

    getRequirementDisplayNumber(pageIndex, rowIndex) {
      let absoluteIndex = rowIndex;

      for (let page = 0; page < pageIndex; page += 1) {
        absoluteIndex += this.requirementPages[page].length;
      }

      let visibleNumber = 0;

      for (let index = 0; index <= absoluteIndex; index += 1) {
        const row = this.normalizedRequirements[index];

        if (!row) continue;

        if (row.row_type === 'header') {
          visibleNumber = 0;
          continue;
        }

        visibleNumber += 1;
      }

      return visibleNumber;
    },

    getSummaryDisplayNumber(pageIndex, rowIndex) {
      let count = 0;

      for (let page = 0; page < pageIndex; page++) {
        count += this.summaryPages[page]
          .filter(row => row.row_type !== 'header')
          .length;
      }

      const currentCount = this.summaryPages[pageIndex]
        .slice(0, rowIndex + 1)
        .filter(row => row.row_type !== 'header')
        .length;

      return count + currentCount;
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

      for (let index = 0; index < this.allPageIds.length; index += 1) {
        const element = document.getElementById(this.allPageIds[index]);

        if (!element) continue;

        const canvas = await html2pdf()
          .from(element)
          .set({
            html2canvas: {
              scale: 2,
              useCORS: true,
              backgroundColor: '#ffffff',
            },
          })
          .toCanvas()
          .get('canvas');

        const imageData = canvas.toDataURL('image/png');
        const imageHeight = (canvas.height * pdfWidth) / canvas.width;

        if (index !== 0) {
          pdf.addPage('a4', 'portrait');
        }

        pdf.addImage(imageData, 'PNG', 0, 0, pdfWidth, imageHeight);
      }

      pdf.save('renewal-evaluation-sheet.pdf');
      this.forceRenderPages = false;
    },
  },

  mounted() {
    this.viewMode = true;
  },

  watch: {
    totalPages(newTotal) {
      if (this.currentPage > newTotal) {
        this.currentPage = newTotal || 1;
      }
    },
  },
};
</script>

<style scoped>
.overall-section {

 min-height:40px;
 padding:8px 12px;
 border:1px solid #d1d5db;
 box-sizing:border-box;

}


#page-status .page-content {

 overflow:visible;

}
.summary-table tbody tr {
  break-inside: avoid !important;
  page-break-inside: avoid !important;
}

.summary-table td {
  overflow: visible !important;
}
.compact-content {
  flex: none !important;
  height: auto;
  min-height: 0;
}
.chronology-table tbody tr {
  break-inside: avoid;
  page-break-inside: avoid;
}
.requirement-table tbody tr {
  break-inside: auto;
  page-break-inside: auto;
}

.requirement-table td {
  overflow: visible !important;
  height: auto !important;
}
.factsheet-table tbody tr {
  break-inside: auto;
  page-break-inside: auto;
}

.table-cell {
  height: auto !important;
  overflow: visible !important;
}
.renewal-factsheet {
  width: 100%;
}

.factsheet-page {
  width: 100%;
  max-width: 816px;
  position: relative;
  overflow: visible;
  box-sizing: border-box;
}

.page-header {
  display: block;
  flex-shrink: 0;
  padding: 0 20px;
}

.page-content {
  min-height: 0;
  overflow: visible;
  padding-bottom: 5mm;
}

.page-footer {
  flex-shrink: 0;
  padding-top: 4mm;
  padding-bottom: 4mm;
  background: #ffffff;
}

.page-footer img {
  display: block;
  width: 80%;
  max-height: 22mm;
  object-fit: contain;
}

.section-title {
  font-size: 12px;
  font-weight: 700;
  text-align: left;
  letter-spacing: 3px;
}

.continuation-label {
  font-size: 9px;
  letter-spacing: 1px;
}

.factsheet-table {
  border-collapse: collapse;
  font-size: 10px;
}

.label-cell,
.value-cell,
.table-heading,
.table-cell {
  border: 1px solid #d1d5db;
  padding: 4px 8px;
  word-break: break-word;
  overflow-wrap: anywhere;
}

.label-cell,
.table-heading {
  font-weight: 700;
}

.label-cell,
.value-cell {
  text-align: left;
}

.table-heading {
  text-align: center;
  vertical-align: middle;
}

.table-cell {
  text-align: left;
  vertical-align: top;
  white-space: pre-wrap;
}

.others-section,
.overall-section {
  display: block;
  width: 100%;
  min-height: 40px;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  box-sizing: border-box;
}

.others-continuation-section {
  min-height: 40px;
  max-height: 222mm;
  overflow: hidden;
}

.others-content {
  display: block;
  width: 100%;
  max-width: none;
  font-size: 10px;
  line-height: 1.6;
  box-sizing: border-box;
  white-space: normal;
  overflow-wrap: break-word;
  word-break: normal;
}

.others-paragraph {
  display: block;
  width: 100%;
  margin: 0 0 10px;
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
  margin-bottom: 22px;
}

.signature-title {
  font-size: 10px;
  font-weight: 700;
  margin-bottom: 12px;
}

.signature-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 60px;
  row-gap: 26px;
}

.signature-item {
  min-width: 0;
  text-align: center;
}

.signature-name.with-line {
  display: inline-block;
  max-width: 100%;
  margin-bottom: 4px;
  padding: 0 8px 2px;
  border-bottom: 1px solid #000;
  font-size: 10px;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.signature-role {
  font-size: 9px;
  font-style: italic;
  overflow-wrap: anywhere;
}

.page-controls {
  width: max-content;
  max-width: calc(100vw - 2rem);
}

input[type='number']::-webkit-outer-spin-button,
input[type='number']::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type='number'] {
  -moz-appearance: textfield;
}

@media print {
  .page-content {
    overflow: visible !important;
  }

  .factsheet-page:last-of-type {
    page-break-after: auto !important;
    break-after: auto !important;
  }

  .page-content {
    overflow: hidden !important;
  }

  .factsheet-table tr,
  .signature-block,
  .others-paragraph {
    page-break-inside: avoid !important;
    break-inside: avoid !important;
  }

  .page-footer {
    flex-shrink: 0 !important;
  }

  .page-controls {
    display: none !important;
  }
}
</style>
