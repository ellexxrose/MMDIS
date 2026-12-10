<template>
  <div class="flex">
    <Header />
    <UserBtn />
  </div>

  <div>
    <button @click="scrollToTop" class="scroll-btn top">&#8679;</button>
    <button @click="scrollToBottom" class="scroll-btn bottom">&#8681;</button>
  </div>

<!-- Table Section -->
<div class="flex justify-center">
  <div class="mt-2 text-center w-11/12">

<!-- APPLICANT'S SECTION -->
<p class="text-left text-xl font-semibold p-5">
  APPLICATION DETAILS
  <span
    class="px-2 text-xs text-blue-600 cursor-pointer"
    v-if="!isViewer && userRole !== 'mmd'&& !isCrossSectionViewer" 
    @click="showEditModal"
  >
    edit
  </span>
</p>
<table class="w-full text-left border border-gray-300">
  <tbody>
    <tr class="border border-gray-300">
      <td class="border border-gray-300 p-3 text-sm font-medium" style="width: 210px;">Tenement Name</td>
      <td class="border border-gray-300 p-3 text-sm" style="width: 700px;">{{ details.tenement_name }}</td>
      <td class="border border-gray-300 p-3 text-sm font-medium" style="width: 210px;">Category</td>
      <td class="border border-gray-300 p-3 text-sm">{{ details.category }}</td>
    </tr>

    <tr class="border border-gray-300">
      <td class="border border-gray-300 p-3 text-sm font-medium">Tenement Number</td>
      <td class="border border-gray-300 p-3 text-sm">{{ details.tenement_number || '' }}</td>
      <td class="border border-gray-300 p-3 text-sm font-medium">Email Address</td>
      <td class="border border-gray-300 p-3 text-sm">{{ details.email }}</td>
    </tr>
    <tr class="border border-gray-300">
      <td class="border border-gray-300 p-3 text-sm font-medium">Location/s</td>
      <td class="border border-gray-300 p-3 text-sm">
        <span v-html="formatLocation(details)"></span>
      </td>
      <td class="border border-gray-300 p-3 text-sm font-medium">Authorized Representative</td>
      <td class="border border-gray-300 p-3 text-sm">{{ details.authorized_rep }}</td>
    </tr>

    <tr class="border border-gray-300">
      <td class="border border-gray-300 p-3 text-sm font-medium">
        Total Area (HA)
      </td>

      <td class="border border-gray-300 p-3 text-sm font-semibold">
        {{ calculateTotalArea(details) }}
      </td>

      <td class="border border-gray-300 p-3 text-sm font-medium"></td>
      <td class="border border-gray-300 p-3 text-sm"></td>
    </tr>
    <tr class="border border-gray-300">
      <td class="border border-gray-300 p-3 text-sm font-medium">Commodity</td>
      <td class="border border-gray-300 p-3 text-sm">{{ details.commodity }}</td>
      <td class="border border-gray-300 p-3 text-sm font-medium">Address</td>
      <td class="border border-gray-300 p-3 text-sm">{{ details.address }}</td>
    </tr>
    <tr class="border border-gray-300">
      <td class="border border-gray-300 p-3 text-sm font-medium">Date Filed</td>
      <td class="border border-gray-300 p-3 text-sm">{{ details.date_filed }}</td>
      <td class="border border-gray-300 p-3 text-sm font-medium">Contact Number</td>
      <td class="border border-gray-300 p-3 text-sm">{{ details.contact_no }}</td>
    </tr>
    <tr class="border border-gray-300">
      <td class="border border-gray-300 p-3 text-sm font-medium align-top" style="width: 210px;">
        Others
      </td>
      <td colspan="3" class="border border-gray-300 p-3 text-sm align-top">
        <div
          v-if="details.others && details.others !== 'null'"
          class="whitespace-pre-line leading-relaxed w-full"
          style="
            text-align: justify;
            overflow-wrap: anywhere;
            word-break: normal;
          "
        >
          {{ details.others }}
        </div>
      </td>
    </tr>
  </tbody>
</table>

<div
  v-if="showModal"
  class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6"
  @click.self="hideEditModal"
>
  <div class="w-full max-w-6xl max-h-[90vh] overflow-hidden rounded-2xl bg-white shadow-2xl">
    <!-- Header -->
    <div class="flex items-center justify-between border-b px-6 py-4">
      <div>
        <h2 class="text-xl font-semibold text-gray-900">Edit Application Details</h2>
        <p class="text-sm text-gray-500">Update the application information below.</p>
      </div>

      <button
        @click="hideEditModal"
        class="rounded-lg px-3 py-2 text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-700"
      >
        ✕
      </button>
    </div>

    <!-- Body -->
    <div class="max-h-[calc(90vh-140px)] overflow-y-auto px-6 py-6 space-y-8">
      <!-- Basic Information -->
      <section>
        <h3 class="w-full text-left mb-4 border-b pb-2 text-base font-semibold text-gray-800">
          Basic Information
        </h3>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label class="mb-1 block text-left text-sm font-medium text-gray-700">Tenement Name</label>
            <input
              v-model="editDetails.tenement_name"
              type="text"
              class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div>
            <label class="mb-1 block text-left text-sm font-medium text-gray-700">Tenement Number</label>
            <input
              v-model="editDetails.tenement_number"
              type="text"
              class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div>
            <label class="mb-1 block text-left text-sm font-medium text-gray-700">Category</label>
            <input
              v-model="editDetails.category"
              type="text"
              class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div>
            <label class="mb-1 block text-left text-sm font-medium text-gray-700">Commodity</label>
            <input
              v-model="editDetails.commodity"
              type="text"
              class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div>
            <label class="mb-1 block text-left text-sm font-medium text-gray-700">Date Filed</label>
            <input
              v-model="editDetails.date_filed"
              type="date"
              class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div>
            <label class="mb-1 block text-left text-sm font-medium text-gray-700">
              Total Area (HA)
            </label>

            <input
              :value="calculateTotalArea(editDetails)"
              type="number"
              step="any"
              readonly
              class="w-full cursor-not-allowed rounded-lg border border-gray-300 bg-gray-100 px-3 py-2 text-sm font-semibold text-gray-700"
            />
          </div>
        </div>
      </section>

      <!-- Contact Information -->
      <section>
        <h3 class="w-full text-left mb-4 border-b pb-2 text-base font-semibold text-gray-800">
          Contact Information
        </h3>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label class="mb-1 block text-left text-sm font-medium text-gray-700">Authorized Representative</label>
            <input
              v-model="editDetails.authorized_rep"
              type="text"
              class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div>
            <label class="mb-1 block text-left text-sm font-medium text-gray-700">Contact Number</label>
            <input
              v-model="editDetails.contact_no"
              type="text"
              class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div>
            <label class="mb-1 block text-left text-sm font-medium text-gray-700">Email Address</label>
            <input
              v-model="editDetails.email"
              type="email"
              class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div class="md:col-span-2">
            <label class="mb-1 block text-left text-sm font-medium text-gray-700">Address</label>
            <input
              v-model="editDetails.address"
              type="text"
              class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div class="md:col-span-2">
            <label class="mb-1 block text-left text-sm font-medium text-gray-700">
              Others
            </label>

            <textarea
              v-model="editDetails.others"
              rows="6"
              placeholder="Enter additional information..."
              class="w-full min-h-[140px] resize-y rounded-lg border border-gray-300 px-3 py-2 text-sm leading-relaxed focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              style="text-align: justify;"
            ></textarea>
          </div>


        </div>
      </section>

      <!-- Additional Location 1 -->
      <!-- Location Section -->
      <section>
        <div class="flex items-center justify-between mb-4 border-b pb-2">
          <h3 class="text-left text-base font-semibold text-gray-800">
            Location Details
          </h3>

          <button
            v-if="visibleLocationCount < 4"
            type="button"
            @click="addLocation"
            class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Add Location
          </button>
        </div>

        <!-- PRIMARY LOCATION (this is the main one) -->
        <div class="mb-8">
          <h4 class="text-left mb-4 text-sm font-semibold text-gray-700">
            Primary Location
          </h4>

          <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input v-model="editDetails.barangay" placeholder="Barangay" class="input"/>
            <input v-model="editDetails.city" placeholder="City" class="input"/>
            <input v-model="editDetails.province" placeholder="Province" class="input"/>
            <input v-model="editDetails.area_hectares" placeholder="Area Hectares" class="input"/>
          </div>
        </div>

        <!-- ADDITIONAL 1 -->
        <div v-if="visibleLocationCount >= 2" class="mb-8">
          <h4 class="text-left mb-4 text-sm font-semibold text-gray-700">
            Additional Location 1
          </h4>

          <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input v-model="editDetails.barangay1" placeholder="Barangay" class="input"/>
            <input v-model="editDetails.city1" placeholder="City" class="input"/>
            <input v-model="editDetails.province1" placeholder="Province" class="input"/>
            <input v-model="editDetails.area_hectares1" placeholder="Area Hectares" class="input"/>
          </div>
        </div>

        <!-- ADDITIONAL 2 -->
        <div v-if="visibleLocationCount >= 3" class="mb-8">
          <h4 class="text-left mb-4 text-sm font-semibold text-gray-700">
            Additional Location 2
          </h4>

          <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input v-model="editDetails.barangay2" placeholder="Barangay" class="input"/>
            <input v-model="editDetails.city2" placeholder="City" class="input"/>
            <input v-model="editDetails.province2" placeholder="Province" class="input"/>
            <input v-model="editDetails.area_hectares2" placeholder="Area Hectares" class="input"/>
          </div>
        </div>

        <!-- ADDITIONAL 3 -->
        <div v-if="visibleLocationCount >= 4">
          <h4 class="text-left mb-4 text-sm font-semibold text-gray-700">
            Additional Location 3
          </h4>

          <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input v-model="editDetails.barangay3" placeholder="Barangay" class="input"/>
            <input v-model="editDetails.city3" placeholder="City" class="input"/>
            <input v-model="editDetails.province3" placeholder="Province" class="input"/>
            <input v-model="editDetails.area_hectares3" placeholder="Area Hectares" class="input"/>
          </div>
        </div>
      </section>
    </div>

    <!-- Footer -->
    <div class="flex justify-end gap-3 border-t bg-white px-6 py-4">
      <button
        @click="hideEditModal"
        class="rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium text-white bg-red-600"
      >
        Cancel
      </button>

      <button
        @click="saveApplicationDetails"
        class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        Save Changes
      </button>
    </div>
  </div>
</div>

<!-- CHRONOLOGY SECTION -->
<p class="text-left text-xl font-semibold p-5">Chronology (Application Period)</p>
<table class="w-full text-left border border-gray-300">
  <tbody>
    <tr class="border border-gray-300">
      <td class="border p-3 text-center w-1/4">Date</td>
      <td class="border p-3 text-center w-1/2">Remarks</td>
      <td class="border p-3 text-center w-1/4">Action</td>
    </tr>
      <tr
        v-for="(entry, index) in chronology"
        :key="`${entry.id || 'new'}-${index}`"
        class="border border-gray-300"
        @dragover.prevent
        @drop.prevent="dropChronology(index)"
        :class="{
          'opacity-50 bg-green-50':
            draggedChronologyIndex === index
        }"
      >
      <td class="border border-gray-300 p-3 py-2 text-sm font-medium">
        <input 
          type="date"
          class="h-[35px] w-full border px-2 rounded"
          v-model="entry.date"
        />
      </td>
      <td class="border border-gray-300 p-3 py-2 text-sm font-medium">
        <textarea class="h-[25px] w-full border px-2" v-model="entry.remarks"></textarea>
      </td>

      <td class="border border-gray-300 p-3 py-2 text-sm text-center">
        <div
          v-if="
            !isViewer &&
            userRole !== 'mmd' &&
            !isCrossSectionViewer
          "
          class="flex justify-center gap-2"
        >
          <span
            draggable="true"
            title="Drag to reorder"
            class="drag-handle"
            @dragstart.stop="startChronologyDrag(index, $event)"
            @dragend="endChronologyDrag"
          >
            ☰
          </span>

          <button
            type="button"
            title="Remove chronology"
            aria-label="Remove chronology"
            @click.stop.prevent="removeChronologyRow(index)"
            class="flex h-7 w-7 items-center justify-center rounded bg-red-500 text-base font-bold text-white hover:bg-red-600"
          >
            ×
          </button>
        </div>
      </td>

    </tr>
    <tr>
      <td colspan="3" class="border border-gray-300 p-3 text-center">
        <button v-if="!isViewer && userRole !== 'mmd' && !isCrossSectionViewer" @click="addChronologyRow" class="bg-blue-500 text-white px-4 py-2 rounded">Add Another Row</button>
      </td>
    </tr>
  </tbody>
</table>

<!-- MANDATORY REQUIREMENTS SECTION -->
<div class="flex items-center justify-between p-5">
  <div class="text-left">
    <p class="text-xl font-semibold">
      MANDATORY REQUIREMENTS
    </p>

    <p
      v-if="applicationType"
      class="mt-1 text-xs text-gray-500"
    >
      Template type:
      {{ applicationType.toUpperCase() }}
    </p>
  </div>

  <div
    v-if="
      !isViewer &&
      userRole !== 'mmd' &&
      !isCrossSectionViewer
    "
    class="flex gap-2"
  >
    <button
      type="button"
      @click="loadRequirementTemplate(true)"
      class="
        rounded bg-blue-600 px-4 py-2
        text-sm text-white hover:bg-blue-700
      "
    >
      Load Saved Template
    </button>


  </div>
</div>


<table class="w-full text-left border-collapse border border-gray-300">
  <thead class="text-xl text-center">
    <tr class="bg-green-800 text-white">
      <th class="p-2 text-base border border-gray-300">Requirements</th>
      <th class="p-2 text-base border border-gray-300" style="width: 300px;">
        Upload Requirements <br /> and Attachments
      </th>
      <th class="p-2 text-base border border-gray-300">Remarks/Status</th>
    </tr>
  </thead>

 <tbody>
  <template
    v-for="(req, index) in requirements"
    :key="`${req.id || 'new'}-${index}`"
  >
    <!-- SECTION HEADER ROW -->
      <tr
        v-if="req.row_type === 'header'"
        class="bg-gray-200"
        @dragover.prevent
        @drop.prevent="dropRequirement(index)"
        :class="{
          'opacity-50': draggedRequirementIndex === index
        }"
      >
      <td
        colspan="3"
        class="border border-gray-400 px-4 py-3"
      >
        <div class="flex items-center gap-3">
          <input
            v-model="req.requirement_text"
            type="text"
            :readonly="
              userRole === 'mmd' ||
              isViewer ||
              isCrossSectionViewer
            "
            class="
              flex-1 border-0 bg-transparent
              font-bold uppercase outline-none
            "
          />

        <div
          v-if="!isViewer && userRole !== 'mmd' && !isCrossSectionViewer"
          class="flex shrink-0 gap-1"
        >
          <span
            draggable="true"
            title="Drag to reorder"
            class="drag-handle"
            @dragstart.stop="startRequirementDrag(index, $event)"
            @dragend="endRequirementDrag"
          >
            ☰
          </span>

          <button
            type="button"
            title="Remove requirement"
            aria-label="Remove requirement"
            @click.stop.prevent="removeRequirement(index)"
            class="flex h-7 w-7 items-center justify-center rounded bg-red-500 text-base font-bold text-white hover:bg-red-600"
          >
            ×
          </button>
        </div>
        </div>
      </td>
    </tr>

    <!-- NORMAL REQUIREMENT ROW -->
    <tr
      v-else
      @dragover.prevent
      @drop.prevent="dropRequirement(index)"
      :class="{
        'opacity-50 bg-green-50':
          draggedRequirementIndex === index
      }"
    >
      <!-- REQUIREMENT TEXT -->
      <td
        class="border border-gray-300 p-3 align-top text-sm font-normal"
        style="width: 750px;"
      >
        <div class="flex items-start justify-between gap-2">
          <div class="w-full">
            <label class="font-semibold">
              {{ getRequirementDisplayNumber(index) }}.
            </label>

            <textarea
              v-model="req.requirement_text"
              :readonly="
                userRole === 'mmd' ||
                isViewer ||
                isCrossSectionViewer
              "
              class="mt-2 w-full whitespace-pre-wrap border p-2"
              rows="6"
            ></textarea>
          </div>

          <div
            v-if="!isViewer && userRole !== 'mmd' && !isCrossSectionViewer"
            class="flex shrink-0 gap-1"
          >
            <span
              draggable="true"
              title="Drag to reorder"
              class="drag-handle"
              @dragstart.stop="startRequirementDrag(index, $event)"
              @dragend="endRequirementDrag"
            >
              ☰
            </span>

            <button
              type="button"
              title="Remove requirement"
              aria-label="Remove requirement"
              @click.stop.prevent="removeRequirement(index)"
              class="flex h-7 w-7 items-center justify-center rounded bg-red-500 text-base font-bold text-white hover:bg-red-600"
            >
              ×
            </button>
          </div>
        </div>
      </td>

      <!-- UPLOADS -->
      <td
        class="border border-gray-300 p-2 align-top text-sm"
      >
        <div
          v-if="
            !isViewer &&
            userRole !== 'mmd' &&
            !isCrossSectionViewer
          "
          class="mb-4"
        >
          <label class="text-sm text-gray-500">
            Files to upload:
          </label>

          <input
            type="file"
            multiple
            accept=".pdf,.doc,.docx"
            @change="
              handleRequirementUpload(
                index,
                'document',
                $event
              )
            "
            class="
              flex h-10 w-full cursor-pointer rounded-md
              border bg-white px-3 py-2 text-sm text-gray-400
              hover:bg-amber-100
            "
          />
        </div>

        <div class="mb-4">
          <label class="text-sm text-gray-500">
            Requirements Uploaded:
          </label>

          <div
            v-for="file in getRequirementUploads(
              req,
              'document'
            )"
            :key="file.id || file.file_name"
            class="mt-1 flex items-center justify-between"
          >
            <a
              :href="getStoredFileUrl(file.file_path)"
              target="_blank"
              class="text-sm text-blue-500 hover:underline"
            >
              {{ file.file_name }}
            </a>

            <button
              v-if="
                !isViewer &&
                userRole !== 'mmd' &&
                !isCrossSectionViewer
              "
              type="button"
              @click="deleteRequirementUpload(req, file)"
              class="ml-2 text-xs text-red-500"
            >
              ✕
            </button>
          </div>
        </div>

        <div
          v-if="
            !isViewer &&
            userRole !== 'mmd' &&
            !isCrossSectionViewer
          "
          class="mb-4"
        >
          <label class="text-sm text-gray-500">
            Images to upload:
          </label>

          <input
            type="file"
            multiple
            accept="image/*"
            @change="
              handleRequirementUpload(
                index,
                'image',
                $event
              )
            "
            class="
              flex h-10 w-full cursor-pointer rounded-md
              border bg-white px-3 py-2 text-sm text-gray-400
              hover:bg-amber-100
            "
          />
        </div>

        <div>
          <label class="text-sm text-gray-500">
            Attachments:
          </label>

          <div
            v-for="file in getRequirementUploads(
              req,
              'image'
            )"
            :key="file.id || file.file_name"
            class="mt-1 flex items-center justify-between"
          >
            <a
              :href="getStoredFileUrl(file.file_path)"
              target="_blank"
              class="text-sm text-blue-500 hover:underline"
            >
              {{ file.file_name }}
            </a>

            <button
              v-if="
                !isViewer &&
                userRole !== 'mmd' &&
                !isCrossSectionViewer
              "
              type="button"
              @click="deleteRequirementUpload(req, file)"
              class="ml-2 text-xs text-red-500"
            >
              ✕
            </button>
          </div>
        </div>
      </td>

      <!-- REMARKS -->
      <td
        class="border border-gray-300 p-3 align-top text-sm"
      >
        <div class="flex flex-col items-start">
          <label>Remarks/Status:</label>

          <textarea
            v-model="req.remarks"
            class="mb-3 h-[120px] w-full border px-2"
            :readonly="
              userRole === 'mmd' ||
              isViewer ||
              isCrossSectionViewer
            "
          ></textarea>

          <label>
            Recommendations/Lacking Submission:
          </label>

          <textarea
            v-model="req.recommendation"
            class="h-[120px] w-full border p-2 text-red-600"
            :readonly="
              userRole === 'mmd' ||
              isViewer ||
              isCrossSectionViewer
            "
          ></textarea>
        </div>
      </td>
    </tr>
  </template>

  <!-- ADD BUTTONS: OUTSIDE THE V-FOR -->
  <tr
    v-if="
      !isViewer &&
      userRole !== 'mmd' &&
      !isCrossSectionViewer
    "
  >
    <td
      colspan="3"
      class="border border-gray-300 p-3 text-center"
    >
      <div class="flex justify-center gap-3">
        <button
          type="button"
          @click="addRequirement"
          class="rounded bg-blue-500 px-4 py-2 text-white"
        >
          Add Requirement
        </button>

        <button
          type="button"
          @click="addSectionHeader"
          class="rounded bg-gray-700 px-4 py-2 text-white"
        >
          Add Section Header
        </button>


      </div>
    </td>
  </tr>
</tbody>
</table>

    <!-- Summary of Lacking Requirements -->
    <p class="text-left text-xl font-semibold p-5">SUMMARY OF LACKING REQUIREMENTS</p>
    <table class="w-full mb-5 text-left p-2 border border-collapse">
      <thead>
        <tr class="bg-green-800 text-white text-center">
          <th class="w-6/12 p-2 border text-base">Requirements</th>
          <th class="p-2 border text-base">Remarks or Status | Recommendation or Lacking Submission</th>
        </tr>
      </thead>
<tbody>
  <template
    v-for="(req, index) in requirements"
    :key="'summary-' + (req.id || index)"
  >
    <!-- SUMMARY HEADER -->
    <tr
      v-if="req.row_type === 'header'"
      class="bg-gray-200"
    >
      <td
        colspan="2"
        class="
          border px-3 py-2
          text-left font-bold uppercase
        "
      >
        {{ req.requirement_text }}
      </td>
    </tr>

    <!-- SUMMARY REQUIREMENT -->
    <tr v-else>
      <td class="border px-2 align-top text-xs">
        <b>
          {{ getRequirementDisplayNumber(index) }}.
        </b>

        {{ req.requirement_text }}
      </td>

      <td
        class="w-full border px-2 text-left align-top text-xs"
      >
        <label>
          Recommendation or Lacking Submission:
        </label>

        <div class="text-red-600">
          {{ req.recommendation }}
        </div>
      </td>
    </tr>
  </template>
</tbody>
    </table>

<!-- Status of Application -->
<p class="text-left text-xl font-semibold p-5 flex items-center">
  STATUS OF THE APPLICATION
  <span class="px-2 text-xs text-blue-600 cursor-pointer" v-if="!isViewer && userRole !== 'mmd' && !isCrossSectionViewer" @click="openEditModal">edit</span>
</p>
<table class="w-full border-collapse">
  <tbody>
    <tr>
      <td class="text-left text-base p-2 border w-2/4">Status: </td>
      <td class="text-left text-base p-2 border w-2/4">{{ details.status }}</td>
    </tr>
    <tr>
      <td class="text-left text-base p-2 border w-2/4">Stage of Processing: </td>
      <td class="text-left text-base p-2 border w-2/4">{{ details.stage_of_processing }}</td>
    </tr>
    <tr v-if="['Issued', 'Expired'].includes(details.status)">
      <td class="text-left text-base p-2 border w-2/4">Expiration Date: </td>
      <td class="text-left text-base p-2 border w-2/4">{{ details.expiration_date }}</td>
    </tr>

    <tr v-if="details.status === 'Issued'">
      <td class="text-left text-base p-2 border w-2/4">Renewal Filing Date: </td>
      <td class="text-left text-base p-2 border w-2/4">{{ details.renewal_file_date }}</td>
    </tr>

  </tbody>
</table>

<!-- Modal Section -->
<div v-if="EditModal" class="fixed top-0 left-0 w-full h-full flex items-center justify-center" style="background-color: rgba(0, 0, 0, 0.5); z-index: 1000;" @click.self="closeEditModal">
  <div class="bg-white rounded-lg w-1/4" style="max-width: 90%; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); animation: fadeIn 0.3s ease-in-out;">
    <div class="flex justify-between items-center p-4" style="border-bottom: 1px solid #ddd;"> 
      <h2 class="text-lg font-bold">Edit</h2>
    </div>
    <div class="mt-2 flex flex-col space-y-2">
      <div class="flex justify-between p-2 mt-4">
        <p class="mr-5">Status:</p>
        <select
          v-model="selectedCategory"
          class="w-72 pl-1 pr-1 bg-orange-100 rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50">
          <option value="" disabled selected class="text-center text-gray-100"></option>
          <option value="On-going Process">On-going Process</option>
          <option value="Issued">Issued</option>
          <option value="Expired">Expired</option>
          <option value="Denied">Denied</option>
          <option value="With Order of Finality">With Order of Finality</option>
          <option value="Endorsed to MGB CO for Clearance">Endorsed to MGB CO for Clearance</option>
          <option value="Endorsed to MGB CO for Approval">Endorsed to MGB CO for Approval</option>
        </select>
      </div>

      <!-- Conditionally render this select input when "On-going Process" is selected -->
      <div v-if="selectedCategory === 'On-going Process'" class="flex justify-between p-2 mt-4">
        <p class="mr-5">Stage of Processing:</p>
        <select v-model="selectedOngoingProcessing" class="w-72 pl-1 pr-1 bg-orange-100 rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50">
          <option value="" disabled selected class="text-center text-gray-100"></option>
          <option value="Under Pre-Processing by Mining Tenement Evaluation Section">Under Pre-Processing by Mining Tenement Evaluation Section</option>
          <option value="Under Preliminary Evaluation">Under Preliminary Evaluation</option>
          <option value="Pending Area Clearance/Status (FMS/EMPAS,LMS)">Pending Area Clearance/Status (FMS/EMPAS,LMS)</option>
          <option value="Undergoing Publication/Posting/Radio Announcement">Undergoing Publication/Posting/Radio Announcement</option>
          <option value="Published/Posted Announcement within 30-days period for possible protest/adverse claim">Published/Posted Announcement within 30-days period for possible protest/adverse claim</option>
          <option value="With mining dispute filed at Panel of Arbitrators">With mining dispute filed at Panel of Arbitrators</option>
          <option value="Appeal to the Mines Adjudication Board/LSD-CO/OP">Appeal to the Mines Adjudication Board/LSD-CO/OP</option>
          <option value="Pending NCIP Certification/Proof of Consultation from LGU,ECC, etc.">Pending NCIP Certification/Proof of Consultation from LGU,ECC, etc.</option>
          <option value="Under Final Evaluation by R.O.">Under Final Evaluation by R.O.</option>
          <option value="Endorsed to Central Office">Endorsed to Central Office</option>
          <option value="Denied by MGB-RO/COP/PA/MAB but within grace period for Motion for Reconsideration or Appeal">Denied by MGB-RO/COP/PA/MAB but within grace period for Motion for Reconsideration or Appeal</option>
          <option value="Denied/Rejected by MGB-RO/COP/PA/MAB but with pending Motion for Reconsideration or Appeal">Denied/Rejected by MGB-RO/COP/PA/MAB but with pending Motion for Reconsideration or Appeal</option>
          <option value="A. Others (Renewal)">A. Others (Renewal)</option>
          <option value="B. Others (With Clearance)">B. Others (With Clearance)</option>
          <option value="Conversion from Other Tenement">Conversion from Other Tenement</option>
          <option value="Denied by MGB-RO/COP/PA/MAP/DENR but with pending Appeal at the O.P.">Denied by MGB-RO/COP/PA/MAP/DENR but with pending Appeal at the O.P.</option>
          <option value="- - -">- - -</option>
        </select>
      </div>

      <!-- Expiration date input, enabled when "Issued" is selected -->
      <div class="flex justify-between p-2 mt-4">
        <p class="mr-5">
          Expiration Date:
          <span
            v-if="['Issued', 'Expired'].includes(selectedCategory)"
            class="text-red-500"
          >
            *
          </span>
        </p>

        <input
          v-model="expiration_date"
          type="date"
          :disabled="!['Issued', 'Expired'].includes(selectedCategory)"
          class="w-72 pl-1 pr-1 bg-orange-100 rounded-md border-gray-300 shadow-sm
                disabled:bg-gray-200 disabled:cursor-not-allowed"
        />
      </div>

      <div class="flex justify-between p-2 mt-4">
        <p class="mr-5">Renewal Date Filed:</p>
        <input
          v-model="renewal_file_date"
          type="date"
          :disabled="selectedCategory !== 'Issued'"
          class="w-72 pl-1 pr-1 bg-orange-100 rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 disabled:bg-gray-200 disabled:cursor-not-allowed"
        />
      </div>
    </div>

    <div class="p-4 text-right" style="border-top: 1px solid #ddd;">
      <!-- Save Button -->
      <button @click="saveChanges" class="py-1 px-2 mx-2 rounded cursor-pointer text-white hover:text-gray-950 bg-green-800 hover:bg-green-100">Save</button>
      <!-- Close Button -->
      <button @click="closeEditModal" class="py-1 px-2 mx-2 rounded cursor-pointer text-white hover:bg-red-700 bg-red-800">Close</button>
    </div>
  </div>
</div>



    <!-- Overall Remarks/Status/Recommendations -->
        <p class="text-left text-xl font-semibold p-5">OVERALL REMARKS/ RECOMMENDATIONS</p>
        <textarea class="rounded w-full p-2 border" style="height: 300px;" v-model="overallStatus"></textarea>

        <p class="text-left text-xl font-semibold p-5">SIGNATURES</p>

        <!-- THREE COLUMNS IN ONE ROW -->
        <div class="grid grid-cols-3 gap-x-10">

          <!-- Prepared by -->
          <div>
            <h3 class="text-lg font-semibold mb-3 text-left">Prepared by:</h3>

            <div
              v-for="(person, index) in preparedBy"
              :key="person.id || 'prep-' + index"
              class="flex gap-2 mb-2 items-center"
            >
              <input
                v-model="person.name"
                type="text"
                placeholder="Name"
                class="border p-2 w-40"
              />
              <input
                v-model="person.designation"
                type="text"
                placeholder="Designation"
                class="border p-2 w-48"
              />
              <button v-if="!isViewer && userRole !== 'mmd' && !isCrossSectionViewer"
                @click="removeSignature('preparedBy', index)"
                class="bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600"
                title="Remove signature"
              >
                ✕
              </button>
            </div>

            <button
              v-if="!isViewer && userRole !== 'mmd' && !isCrossSectionViewer"
              @click="preparedBy.push({ id: null, name: '', designation: '' })"
              class="bg-blue-500 text-white px-3 py-1 rounded text-sm mt-2"
            >
              Add Row
            </button>
          </div>

          <!-- Received by -->
          <div>
            <h3 class="text-lg font-semibold mb-3 text-left">Received by:</h3>

            <div
              v-for="(person, index) in receivedBy"
              :key="person.id || 'rec-' + index"
              class="flex gap-2 mb-2 items-center"
            >
              <input
                v-model="person.name"
                type="text"
                placeholder="Name"
                class="border p-2 w-40"
              />
              <input
                v-model="person.designation"
                type="text"
                placeholder="Designation"
                class="border p-2 w-48"
              />
              <button v-if="!isViewer && userRole !== 'mmd' && !isCrossSectionViewer"
                @click="removeSignature('receivedBy', index)"
                class="bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600"
                title="Remove signature"
              >
                ✕
              </button>
            </div>

            <button
              v-if="!isViewer && userRole !== 'mmd' && !isCrossSectionViewer"
              @click="receivedBy.push({ id: null, name: '', designation: '' })"
              class="bg-blue-500 text-white px-3 py-1 rounded text-sm mt-2"
            >
              Add Row
            </button>
          </div>

          <!-- Received / Noted by -->
          <div>
            <h3 class="text-lg font-semibold mb-3 text-left">Received / Noted by:</h3>

            <div
              v-for="(person, index) in receivedNotedBy"
              :key="person.id || 'note-' + index"
              class="flex gap-2 mb-2 items-center"
            >
              <input
                v-model="person.name"
                type="text"
                placeholder="Name"
                class="border p-2 w-40"
              />
              <input
                v-model="person.designation"
                type="text"
                placeholder="Designation"
                class="border p-2 w-48"
              />
              <button v-if="!isViewer && userRole !== 'mmd' && !isCrossSectionViewer"
                @click="removeSignature('receivedNotedBy', index)"
                class="bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600"
                title="Remove signature"
              >
                ✕
              </button>
            </div>

            <button
              v-if="!isViewer && userRole !== 'mmd'&& !isCrossSectionViewer"
              @click="receivedNotedBy.push({ id: null, name: '', designation: '' })"
              class="bg-blue-500 text-white px-3 py-1 rounded text-sm mt-2"
            >
              Add Row
            </button>
          </div>


</div>

    <div class="m-4 flex flex-col items-center justify-center">

      <!-- PROGRESS SECTION ABOVE BUTTONS -->
      <div
        v-if="isUpdating"
        class="mb-4 w-full max-w-md"
      >
        <!-- WITH FILE UPLOAD -->
        <template v-if="hasPendingUploads">
          <div class="mb-1 flex justify-between text-sm">
            <span>
              {{
                uploadProgress < 100
                  ? 'Uploading files...'
                  : 'Processing and saving...'
              }}
            </span>

            <span>{{ uploadProgress }}%</span>
          </div>

          <div
            class="
              h-3 w-full overflow-hidden
              rounded-full bg-gray-200
            "
          >
            <div
              class="
                h-full rounded-full bg-blue-600
                transition-all duration-300
              "
              :style="{
                width: `${uploadProgress}%`
              }"
            ></div>
          </div>

          <p
            v-if="uploadProgress === 100"
            class="mt-2 text-center text-xs text-gray-600"
          >
            Upload completed. The server is storing and processing the files.
          </p>
        </template>

        <!-- WITHOUT FILE UPLOAD -->
        <div
          v-else
          class="text-center text-sm text-gray-700"
        >
          <span class="font-medium">
            Saving application data...
          </span>
        </div>
      </div>

      <!-- BUTTON ROW -->
      <div class="flex flex-wrap items-center justify-center gap-3">
        <button
          v-if="
            !isViewer &&
            userRole !== 'mmd' &&
            !isCrossSectionViewer
          "
          type="button"
          :disabled="isUpdating"
          class="
            h-10 w-40 rounded-md
            bg-green-800 text-white
            transition-all duration-300
            hover:bg-green-100 hover:text-gray-950
            disabled:cursor-not-allowed
            disabled:bg-gray-400
            disabled:text-white
          "
          @click="update"
        >
          {{ isUpdating ? 'UPDATING...' : 'UPDATE' }}
        </button>

        <button
          type="button"
          :disabled="isUpdating"
          class="
            h-10 w-36 rounded-md
            bg-green-800 text-white
            transition-all duration-300
            hover:bg-green-100 hover:text-gray-950
            disabled:cursor-not-allowed
            disabled:bg-gray-400
          "
          @click="toggleModal"
        >
          {{ isVisible ? 'Close' : 'View' }}
        </button>

        <button
          v-if="details.status === 'Issued'"
          type="button"
          :disabled="isUpdating"
          class="
            h-10 w-36 rounded-md
            bg-green-800 text-white
            transition-all duration-300
            hover:bg-green-100 hover:text-gray-950
            disabled:cursor-not-allowed
            disabled:bg-gray-400
          "
          @click="navigateToRenewal(details.id)"
        >
          Renewal
        </button>
      </div>

      <!-- MODAL OVERLAY -->
      <div
        v-if="isVisible"
        class="fixed left-0 top-0 flex h-full w-full items-center justify-center"
        style="
          background: rgba(0, 0, 0, 0.5);
          z-index: 1000;
        "
        @click.self="toggleModal"
      >
        <div
          class="relative w-4/5 rounded-lg bg-white"
          style="max-width: 640px;"
        >
          <faxx
            :key="factsheetRefreshKey"
            :detail_id="detail_id"
          />
        </div>
      </div>

    </div>

    

  </div>
</div>
</template>


<script>
import Header from '../../components/header.vue'
import UserBtn from '../../components/user-dbbtn.vue'
import faxx from '../mtes/factsheet.vue'
import { API_BASE_URL } from '../../config'
import axios from 'axios'



export default {
  name: 'typeapp',
  components: {
    Header,
    UserBtn,
    faxx
  },
  props: {
    detail_id: String,
  },
  computed: {
  hasPendingUploads() {
    return this.requirements.some(req => {
      return (req.uploads || []).some(
        upload => upload.file instanceof File
      );
    });
  },
  applicationType() {
    const value = String(this.details.application || '')
      .trim()
      .toLowerCase();

    const aliases = {
      ftta: 'ftta',
      'financial or technical assistance agreement': 'ftta',

      mpsa: 'mpsa',
      'mineral production sharing agreement': 'mpsa',

      ep: 'ep',
      'exploration permit': 'ep',

      isg: 'isg',
      isag: 'isg',
      'industrial sand and gravel permit': 'isg',
      'industrial sand and gravel': 'isg',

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
      'mineral ore export permit': 'moep'
    };

    return aliases[value] || value;
  },


    isViewer() {
      return (localStorage.getItem('section') || localStorage.getItem('userRole') || '')
        .trim()
        .toLowerCase() === 'asviewer'
    },
    isCrossSectionViewer() {
      const ownSection = (localStorage.getItem('section') || localStorage.getItem('userRole') || '')
        .trim()
        .toLowerCase()

      const allowedSections = JSON.parse(localStorage.getItem('allowed_sections') || '[]')

      const pageSection = 'mtes' // this FTAA table belongs to MTES

      return allowedSections.includes(pageSection) && ownSection !== pageSection
    }

  },
  data() {
    return {
      factsheetRefreshKey: 0,
      userRole: localStorage.getItem('userRole'),
      currentPage: 1, // Track the current page number
      totalPages: 5,  // Set the total number of pages (this can be dynamic based on the content)
      EditModal: false,
      selectedCategory: '',
      selectedOngoingProcessing: '',
      expiration_date: '',
      renewal_file_date: '',
      details: {},
      showModal: false,
      editDetails: {
        tenement_name: '',
        tenement_number: '',
        category: '',
        email: '',
        authorized_rep: '',
        commodity: '',
        address: '',
        date_filed: '',
        contact_no: '',
        others: '',
        oth_rs: '',
        barangay: '',
        city: '',
        province: '',
        area_hectares: '',
        barangay1: '',
        city1: '',
        province1: '',
        area_hectares1: '',
        barangay2: '',
        city2: '',
        province2: '',
        area_hectares2: '',
        barangay3: '',
        city3: '',
        province3: '',
        area_hectares3: ''
      },
      isUpdating: false,
      uploadProgress: 0,
      isLoading: false,
      id: null,
      overallStatus: '',
      isVisible: false,
      showChildComponent: false,
      selectedStatus: '',
      otherStatus: '',
      draggedRequirementIndex: null,
      draggedChronologyIndex: null,
      visibleLocationCount: 1,

      requirements: [],
      chronology: [],
      preparedBy: [],
      receivedBy: [],
      receivedNotedBy: []
    };
  },
  methods: {


      startRequirementDrag(index, event) {
        this.draggedRequirementIndex = index;

        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData(
          'text/plain',
          String(index)
        );
      },

      dropRequirement(targetIndex) {
        const sourceIndex = this.draggedRequirementIndex;

        if (
          sourceIndex === null ||
          sourceIndex === targetIndex
        ) {
          this.draggedRequirementIndex = null;
          return;
        }

        const [movedRequirement] = this.requirements.splice(
          sourceIndex,
          1
        );

        this.requirements.splice(
          targetIndex,
          0,
          movedRequirement
        );

        // Update the order saved to the database
        this.requirements.forEach((requirement, index) => {
          requirement.requirement_no = index + 1;
        });

        this.draggedRequirementIndex = null;
      },

      endRequirementDrag() {
        this.draggedRequirementIndex = null;
      },
      normalizeTemplateRequirements(templateRows = []) {
        return templateRows.map((item, index) => {
          const rowType =
            item.row_type === 'header'
              ? 'header'
              : 'requirement';

          return {
            id: null,
            requirement_no: index + 1,
            requirement_text: item.requirement_text || '',
            row_type: rowType,
            remarks: '',
            recommendation: '',
            uploads: []
          };
        });
      },

      async loadRequirementTemplate(requireConfirmation = true) {
        if (!this.applicationType) {
          alert('Application type is not available.');
          return;
        }

        if (
          requireConfirmation &&
          this.requirements.length > 0
        ) {
          const confirmed = confirm(
            'Loading the template will replace the current requirements on this page. Continue?'
          );

          if (!confirmed) {
            return;
          }
        }

        try {
          const response = await axios.get(
            `${API_BASE_URL}/api/mandatory-requirement-templates/` +
            `${encodeURIComponent(this.applicationType)}`
          );

          const templateRows = Array.isArray(response.data)
            ? response.data
            : Array.isArray(response.data?.data)
              ? response.data.data
              : [];

          if (templateRows.length === 0) {
            if (requireConfirmation) {
              alert(
                `No saved requirement template exists for ` +
                `${this.applicationType.toUpperCase()}.`
              );
            }

            return;
          }

          this.requirements =
            this.normalizeTemplateRequirements(templateRows);
        } catch (error) {
          console.error(
            'Failed to load requirement template:',
            error
          );

          alert(
            error.response?.data?.message ||
            'Failed to load the requirement template.'
          );
        }
      },

      async saveRequirementsAsTemplate({
        confirmSave = true,
        showSuccess = true
      } = {}) {
        if (!this.applicationType) {
          throw new Error(
            'Application type is not available. Template cannot be saved.'
          );
        }

        const requirementsToSave = this.requirements
          .map(item => ({
            requirement_text: String(
              item.requirement_text || ''
            ).trim(),

            row_type:
              item.row_type === 'header'
                ? 'header'
                : 'requirement'
          }))
          .filter(item => item.requirement_text !== '');

        /*
        * Do not overwrite an existing template with an empty list.
        */
        if (requirementsToSave.length === 0) {
          console.warn(
            'Template was not updated because there are no requirements.'
          );

          return false;
        }

        if (confirmSave) {
          const confirmed = confirm(
            `Replace the saved ${this.applicationType.toUpperCase()} ` +
            `template with the current requirement list?`
          );

          if (!confirmed) {
            return false;
          }
        }

        try {
          await axios.post(
            `${API_BASE_URL}/api/mandatory-requirement-templates/` +
            `${encodeURIComponent(this.applicationType)}`,
            {
              requirements: requirementsToSave
            }
          );

          if (showSuccess) {
            alert(
              'Requirement template saved successfully. ' +
              'It can now be loaded by other applications of the same type.'
            );
          }

          return true;
        } catch (error) {
          console.error(
            'Failed to save requirement template:',
            error
          );

          /*
          * When called by UPDATE, rethrow the error so the main
          * update catch block knows that template saving failed.
          */
          if (!showSuccess) {
            throw error;
          }

          alert(
            error.response?.data?.message ||
            'Failed to save the requirement template.'
          );

          return false;
        }
      },



    calculateTotalArea(detail = {}) {
      const areaFields = [
        'area_hectares',
        'area_hectares1',
        'area_hectares2',
        'area_hectares3'
      ];

      const total = areaFields.reduce((sum, field) => {
        const value = parseFloat(detail[field]);

        return sum + (Number.isFinite(value) ? value : 0);
      }, 0);

      return Number(total.toFixed(4));
    },

    addRequirement() {
      this.requirements.push({
        id: null,
        requirement_no: this.requirements.length + 1,
        requirement_text: '',
        row_type: 'requirement',
        remarks: '',
        recommendation: '',
        uploads: []
      });
    },
    
    addSectionHeader() {
    const headerName = prompt(
      'Enter the requirement group name:',
      'OTHER REQUIREMENTS'
    );

    if (!headerName || !headerName.trim()) {
      return;
    }

    this.requirements.push({
      id: null,
      requirement_no: this.requirements.length + 1,
      requirement_text: headerName.trim(),
      row_type: 'header',
      remarks: '',
      recommendation: '',
      uploads: []
    });

    this.renumberRequirementRows();
  },



    renumberRequirementRows() {
      this.requirements.forEach((item, index) => {
        item.requirement_no = index + 1;
      });
    },

    getRequirementDisplayNumber(index) {
      let visibleNumber = 0;

      for (
        let currentIndex = 0;
        currentIndex <= index;
        currentIndex++
      ) {
        const row = this.requirements[currentIndex];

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


    removeRequirement(index) {
      const requirement = this.requirements[index];

      if (!requirement) {
        return;
      }

      const message =
        requirement.row_type === 'header'
          ? 'Are you sure you want to remove this section header?'
          : 'Are you sure you want to remove this requirement?';

      if (!confirm(message)) {
        return;
      }

      this.requirements.splice(index, 1);
      this.renumberRequirementRows();
    },

    handleRequirementUpload(index, fileType, event) {
      const files = event?.target?.files;

      if (!files?.length) {
        return;
      }

      const MAX_FILE_SIZE =
        2 * 1024 * 1024 * 1024; // 2 GB

      for (const file of files) {
        if (file.size > MAX_FILE_SIZE) {
          alert(
            `${file.name} exceeds the maximum file size of 2 GB.`
          );

          continue;
        }

        this.requirements[index].uploads.push({
          id: null,
          file_name: file.name,
          file_path: '',
          file_type: fileType,
          file
        });
      }

      event.target.value = '';
    },

    getRequirementUploads(req, type) {
      return (req.uploads || []).filter(file => file.file_type === type);
    },

    getStoredFileUrl(filePath) {
      return `${API_BASE_URL}/storage/${filePath}`;
    },

    async deleteRequirementUpload(req, upload) {
      if (!confirm('Delete this file?')) return;

      if (!upload.id) {
        req.uploads = req.uploads.filter(f => f !== upload);
        return;
      }

      try {
        await axios.delete(`${API_BASE_URL}/api/mandatory-requirement-uploads/${upload.id}`);
        req.uploads = req.uploads.filter(f => f.id !== upload.id);
      } catch (error) {
        console.error(error);
        alert('Failed to delete file');
      }
    },

    removeSignature(arrayName, index) {
      this[arrayName].splice(index, 1);

      if (this[arrayName].length === 0) {
        this[arrayName].push({ id: null, name: '', designation: '' });
      }
    },
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    scrollToBottom() {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    },

    formatLocation(detail) {
      const locations = [
        `${detail.barangay}, ${detail.city}, ${detail.province} <span style="color: red;">(${detail.area_hectares} hectare/s)</span>`, // Apply color to area_hectares
        `${detail.barangay1}, ${detail.city1}, ${detail.province1} <span style="color: red;">(${detail.area_hectares1} hectare/s)</span>`,
        `${detail.barangay2}, ${detail.city2}, ${detail.province2} <span style="color: red;">(${detail.area_hectares2} hectare/s)</span>`,
        `${detail.barangay3}, ${detail.city3}, ${detail.province3} <span style="color: red;">(${detail.area_hectares3} hectare/s)</span>`
      ];

      // Filter out invalid locations
      const validLocations = locations.filter(loc => 
        !loc.includes('null') && !loc.includes('undefined') && loc.trim() !== ', , '
      );

      return validLocations.join('<br>'); // Join locations with a line break
    },
    openEditModal() {
      this.EditModal = true;
      this.selectedCategory = this.details.status;
      this.selectedOngoingProcessing = this.details.status === 'On-going Process' ? this.details.stage_of_processing : '';
      this.expiration_date = this.details.expiration_date || '';
      this.renewal_file_date = this.details.renewal_file_date || '';
    },
    closeEditModal() {
      this.EditModal = false;
      this.resetSelections();
    },
    addLocation() {
      if (this.visibleLocationCount < 4) {
        this.visibleLocationCount++;
      }
    },
    showEditModal() {
      this.editDetails = {
        tenement_name: this.details.tenement_name || '',
        tenement_number: this.details.tenement_number || '',
        category: this.details.category || '',
        email: this.details.email || '',
        authorized_rep: this.details.authorized_rep || '',
        commodity: this.details.commodity || '',
        address: this.details.address || '',
        date_filed: this.details.date_filed || '',
        contact_no: this.details.contact_no || '',
        others: this.details.others || '',
        oth_rs: this.details.oth_rs || '',

        barangay: this.details.barangay || '',
        city: this.details.city || '',
        province: this.details.province || '',
        area_hectares: this.details.area_hectares || '',

        barangay1: this.details.barangay1 || '',
        city1: this.details.city1 || '',
        province1: this.details.province1 || '',
        area_hectares1: this.details.area_hectares1 || '',

        barangay2: this.details.barangay2 || '',
        city2: this.details.city2 || '',
        province2: this.details.province2 || '',
        area_hectares2: this.details.area_hectares2 || '',

        barangay3: this.details.barangay3 || '',
        city3: this.details.city3 || '',
        province3: this.details.province3 || '',
        area_hectares3: this.details.area_hectares3 || ''
      };

      const hasLocation1 =
        this.details.barangay1 || this.details.city1 || this.details.province1 || this.details.area_hectares1;

      const hasLocation2 =
        this.details.barangay2 || this.details.city2 || this.details.province2 || this.details.area_hectares2;

      const hasLocation3 =
        this.details.barangay3 || this.details.city3 || this.details.province3 || this.details.area_hectares3;

      this.visibleLocationCount = 1;

      if (hasLocation1) this.visibleLocationCount = 2;
      if (hasLocation2) this.visibleLocationCount = 3;
      if (hasLocation3) this.visibleLocationCount = 4;

      this.showModal = true;
    },

    hideEditModal() {
      this.showModal = false;
    },
    async saveApplicationDetails() {
  if (!this.id) {
    this.handleError('ID is undefined. Cannot save changes.');
    return;
  }

  this.isLoading = true;

  try {
    const formData = new FormData();

    Object.entries(this.editDetails).forEach(([key, value]) => {
      formData.append(key, value ?? '');
      
    });
    formData.append('updated_by', localStorage.getItem('userId'))

    await axios.post(`${API_BASE_URL}/api/update_details/${this.id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });

    alert('Application details updated successfully');
    await this.getDetails();
    this.hideEditModal();
  } catch (error) {
    this.handleError(error);
  } finally {
    this.isLoading = false;
  }
},
    createFormData1() {
      const formData = new FormData();
      formData.append('tenement_number', this.tenement_number);
      return formData;
    },
    resetSelections() {
      this.selectedCategory = '';
      this.selectedOngoingProcessing = '';
      this.expiration_date = '';
      this.renewal_file_date = '';
    },
    
    async saveChanges() {
      if (!this.id) return;

      // validation
      const isPermitStatus =
        ['Issued', 'Expired'].includes(this.selectedCategory)

      if (isPermitStatus && !this.expiration_date) {
        alert('Expiration Date is required for an Issued or Expired application.')
        return
      }

      this.isLoading = true;

      try {
        const formData = this.createFormData();

        await axios.post(`${API_BASE_URL}/api/update_status/${this.id}`, formData);

        const detailsForm = new FormData();
        detailsForm.append('updated_by', localStorage.getItem('userId'));
        detailsForm.append('expiration_date', this.expiration_date || '');
        detailsForm.append('renewal_file_date', this.renewal_file_date || '');

        await axios.post(`${API_BASE_URL}/api/update_details/${this.id}`, detailsForm);

        // ✅ UPDATE UI IMMEDIATELY (NO REFRESH)
        this.details.status = this.selectedCategory;
        this.details.stage_of_processing =
          this.selectedCategory === 'On-going Process'
            ? this.selectedOngoingProcessing
            : '';

        this.details.expiration_date = this.expiration_date;
        this.details.renewal_file_date = this.renewal_file_date;

        this.closeEditModal();

      } catch (error) {
        console.error(error);
      } finally {
        this.isLoading = false;
      }
    },

    createFormData() {
      const formData = new FormData()

      formData.append('status', this.selectedCategory)

      if (this.selectedCategory === 'On-going Process') {
        formData.append(
          'stage_of_processing',
          this.selectedOngoingProcessing
        )
      } else {
        formData.append('stage_of_processing', '')
      }

      if (['Issued', 'Expired'].includes(this.selectedCategory)) {
        formData.append(
          'expiration_date',
          this.expiration_date || ''
        )
      }

      return formData
    },

    handleError(error) {
      console.error('Error saving changes:', error);
      if (error.response) {
        console.error('Response data:', error.response.data);
        alert(`Failed to update details: ${error.response.data.message || 'Unknown error'}`);
      } else if (error.request) {
        alert('Failed to update details: No response from server.');
      } else {
        alert('Failed to update details: ' + error.message);
      }
    },
    //
    toggleModal() {
      /*
      * Force a new factsheet instance whenever View is opened.
      * The new instance will fetch the latest requirements.
      */
      if (!this.isVisible) {
        this.factsheetRefreshKey++;
      }

      this.isVisible = !this.isVisible;
    },

    navigateToRenewal(detail_id) {
            window.location.href = `/Renewal/${detail_id}`;
        },


      async getDetails() {
          try {
            const detailId = this.$route.params.detail_id;

            const detailsResponse = await axios.get(`${API_BASE_URL}/get_details/${detailId}`);
            this.details = detailsResponse.data || {};
            this.id = this.details.id;

            try {
              const overallstatus = await axios.get(`${API_BASE_URL}/api/get_mtsrstatus`);
              const filteredoverall = overallstatus.data.find(
                req => req.id_reference === parseInt(detailId)
              );
              this.overallStatus = filteredoverall?.overallstatus || '';
            } catch (error) {
              console.error('Error fetching mtsrstatus:', error);
              this.overallStatus = '';
            }

            try {
              const requirementsResponse = await axios.get(`${API_BASE_URL}/api/mandatory_requirements/${detailId}`);

              const rawRequirements = Array.isArray(requirementsResponse.data)
                ? requirementsResponse.data
                : Array.isArray(requirementsResponse.data?.data)
                  ? requirementsResponse.data.data
                  : [];

            if (rawRequirements.length > 0) {
              // The current application already has saved requirements.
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
            } else {
              // No requirements saved for this record.
              // Copy the reusable template for its application type.
              this.requirements = [];

              await this.loadRequirementTemplate(false);
            }
            } catch (error) {
              console.error('Error fetching requirements:', error);

              this.requirements = [];

              await this.loadRequirementTemplate(false);
            }

            try {
              const chronologyResponse = await axios.get(`${API_BASE_URL}/api/chronology/${detailId}`);
              const rawChronology = Array.isArray(chronologyResponse.data)
                ? chronologyResponse.data
                : Array.isArray(chronologyResponse.data?.data)
                  ? chronologyResponse.data.data
                  : [];

              this.chronology = rawChronology.map(item => ({
                id: item.id,
                date: item.chronology_date || '',
                remarks: item.chronology_remarks || ''
              }));
            } catch (error) {
              console.error('Error fetching chronology:', error);
              this.chronology = [];
            }

            if (this.chronology.length === 0) {
              this.chronology = [{ id: null, date: '', remarks: '' }];
            }


            try {
            const signaturesResponse = await axios.get(`${API_BASE_URL}/api/signatures/${detailId}`);
            const rawSignatures = Array.isArray(signaturesResponse.data)
              ? signaturesResponse.data
              : Array.isArray(signaturesResponse.data?.data)
                ? signaturesResponse.data.data
                : [];

            this.preparedBy = rawSignatures
              .filter(item => item.signature_type === 'prepared')
              .map(item => ({
                id: item.id,
                name: item.name || '',
                designation: item.designation || ''
              }));

            this.receivedBy = rawSignatures
              .filter(item => item.signature_type === 'received')
              .map(item => ({
                id: item.id,
                name: item.name || '',
                designation: item.designation || ''
              }));

            this.receivedNotedBy = rawSignatures
              .filter(item => item.signature_type === 'received_noted')
              .map(item => ({
                id: item.id,
                name: item.name || '',
                designation: item.designation || ''
              }));

          } catch (error) {
            console.error('Error fetching signatures:', error);
            this.preparedBy = [{ id: null, name: '', designation: '' }];
            this.receivedBy = [{ id: null, name: '', designation: '' }];
            this.receivedNotedBy = [{ id: null, name: '', designation: '' }];
          }

          } catch (error) {
            console.error('Error fetching details:', error);

          this.requirements = [];

            this.chronology = [{ id: null, date: '', remarks: '' }];
          }


      },


    addChronologyRow() {
      this.chronology.push({ id: null, date: '', remarks: '' });
    },

    startChronologyDrag(index, event) {
      this.draggedChronologyIndex = index;

      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData(
        'text/plain',
        String(index)
      );
    },

    dropChronology(targetIndex) {
      const sourceIndex = this.draggedChronologyIndex;

      if (
        sourceIndex === null ||
        sourceIndex === targetIndex
      ) {
        this.draggedChronologyIndex = null;
        return;
      }

      const reordered = [...this.chronology];

      const [movedEntry] = reordered.splice(
        sourceIndex,
        1
      );

      reordered.splice(
        targetIndex,
        0,
        movedEntry
      );

      this.chronology = reordered;

      // Keep the database order synchronized
      this.chronology.forEach((entry, index) => {
        entry.sort_order = index + 1;
      });

      this.draggedChronologyIndex = null;
    },

    endChronologyDrag() {
      this.draggedChronologyIndex = null;
    },

    async removeChronologyRow(index) {
      const row = this.chronology[index];

      // ✅ ADD CONFIRM MESSAGE
      const confirmed = confirm('Are you sure you want to remove this chronology entry?');

      if (!confirmed) return;

      // If saved in DB → delete immediately (optional but better)
      if (row.id) {
        try {
          await axios.delete(`${API_BASE_URL}/api/chronology/${row.id}`);
        } catch (error) {
          console.error(error);
          alert('Failed to delete from database');
          return;
        }
      }

      // Remove from UI
      this.chronology.splice(index, 1);

      // Ensure at least 1 row remains
      if (this.chronology.length === 0) {
        this.chronology.push({ id: null, date: '', remarks: '' });
      }
    },

    async update() {
      /*
      |--------------------------------------------------------------------------
      | PREVENT REPEATED UPDATE CLICKS
      |--------------------------------------------------------------------------
      */

      if (this.isUpdating) {
        return;
      }

      /*
      |--------------------------------------------------------------------------
      | VALIDATE REQUIREMENTS
      |--------------------------------------------------------------------------
      */

      if (
        !Array.isArray(this.requirements) ||
        this.requirements.length === 0
      ) {
        alert(
          'At least one mandatory requirement or section header is required.'
        );

        return;
      }

      const hasBlankRequirementText =
        this.requirements.some(requirement => {
          return (
            !requirement.requirement_text ||
            String(requirement.requirement_text).trim() === ''
          );
        });

      if (hasBlankRequirementText) {
        alert(
          'Please enter text for every requirement and section header.'
        );

        return;
      }

      /*
      |--------------------------------------------------------------------------
      | VALIDATE CHRONOLOGY
      |--------------------------------------------------------------------------
      | A chronology row may remain completely empty.
      | A date is required only when remarks have been entered.
      */

      const hasEmptyChronologyDate =
        this.chronology.some(item => {
          const hasRemarks =
            item.remarks &&
            String(item.remarks).trim() !== '';

          const hasDate =
            item.date &&
            String(item.date).trim() !== '';

          return hasRemarks && !hasDate;
        });

      if (hasEmptyChronologyDate) {
        alert(
          'Please provide a date for every chronology entry that has remarks.'
        );

        return;
      }

      /*
      |--------------------------------------------------------------------------
      | VALIDATE INDIVIDUAL AND COMBINED NEW FILE SIZES
      |--------------------------------------------------------------------------
      | Existing database uploads are not counted because they do not have
      | an upload.file property.
      */

      const MAX_FILE_SIZE =
        2 * 1024 * 1024 * 1024; // 2 GB per file

      const MAX_TOTAL_UPLOAD_SIZE =
        2.5 * 1024 * 1024 * 1024; // 2.5 GB total request

      let totalUploadSize = 0;
      let oversizedFileName = '';

      this.requirements.forEach(requirement => {
        (requirement.uploads || []).forEach(upload => {
          if (upload.file instanceof File) {
            if (upload.file.size > MAX_FILE_SIZE) {
              oversizedFileName = upload.file.name;
            }

            totalUploadSize += upload.file.size;
          }
        });
      });

      if (oversizedFileName) {
        alert(
          `${oversizedFileName} exceeds the maximum file size of 2 GB.`
        );

        return;
      }

      if (totalUploadSize > MAX_TOTAL_UPLOAD_SIZE) {
        alert(
          'The combined size of newly selected files exceeds 2.5 GB. ' +
          'Please upload fewer files at one time.'
        );

        return;
      }

      /*
      |--------------------------------------------------------------------------
      | BEGIN UPDATE
      |--------------------------------------------------------------------------
      */

      this.isUpdating = true;
      this.uploadProgress = 0;

      try {
        const detailId =
          this.$route.params.detail_id ||
          this.detail_id;

        if (!detailId) {
          throw new Error(
            'Application detail ID is unavailable.'
          );
        }

        const updatedBy =
          localStorage.getItem('userId') || '';

        /*
        |--------------------------------------------------------------------------
        | BUILD MANDATORY REQUIREMENTS FORM DATA
        |--------------------------------------------------------------------------
        */

        console.log(
          '1. Preparing mandatory requirements...'
        );

        const requirementsForm = new FormData();

        requirementsForm.append(
          'id_reference',
          detailId
        );

        requirementsForm.append(
          'updated_by',
          updatedBy
        );

        requirementsForm.append(
          'requirements',
          JSON.stringify(
            this.requirements.map((req, index) => {
              const rowType =
                req.row_type === 'header'
                  ? 'header'
                  : 'requirement';

              return {
                id: req.id || null,

                requirement_no:
                  index + 1,

                requirement_text:
                  String(
                    req.requirement_text || ''
                  ).trim(),

                row_type:
                  rowType,

                remarks:
                  rowType === 'header'
                    ? null
                    : (req.remarks || null),

                recommendation:
                  rowType === 'header'
                    ? null
                    : (req.recommendation || null)
              };
            })
          )
        );

        /*
        |--------------------------------------------------------------------------
        | APPEND ONLY NEWLY SELECTED FILES
        |--------------------------------------------------------------------------
        */

        this.requirements.forEach((req, index) => {
          if (req.row_type === 'header') {
            return;
          }

          (req.uploads || []).forEach(upload => {
            if (upload.file instanceof File) {
              requirementsForm.append(
                `uploads[${index}][]`,
                upload.file
              );

              requirementsForm.append(
                `uploads_meta[${index}][]`,
                upload.file_type || 'document'
              );
            }
          });
        });

        /*
        |--------------------------------------------------------------------------
        | UPDATE REQUIREMENTS AND UPLOAD FILES
        |--------------------------------------------------------------------------
        */

        console.log(
          '2. Updating mandatory requirements...'
        );

        await axios.post(
          `${API_BASE_URL}/api/mandatory_requirements/update/${detailId}`,
          requirementsForm,
          {
            onUploadProgress: progressEvent => {
              if (
                !progressEvent.total ||
                progressEvent.total <= 0
              ) {
                return;
              }

              this.uploadProgress = Math.min(
                100,
                Math.round(
                  (
                    progressEvent.loaded *
                    100
                  ) / progressEvent.total
                )
              );
            }
          }
        );

        /*
        |--------------------------------------------------------------------------
        | PREPARE CHRONOLOGY
        |--------------------------------------------------------------------------
        */

        const validChronology =
          this.chronology
            .filter(item => {
              return (
                item.id ||
                (
                  item.date &&
                  String(item.date).trim() !== ''
                ) ||
                (
                  item.remarks &&
                  String(item.remarks).trim() !== ''
                )
              );
            })
            .map((item, index) => ({
              id:
                item.id || null,

              chronology_date:
                item.date || '',

              chronology_remarks:
                item.remarks || '',

              sort_order:
                index + 1
            }));

        /*
        |--------------------------------------------------------------------------
        | PREPARE SIGNATURES
        |--------------------------------------------------------------------------
        */

        const signatures = [
          ...this.preparedBy
            .filter(person => {
              return (
                person.name ||
                person.designation
              );
            })
            .map(person => ({
              id:
                person.id || null,

              signature_type:
                'prepared',

              name:
                person.name || '',

              designation:
                person.designation || ''
            })),

          ...this.receivedBy
            .filter(person => {
              return (
                person.name ||
                person.designation
              );
            })
            .map(person => ({
              id:
                person.id || null,

              signature_type:
                'received',

              name:
                person.name || '',

              designation:
                person.designation || ''
            })),

          ...this.receivedNotedBy
            .filter(person => {
              return (
                person.name ||
                person.designation
              );
            })
            .map(person => ({
              id:
                person.id || null,

              signature_type:
                'received_noted',

              name:
                person.name || '',

              designation:
                person.designation || ''
            }))
        ];

        /*
        |--------------------------------------------------------------------------
        | UPDATE OTHER APPLICATION SECTIONS
        |--------------------------------------------------------------------------
        | These requests are independent, so they can run together.
        */

        console.log(
          '3. Updating related application data...'
        );

        const updateRequests = [];

        if (
          this.overallStatus &&
          String(this.overallStatus).trim() !== ''
        ) {
          updateRequests.push(
            axios.post(
              `${API_BASE_URL}/api/update_mtsrstatus/${detailId}`,
              {
                id_reference:
                  detailId,

                overallstatus:
                  this.overallStatus,

                updated_by:
                  updatedBy
              }
            )
          );
        }

        if (validChronology.length > 0) {
          updateRequests.push(
            axios.post(
              `${API_BASE_URL}/api/chronology/update/${detailId}`,
              {
                id_reference:
                  detailId,

                updated_by:
                  updatedBy,

                chronology:
                  validChronology
              }
            )
          );
        }

        updateRequests.push(
          axios.post(
            `${API_BASE_URL}/api/signatures/update/${detailId}`,
            {
              id_reference:
                detailId,

              updated_by:
                updatedBy,

              signatures:
                signatures
            }
          )
        );

        const detailsForm =
          new FormData();

        detailsForm.append(
          'updated_by',
          updatedBy
        );

        updateRequests.push(
          axios.post(
            `${API_BASE_URL}/api/update_details/${detailId}`,
            detailsForm
          )
        );

        /*
        |--------------------------------------------------------------------------
        | UPDATE REUSABLE TEMPLATE
        |--------------------------------------------------------------------------
        | This preserves your current behavior of updating the shared template
        | every time UPDATE is clicked.
        */

        updateRequests.push(
          this.saveRequirementsAsTemplate({
            confirmSave: false,
            showSuccess: false
          })
        );

        await Promise.all(updateRequests);

        /*
        |--------------------------------------------------------------------------
        | REFRESH PAGE DATA
        |--------------------------------------------------------------------------
        */

        console.log(
          '4. Refreshing application data...'
        );

      await this.getDetails();

      this.factsheetRefreshKey++;

      alert(
        'Update successful. The requirements, uploads, and factsheet were refreshed.'
      );
      } catch (error) {
        console.error(
          'Update failed:',
          error
        );

        console.error(
          'Failed URL:',
          error.config?.url
        );

        console.error(
          'Response data:',
          error.response?.data
        );

        /*
        |--------------------------------------------------------------------------
        | REQUEST TOO LARGE
        |--------------------------------------------------------------------------
        */

        if (error.response?.status === 413) {
          alert(
            'The selected files exceed the server request-size limit. ' +
            'Check PHP post_max_size and upload fewer files at one time.'
          );

          return;
        }

        /*
        |--------------------------------------------------------------------------
        | VALIDATION ERROR
        |--------------------------------------------------------------------------
        */

        if (error.response?.status === 422) {
          const validationMessage =
            error.response?.data?.message ||
            'The submitted data or files are invalid.';

          alert(
            `Validation failed: ${validationMessage}`
          );

          return;
        }

        /*
        |--------------------------------------------------------------------------
        | GENERAL ERROR
        |--------------------------------------------------------------------------
        */

        const errorMessage =
          error.response?.data?.error ||
          error.response?.data?.message ||
          error.message ||
          'An unknown update error occurred.';

        alert(
          `Update failed: ${errorMessage}`
        );
      } finally {
        this.isUpdating = false;
        this.uploadProgress = 0;
      }
    },









  },
  mounted() {
      this.getDetails();
    },
}
</script>

<style scoped>
.scroll-btn {
  @apply fixed right-5 bg-amber-400 hover:bg-amber-200 text-black border-none px-4 py-2 rounded-md cursor-pointer text-lg shadow-md transition-colors;
}

.top {
  @apply bottom-20;
}

.bottom {
  @apply bottom-5;
}

.input {
  width: 100%;
  border: 1px solid #d1d5db;
  padding: 8px;
  border-radius: 8px;
}

.drag-handle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  padding: 3px 7px;
  color: #374151;
  background-color: #d1d5db;
  border: 1px solid #9ca3af;
  border-radius: 4px;
  cursor: grab;
  user-select: none;
  font-size: 16px;
  line-height: 1;
}

.drag-handle:hover {
  background-color: #e5e7eb;
}

.drag-handle:active {
  cursor: grabbing;
  background-color: #9ca3af;
}
</style>

