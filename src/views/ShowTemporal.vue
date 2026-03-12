<script setup>
import { inject, watch, onMounted, ref, computed } from "vue";
import { useListingsMetrics } from "../models/listings.js";
import "@/plugins/charts.js";
import { Line, Pie } from "vue-chartjs";
import { useRoute } from "vue-router";
import { cities } from "../stores/cities.js";

const route = useRoute();
const cityName = route.params.city;
const openFilter = inject("openFilter");
const activeFilters = inject("activeFilters");
const showExportDropdown = ref(false);
const exportMessage = ref("");
const yellowAlertMessage = ref(false);
const redAlertMessage = ref(false);
const fstAlert = computed(() => (totalRegularizacoes.value ? 1 : 0));
const sndAlert = computed(() =>
  acumulaDisponibilidade.value[0] !== 0 ? 1 : 0
);
const nrAlerts = computed(() => fstAlert.value + sndAlert.value);

const {
  totalListagens,
  totalRegularizacoes,
  acumulaDisponibilidade,
  acumulaLastReview,
  acumulaReviews6M,
  exportarCSV,
  exportarJSON,
  carregarListagens,
  aplicarFiltros,
} = useListingsMetrics();

const toggleExportDropdown = () => {
  showExportDropdown.value = !showExportDropdown.value;
};

const exportar = (format) => {
  if (format === "csv") exportarCSV();
  else exportarJSON();
  toggleExportDropdown();
  exportMessage.value = `Ficheiro ${format} exportado com sucesso!`;
  setTimeout(() => (exportMessage.value = ""), 5000);
  return;
};

const alertsMessage = () => {
  if (fstAlert.value) yellowAlertMessage.value = true;
  if (sndAlert.value) redAlertMessage.value = true;
  return;
};

const closeYellowAlert = () => {
  yellowAlertMessage.value = false;
};

const closeRedAlert = () => {
  redAlertMessage.value = false;
};

const lastReviewData = computed(() => ({
  labels: acumulaLastReview.value.labels,
  datasets: [
    {
      label: "Últimas avaliações por trimestre",
      data: acumulaLastReview.value.values,
      borderColor: "#231cb0",
      backgroundColor: "#2e3d69",
      tension: 0.3,
      fill: true,
    },
  ],
}));

const lastReviewOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      labels: { color: "white" },
    },
  },
  scales: {
    y: {
      suggestedMax: Math.max(...acumulaLastReview.value.values) * 1.2,
      ticks: { color: "white" },
      grid: { color: "rgba(255,255,255,0.1)" },
    },
    x: {
      ticks: {
        color: "white",
        maxRotation: 45,
        minRotation: 45,
      },
      grid: { color: "rgba(255,255,255,0.1)" },
    },
  },
};

const reviews6MData = computed(() => ({
  labels: ["Com review últimos 6 meses", "Sem review últimos 6 meses"],
  datasets: [
    {
      data: acumulaReviews6M.value,
      backgroundColor: ["#78d875", "#d87575"],
      borderColor: ["#ffffff", "#ffffff"],
      borderWidth: 1,
    },
  ],
}));

const reviews6MOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "right",
      display: true,
      labels: { color: "white", font: { size: 18 } },
    },
    tooltip: { enabled: true },
  },
};

onMounted(() => {
  carregarListagens(cityName);
});

watch(
  activeFilters,
  (newFilters) => {
    aplicarFiltros(newFilters.filters, newFilters.isCompare);
  },
  { deep: true }
);

watch(
  () => route.params.city,
  (novaCidade) => {
    carregarListagens(novaCidade);
  }
);
</script>

<template>
  <main class="temporal-page">
    <div
      class="temporal-banner"
      :style="{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6)),
        url(${cities[cityName].image})`,
      }"
    >
      <h1>{{ cities[cityName].name }}</h1>
    </div>
    <div class="temporal-content">
      <div class="temporal-tools">
        <div class="temporal-title">
          <h1>ANÁLISE TEMPORAL<span class="home">/HOME</span></h1>
        </div>
        <div class="temporal-buttons">
          <button class="export button" @click="toggleExportDropdown">
            <img src="/shared/export-icon.svg" class="export-icon" />
            <p>Exportar</p>
          </button>
          <button class="alerts button" @click="alertsMessage">
            <img src="/shared/alert-icon.svg" class="alert-icon" />
            <p>Alertas: {{ nrAlerts }}</p>
          </button>
          <button class="filter button" @click="openFilter">
            <img src="/shared/apply-filter-icon.svg" class="filter-icon" />
            <p>Aplicar Filtros</p>
          </button>
        </div>
      </div>
      <div class="temporal-cards">
        <div class="temporal-card">
          <h3>Últimas Avaliações por Acomodação</h3>
          <Line :data="lastReviewData" :options="lastReviewOptions" />
        </div>
        <div class="temporal-card">
          <h3>Acomodação com Review nos Últimos 6 Meses</h3>
          <div class="chart-wrapper">
            <Pie :data="reviews6MData" :options="reviews6MOptions" />
          </div>
        </div>
      </div>
    </div>
    <div class="export-dropdown" v-if="showExportDropdown">
      <div class="dropdown-arrow"></div>
      <div class="dropdown-content">
        <button class="format-button csv" @click="exportar('csv')">CSV</button>
        <button class="format-button json" @click="exportar('json')">
          JSON
        </button>
      </div>
    </div>
    <p class="export-message" v-if="exportMessage">
      {{ exportMessage }}
    </p>
    <div class="alerts-message">
      <div class="yellow-alert" v-show="yellowAlertMessage">
        <img src="/shared/yellow-alert-icon.svg" />
        <h2>Acomodações não Regularizadas</h2>
        <p>
          {{ cities[cityName].name }} :
          <span style="color: rgb(255, 204, 0)">{{ totalListagens }}</span>
          propriedades com
          <span style="color: rgb(255, 204, 0)">{{
            totalListagens - totalRegularizacoes
          }}</span>
          não regularizadas
        </p>
        <button class="yellow-button" @click="closeYellowAlert">Fechar</button>
      </div>
      <div class="red-alert" v-show="redAlertMessage">
        <img src="/shared/red-alert-icon.svg" />
        <h2>Baixa Disponibilidade</h2>
        <p>
          {{ cities[cityName].name }} :
          <span style="color: red">{{ acumulaDisponibilidade[0] }}</span>
          propriedades com <span style="color: red">+300</span> dias no ano
          ocupado
        </p>
        <button class="red-button" @click="closeRedAlert">Fechar</button>
      </div>
    </div>
  </main>
</template>

<style scoped>
.temporal-page {
  padding: 70px 0px 50px 0px;
  display: flex;
  flex-direction: column;
  background-color: var(--primary-color-background);
  color: var(--primary-color-text);
}

.temporal-banner {
  height: 300px;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  margin-bottom: 40px;
  background-size: cover;
  background-position: center;
  font-size: 22px;
}

.temporal-content {
  padding: 20px 300px 50px 300px;
}

.temporal-tools {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}

.temporal-title {
  font-size: 12px;
}

.home {
  opacity: 0.5;
}

.temporal-buttons {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 24px;
}

.button {
  opacity: 0.75;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  color: var(--primary-color-text);
  border-radius: 8px;
  width: 172px;
  height: 42px;
}

.button:hover {
  cursor: pointer;
  opacity: 1;
}

.button p {
  padding-left: 6px;
  font-weight: 700;
  font-size: 18px;
}

.export {
  background-color: #1e1e1e;
}

.alerts {
  background-color: #b17300;
}

.filter {
  background-color: #004054;
  border: none;
}

.export,
.alerts {
  border: 2px solid rgb(192, 192, 192);
}

.export-icon,
.alert-icon,
.filter-icon {
  height: 20px;
}

.temporal-cards {
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: 64px;
  margin-top: 60px;
  flex-wrap: wrap;
}

.temporal-card {
  height: 450px;
  width: 1200px;
  background-color: #004054;
  border: 2px solid rgb(167, 167, 167);
  border-radius: 12px;
  padding: 35px 20px 35px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: white;
}

.temporal-card h3 {
  margin: 0;
  font-size: 22px;
  margin-bottom: 15px;
}

.chart-wrapper {
  flex: 1;
  width: 100%;
  margin-top: 20px;
  margin-right: 60px;
}

.export-dropdown {
  position: absolute;
  top: 492.5px;
  right: 670px;
  z-index: 10;
}

.dropdown-arrow {
  position: absolute;
  top: -10px;
  left: 42%;
  border-left: 16px solid transparent;
  border-right: 16px solid transparent;
  border-bottom: 12px solid rgba(255, 255, 255, 0.1);
}

.dropdown-content {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgb(150, 150, 150);
  border-radius: 16px;
  padding: 12px 20px;
  display: flex;
  gap: 16px;
  margin-top: 1px;
}

.format-button {
  background-color: #b17300;
  color: white;
  border: none;
  border-radius: 30px;
  padding: 6px 0px;
  font-size: 12px;
  font-weight: bold;
  cursor: pointer;
  min-width: 80px;
}

.format-button:hover {
  background-color: #d48a00;
}

.export-message {
  position: fixed;
  top: 300px;
  left: 50%;
  transform: translateX(-50%);
  color: var(--primary-color-text);
  background-color: rgb(65, 156, 65);
  text-align: center;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 20px;
  font-weight: 600;
  z-index: 1000;
}

.alerts-message {
  position: relative;
  width: 620px;
  height: 260px;
  margin: 0 auto;
  top: -1150px;
}

.yellow-alert,
.red-alert {
  display: flex;
  flex-direction: column;
  width: 250px;
  height: 100%;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background-color: white;
  border-radius: 12px;
  color: black;
  font-size: 16px;
  text-align: center;
}

.yellow-alert {
  position: absolute;
  left: 0;
  top: 0;
  background: linear-gradient(
        to bottom,
        rgba(255, 204, 0, 1),
        rgba(255, 204, 0, 0)
      )
      top / 100% 8px no-repeat,
    #fff;
}

.red-alert {
  position: absolute;
  right: 0;
  top: 0;
  background: linear-gradient(to bottom, rgba(255, 0, 0, 1), rgba(255, 0, 0, 0))
      top / 100% 8px no-repeat,
    #fff;
}

.yellow-alert p,
.red-alert p {
  color: gray;
}

.yellow-button,
.red-button {
  color: white;
  border: none;
  border-radius: 30px;
  padding: 8px 10px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  min-width: 120px;
  margin-top: 15px;
}

.yellow-button:hover,
.red-button:hover {
  opacity: 0.8;
}

.yellow-button {
  background-color: rgb(255, 204, 0);
}

.red-button {
  background-color: red;
}
</style>
