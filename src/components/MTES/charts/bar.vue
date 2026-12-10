<template>
  <div class="container1">
    <div class="bartable">
      <div class="box">
        <h1>Bukidnon</h1>

        <Bar
          v-if="chartDataReady"
          id="bukidnon-chart"
          :options="chartOptions"
          :data="chartData1"
        />
      </div>

      <div class="box">
        <h1>Misamis Oriental</h1>

        <Bar
          v-if="chartDataReady"
          id="misamis-oriental-chart"
          :options="chartOptions"
          :data="chartData2"
        />
      </div>

      <div class="box">
        <h1>Misamis Occidental</h1>

        <Bar
          v-if="chartDataReady"
          id="misamis-occidental-chart"
          :options="chartOptions"
          :data="chartData3"
        />
      </div>

      <div class="box">
        <h1>Lanao del Norte</h1>

        <Bar
          v-if="chartDataReady"
          id="lanao-del-norte-chart"
          :options="chartOptions"
          :data="chartData4"
        />
      </div>
    </div>

    <div class="bartable1">
      <div class="box">
        <h1>Camiguin</h1>

        <Bar
          v-if="chartDataReady"
          id="camiguin-chart"
          :options="chartOptions"
          :data="chartData5"
        />
      </div>

      <div class="box">
        <h1>Cagayan de Oro City</h1>

        <Bar
          v-if="chartDataReady"
          id="cagayan-de-oro-chart"
          :options="chartOptions"
          :data="chartData6"
        />
      </div>

      <div class="box">
        <h1>Iligan City</h1>

        <Bar
          v-if="chartDataReady"
          id="iligan-chart"
          :options="chartOptions"
          :data="chartData7"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { Bar } from "vue-chartjs";

import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
} from "chart.js";

import axios from "axios";
import { API_BASE_URL } from "../../../config";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
);

/*
|--------------------------------------------------------------------------
| Location helpers
|--------------------------------------------------------------------------
*/

function normalizePlace(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s*\([^)]*\)/g, " ")
    .replace(/^city of\s+/, "")
    .replace(/\s+city$/, "")
    .replace(/[.'’]/g, "")
    .replace(/[-–—]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function createCounter(names) {
  return Object.fromEntries(
    names.map(name => [
      normalizePlace(name),
      0
    ])
  );
}

function incrementCounter(counter, place) {
  if (place in counter) {
    counter[place]++;
  }
}

function getCounterTotal(counter) {
  return Object.values(counter).reduce(
    (total, count) => total + count,
    0
  );
}

export default {
  name: "DistrictBarChart",

  components: {
    Bar
  },

  props: {
    application: {
      type: String,
      default: ""
    },

    mode: {
      type: String,
      default: "new"
    }
  },

  data() {
    return {
      /*
       * Bukidnon: four districts
       */
      chartData1: {
        labels: [
          "District 1",
          "District 2",
          "District 3",
          "District 4"
        ],

        datasets: [
          {
            label: "Districts",
            backgroundColor: [
              "#9FE2BF",
              "#32CD32",
              "#008000",
              "#355E3B"
            ],
            data: [0, 0, 0, 0]
          }
        ]
      },

      /*
       * Misamis Oriental: two districts
       */
      chartData2: {
        labels: [
          "District 1",
          "District 2"
        ],

        datasets: [
          {
            label: "Districts",
            backgroundColor: [
              "#9FE2BF",
              "#008000"
            ],
            data: [0, 0]
          }
        ]
      },

      /*
       * Misamis Occidental: two districts
       */
      chartData3: {
        labels: [
          "District 1",
          "District 2"
        ],

        datasets: [
          {
            label: "Districts",
            backgroundColor: [
              "#9FE2BF",
              "#008000"
            ],
            data: [0, 0]
          }
        ]
      },

      /*
       * Lanao del Norte: two districts
       */
      chartData4: {
        labels: [
          "District 1",
          "District 2"
        ],

        datasets: [
          {
            label: "Districts",
            backgroundColor: [
              "#9FE2BF",
              "#008000"
            ],
            data: [0, 0]
          }
        ]
      },

      /*
       * Camiguin: one district
       */
      chartData5: {
        labels: [
          "District 1"
        ],

        datasets: [
          {
            label: "Districts",
            backgroundColor: [
              "#008000"
            ],
            data: [0]
          }
        ]
      },

      /*
       * Cagayan de Oro: two districts
       */
      chartData6: {
        labels: [
          "District 1",
          "District 2"
        ],

        datasets: [
          {
            label: "Districts",
            backgroundColor: [
              "#9FE2BF",
              "#008000"
            ],
            data: [0, 0]
          }
        ]
      },

      /*
       * Iligan: one district
       */
      chartData7: {
        labels: [
          "District 1"
        ],

        datasets: [
          {
            label: "Districts",
            backgroundColor: [
              "#008000"
            ],
            data: [0]
          }
        ]
      },

      chartOptions: {
        responsive: true,
        maintainAspectRatio: true,

        scales: {
          y: {
            beginAtZero: true,

            ticks: {
              stepSize: 1,
              precision: 0
            }
          }
        }
      },

      chartDataReady: false
    };
  },

  created() {
    this.fetchProvinceData();
  },

  watch: {
    application() {
      this.fetchProvinceData();
    },

    mode() {
      this.fetchProvinceData();
    }
  },

  methods: {
    async fetchProvinceData() {
      this.chartDataReady = false;
      this.resetChartData();

      /*
      |--------------------------------------------------------------------------
      | Bukidnon
      |--------------------------------------------------------------------------
      */

      const bukidnonDistrict1 = createCounter([
        "Baungon",
        "Libona",
        "Malitbog",
        "Manolo Fortich",
        "Sumilao",
        "Talakag"
      ]);

      const bukidnonDistrict2 = createCounter([
        "Cabanglasan",
        "Impasugong",
        "Impasug-ong",
        "Lantapan",
        "Malaybalay",
        "San Fernando"
      ]);

      const bukidnonDistrict3 = createCounter([
        "Damulog",
        "Dangcagan",
        "Don Carlos",
        "Kadingilan",
        "Kibawe",
        "Kitaotao",
        "Maramag",
        "Quezon"
      ]);

      const bukidnonDistrict4 = createCounter([
        "Kalilangan",
        "Pangantucan",
        "Valencia"
      ]);

      /*
      |--------------------------------------------------------------------------
      | Misamis Oriental
      |--------------------------------------------------------------------------
      */

      const misorDistrict1 = createCounter([
        "Gingoog",
        "Balingasag",
        "Balingoan",
        "Binuangan",
        "Kinoguitan",
        "Lagonglong",
        "Magsaysay",
        "Magsaysay (Linugos)",
        "Medina",
        "Salay",
        "Sugbongcogon",
        "Talisayan"
      ]);

      const misorDistrict2 = createCounter([
        "El Salvador",
        "Alubijid",
        "Claveria",
        "Gitagum",
        "Initao",
        "Jasaan",
        "Laguindingan",
        "Libertad",
        "Lugait",
        "Manticao",
        "Naawan",
        "Opol",
        "Tagoloan",
        "Villanueva",
        "Billanueva"
      ]);

      /*
      |--------------------------------------------------------------------------
      | Misamis Occidental
      |--------------------------------------------------------------------------
      */

      const misoccDistrict1 = createCounter([
        "Aloran",
        "Baliangao",
        "Calamba",
        "Concepcion",
        "Jimenez",
        "Lopez Jaena",
        "Oroquieta",
        "Panaon",
        "Plaridel",
        "Sapang Dalaga"
      ]);

      const misoccDistrict2 = createCounter([
        "Bonifacio",
        "Clarin",
        "Don Victoriano Chiongbian",
        "Don Mariano Marcos",
        "Ozamiz",
        "Sinacaban",
        "Tangub",
        "Tudela"
      ]);

      /*
      |--------------------------------------------------------------------------
      | Lanao del Norte
      |--------------------------------------------------------------------------
      */

      const lanaoDistrict1 = createCounter([
        "Baroy",
        "Tubod",
        "Kolambugan",
        "Maigo",
        "Bacolod",
        "Kauswagan",
        "Linamon",
        "Tagoloan",
        "Baloi",
        "Balo-i",
        "Matungao",
        "Pantar"
      ]);

      const lanaoDistrict2 = createCounter([
        "Pantao Ragat",
        "Poona Piagapo",
        "Munai",
        "Tangcal",
        "Tangkal",
        "Magsaysay",
        "Salvador",
        "Lala",
        "Sultan Naga Dimaporo",
        "SND",
        "Kapatagan",
        "Sapad",
        "Nunungan"
      ]);

      /*
      |--------------------------------------------------------------------------
      | Cagayan de Oro
      |--------------------------------------------------------------------------
      */

      const cdoDistrict1 = createCounter([
        "Bonbon",
        "Bayabas",
        "Bayabay",
        "Kauswagan",
        "Carmen",
        "Patag",
        "Bulua",
        "Iponan",
        "Baikingon",
        "San Simon",
        "Pagatpat",
        "Canitoan",
        "Balulang",
        "Lumbia",
        "Pagalungan",
        "Tagpangi",
        "Taglimao",
        "Tuburan",
        "Pigsag-an",
        "Tumpagon",
        "Bayanga",
        "Mambuaya",
        "Dansolihon",
        "Dansulihon",
        "Tignapoloan",
        "Besigan",
        "Bisigan"
      ]);

      const cdoDistrict2 = createCounter([
        "Macabalan",
        "Puntod",
        "Consolacion",
        "Camaman-an",
        "Nazareth",
        "Macasandig",
        "Indahag",
        "Lapasan",
        "Gusa",
        "Cugman",
        "FS Catanico",
        "F.S. Catanico",
        "Tablon",
        "Agusan",
        "Puerto",
        "Bugo",
        "Balubal"
      ]);

      /*
      |--------------------------------------------------------------------------
      | Iligan
      |--------------------------------------------------------------------------
      */

      const iliganDistrict1 = createCounter([
        "Iligan"
      ]);

      let response;

      try {
        response = await axios.get(
          `${API_BASE_URL}/get_details/`
        );
      } catch (error) {
        console.error(
          "Error fetching province data:",
          error
        );

        this.chartDataReady = true;
        return;
      }

      let filteredData = Array.isArray(response.data)
        ? response.data
        : [];

      const selectedApplication = String(
        this.application || ""
      )
        .trim()
        .toLowerCase();

      filteredData = filteredData.filter(item => {
        const itemApplication = String(
          item.application || ""
        )
          .trim()
          .toLowerCase();

        const itemStatus = String(
          item.status || ""
        )
          .trim()
          .toLowerCase();

        if (itemApplication !== selectedApplication) {
          return false;
        }

        if (this.mode === "permit") {
          return itemStatus === "issued";
        }

        return itemStatus !== "issued";
      });

      filteredData.forEach(item => {
        const locationSuffixes = [
          "",
          "1",
          "2",
          "3"
        ];

        locationSuffixes.forEach(suffix => {
          const city = normalizePlace(
            item[`city${suffix}`]
          );

          const province = normalizePlace(
            item[`province${suffix}`]
          );

          const barangay = normalizePlace(
            item[`barangay${suffix}`]
          );

          /*
           * Skip completely empty locations.
           */
          if (!city && !province && !barangay) {
            return;
          }

          /*
          |--------------------------------------------------------------------------
          | Bukidnon
          |--------------------------------------------------------------------------
          */

          if (province === "bukidnon") {
            incrementCounter(
              bukidnonDistrict1,
              city
            );

            incrementCounter(
              bukidnonDistrict2,
              city
            );

            incrementCounter(
              bukidnonDistrict3,
              city
            );

            incrementCounter(
              bukidnonDistrict4,
              city
            );
          }

          /*
          |--------------------------------------------------------------------------
          | Misamis Oriental
          |--------------------------------------------------------------------------
          */

          if (province === "misamis oriental") {
            incrementCounter(
              misorDistrict1,
              city
            );

            incrementCounter(
              misorDistrict2,
              city
            );
          }

          /*
          |--------------------------------------------------------------------------
          | Misamis Occidental
          |--------------------------------------------------------------------------
          */

          if (province === "misamis occidental") {
            incrementCounter(
              misoccDistrict1,
              city
            );

            incrementCounter(
              misoccDistrict2,
              city
            );
          }

          /*
          |--------------------------------------------------------------------------
          | Lanao del Norte
          |--------------------------------------------------------------------------
          */

          if (province === "lanao del norte") {
            incrementCounter(
              lanaoDistrict1,
              city
            );

            incrementCounter(
              lanaoDistrict2,
              city
            );
          }

          /*
          |--------------------------------------------------------------------------
          | Camiguin
          |--------------------------------------------------------------------------
          */

          if (province === "camiguin") {
            /*
             * Camiguin has only one district.
             * Every valid location is counted here.
             */
            if (!("camiguin" in iliganDistrict1)) {
              // No operation; keeps district logic separate.
            }

            this.incrementTemporaryCounter(
              item,
              suffix
            );
          }

          /*
          |--------------------------------------------------------------------------
          | Cagayan de Oro
          |--------------------------------------------------------------------------
          */

          if (city === "cagayan de oro" && barangay) {
            incrementCounter(
              cdoDistrict1,
              barangay
            );

            const isNumberedBarangay =
              /^(?:barangay\s*)?(?:[1-9]|[1-3][0-9]|40)\b/
                .test(barangay);

            if (
              barangay in cdoDistrict2 ||
              isNumberedBarangay
            ) {
              cdoDistrict2[barangay] =
                (cdoDistrict2[barangay] || 0) + 1;
            }
          }

          /*
          |--------------------------------------------------------------------------
          | Iligan City
          |--------------------------------------------------------------------------
          */

          if (city === "iligan") {
            incrementCounter(
              iliganDistrict1,
              city
            );
          }
        });
      });

      /*
       * Camiguin is counted separately because every city or
       * municipality in the province belongs to District 1.
       */
      const camiguinDistrict1 = {
        camiguin: 0
      };

      filteredData.forEach(item => {
        ["", "1", "2", "3"].forEach(suffix => {
          const province = normalizePlace(
            item[`province${suffix}`]
          );

          if (province === "camiguin") {
            camiguinDistrict1.camiguin++;
          }
        });
      });

      /*
      |--------------------------------------------------------------------------
      | Update chart values
      |--------------------------------------------------------------------------
      */

      this.setChartValue(
        "chartData1",
        0,
        bukidnonDistrict1
      );

      this.setChartValue(
        "chartData1",
        1,
        bukidnonDistrict2
      );

      this.setChartValue(
        "chartData1",
        2,
        bukidnonDistrict3
      );

      this.setChartValue(
        "chartData1",
        3,
        bukidnonDistrict4
      );

      this.setChartValue(
        "chartData2",
        0,
        misorDistrict1
      );

      this.setChartValue(
        "chartData2",
        1,
        misorDistrict2
      );

      this.setChartValue(
        "chartData3",
        0,
        misoccDistrict1
      );

      this.setChartValue(
        "chartData3",
        1,
        misoccDistrict2
      );

      this.setChartValue(
        "chartData4",
        0,
        lanaoDistrict1
      );

      this.setChartValue(
        "chartData4",
        1,
        lanaoDistrict2
      );

      this.setChartValue(
        "chartData5",
        0,
        camiguinDistrict1
      );

      this.setChartValue(
        "chartData6",
        0,
        cdoDistrict1
      );

      this.setChartValue(
        "chartData6",
        1,
        cdoDistrict2
      );

      this.setChartValue(
        "chartData7",
        0,
        iliganDistrict1
      );

      this.chartDataReady = true;
    },

    setChartValue(chartName, index, counter) {
      const chart = this[chartName];

      const values = [
        ...chart.datasets[0].data
      ];

      values[index] = getCounterTotal(counter);

      this[chartName] = {
        ...chart,

        datasets: [
          {
            ...chart.datasets[0],
            data: values
          }
        ]
      };
    },

    /*
     * Placeholder used during the location pass.
     * Camiguin is counted separately afterward.
     */
    incrementTemporaryCounter() {
      // Intentionally empty.
    },

    resetChartData() {
      this.chartData1 = {
        ...this.chartData1,
        datasets: [
          {
            ...this.chartData1.datasets[0],
            data: [0, 0, 0, 0]
          }
        ]
      };

      this.chartData2 = {
        ...this.chartData2,
        datasets: [
          {
            ...this.chartData2.datasets[0],
            data: [0, 0]
          }
        ]
      };

      this.chartData3 = {
        ...this.chartData3,
        datasets: [
          {
            ...this.chartData3.datasets[0],
            data: [0, 0]
          }
        ]
      };

      this.chartData4 = {
        ...this.chartData4,
        datasets: [
          {
            ...this.chartData4.datasets[0],
            data: [0, 0]
          }
        ]
      };

      this.chartData5 = {
        ...this.chartData5,
        datasets: [
          {
            ...this.chartData5.datasets[0],
            data: [0]
          }
        ]
      };

      this.chartData6 = {
        ...this.chartData6,
        datasets: [
          {
            ...this.chartData6.datasets[0],
            data: [0, 0]
          }
        ]
      };

      this.chartData7 = {
        ...this.chartData7,
        datasets: [
          {
            ...this.chartData7.datasets[0],
            data: [0]
          }
        ]
      };
    }
  }
};
</script>

<style scoped>
.container1 {
  display: flex;
  flex-direction: column;
}

.bartable {
  display: flex;
  flex-direction: row;
}

.bartable1 {
  display: flex;
  flex-direction: row;
}

.box {
  height: 200px;
  margin-right: 50px;
}

.box h1 {
  margin: 0;
  font-weight: normal;
}
</style>