<script setup>
import { inject, ref, computed, onMounted, watch } from "vue";
import { useListingsMetrics } from "../models/listings.js";
import "@/plugins/charts.js";
import { Line, Bar, Pie } from "vue-chartjs";
import { propertyOptions } from "../stores/propertyOptions.js";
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
const fstAlert = computed(() => totalRegularizacoes.value ? 1 : 0);
const sndAlert = computed(() => acumulaDisponibilidade.value[0] !== 0 ? 1 : 0);
const nrAlerts = computed(() => fstAlert.value + sndAlert.value);


const {
  totalListagens,
  totalRegularizacoes,
  acumulaIntervaloPreco,
  acumulaDisponibilidade,
  acumulaReviews,
  acumulaNrPropriedades,
  acumulaConcelhos,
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

const pricePerNightData = computed(() => ({
  labels: [
    "€0-30",
    "€30-60",
    "€60-90",
    "€90-120",
    "€120-150",
    "€150-180",
    "€180-210",
    "€210-240",
    "€240-270",
    "€270-300",
    "€300+",
  ],
  datasets: [
    {
      label: "Listagens por Preço (em €)",
      data: acumulaIntervaloPreco.value,
      borderColor: "#78d875",
      backgroundColor: "#016f04",
      tension: 0.3,
      fill: true,
    },
  ],
}));

const pricePerNightOptions = {
  responsive: true,
  plugins: {
    legend: { display: true, labels: { color: "white" } },
    tooltip: { enabled: true },
  },
  scales: {
    x: { ticks: { color: "white" }, grid: { color: "rgba(255,255,255,0.1)" } },
    y: { ticks: { color: "white" }, grid: { color: "rgba(255,255,255,0.1)" } },
  },
};

const availabilityData = computed(() => ({
  labels: ["0-65 dias", "65-100 dias", "100-180 dias", "180-365 dias"],
  datasets: [
    {
      label: "Número de Imóveis Disponíveis",
      data: acumulaDisponibilidade.value,
      backgroundColor: "#e0c362",
      borderColor: "#d8cd6b",
      borderWidth: 1,
    },
  ],
}));

const availabilityOptions = {
  indexAxis: "x",
  responsive: true,
  plugins: {
    legend: { display: false },
    tooltip: { enabled: true },
  },
  scales: {
    x: {
      ticks: { color: "white" },
      grid: { color: "rgba(255,255,255,0.1)" },
    },
    y: {
      beginAtZero: true,
      ticks: { color: "white" },
      grid: { color: "rgba(255,255,255,0.1)" },
    },
  },
};

const nrReviewsData = computed(() => ({
  labels: ["0-100", "100-200", "200-300", "300-400", "400+"],
  datasets: [
    {
      label: "Número de Imóveis",
      data: acumulaReviews.value,
      backgroundColor: "#f09fde",
      borderColor: "#f028de",
      borderWidth: 1,
    },
  ],
}));

const nrReviewsOptions = {
  responsive: true,
  plugins: {
    legend: { display: true, labels: { color: "white" } },
    tooltip: { enabled: true },
  },
  scales: {
    x: { ticks: { color: "white" }, grid: { color: "rgba(255,255,255,0.1)" } },
    y: { ticks: { color: "white" }, grid: { color: "rgba(255,255,255,0.1)" } },
  },
};

const accomodationTypeData = computed(() => {
  const contagem = acumulaNrPropriedades.value;

  const keysExistentes = Object.keys(contagem);

  const labels = keysExistentes.map((key) => {
    const option = propertyOptions.value.find((opt) => opt.key === key);
    return option ? option.label : key;
  });

  const data = keysExistentes.map((key) => contagem[key]);

  return {
    labels,
    datasets: [
      {
        label: "Tipos de Acomodação",
        data,
        backgroundColor: ["#8150cc", "#fe745f", "#003459", "#fed05f"],
        borderColor: "#ffffff",
        borderWidth: 1,
      },
    ],
  };
});

const accomodationTypeOptions = ref({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "right",
      align: "center",
      labels: { color: "white" },
    },
    tooltip: { enabled: true },
  },
});

const ConcelhosData = computed(() => {
  const dados = acumulaConcelhos.value;

  return {
    labels: Object.keys(dados),
    datasets: [
      {
        label: "Listagens por Concelho",
        data: Object.values(dados),
        backgroundColor: [
          "#fc0546",
          "#a5e7b7",
          "#b6976a",
          "#7bae93",
          "#d4ce58",
          "#aaa2c0",
          "#2e3d69",
          "#d9874b",
          "#25202c",
          "#d9e8c5",
          "#1c7813",
          "#f96a11",
          "#684c6b",
          "#e8c6d2",
          "#f7f7f7",
          "#4ea102",
        ],
        borderColor: "#ffffff",
        borderWidth: 1,
      },
    ],
  };
});

const ConcelhosOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "right",
      labels: {
        color: "white",
        font: {
          size: 10,
        },
        boxWidth: 4,
        padding: 8,
      },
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
  <main class="charts-page">
    <div
      class="charts-banner"
      :style="{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6)),
        url(${cities[cityName].image})`,
      }"
    >
      <h1>{{ cities[cityName].name }}</h1>
    </div>
    <div class="charts-content">
      <div class="charts-tools">
        <div class="charts-title">
          <h1>GRÁFICOS<span class="home">/HOME</span></h1>
        </div>
        <div class="charts-buttons">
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
      <div class="charts-cards">
        <div class="charts-card big">
          <h3>Preço Médio por Noite</h3>
          <Line :data="pricePerNightData" :options="pricePerNightOptions" />
        </div>
        <div class="charts-card medium-small">
          <h3>Disponibilidade Anual</h3>
          <Bar :data="availabilityData" :options="availabilityOptions" />
        </div>
        <div class="charts-card medium">
          <h3>Concelhos com Mais Listagens</h3>
          <Pie :data="ConcelhosData" :options="ConcelhosOptions" />
        </div>
        <div class="charts-card medium">
          <h3>Número de Avaliações</h3>
          <Bar :data="nrReviewsData" :options="nrReviewsOptions" />
        </div>
        <div class="charts-card medium-small">
          <h3>Tipos de Acomodação</h3>
          <Pie
            :data="accomodationTypeData"
            :options="accomodationTypeOptions"
          />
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
.charts-page {
  padding: 70px 0px 50px 0px;
  display: flex;
  flex-direction: column;
  background-color: var(--primary-color-background);
  color: var(--primary-color-text);
}

.charts-banner {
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

.charts-content {
  padding: 20px 300px 50px 300px;
}

.charts-tools {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}

.charts-title {
  font-size: 12px;
}

.home {
  opacity: 0.5;
}

.charts-buttons {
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
  height: 24px;
}

.charts-cards {
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: 64px;
  flex-wrap: wrap;
  margin-top: 80px;
}

.big {
  width: 1200px;
  height: 400px;
}

.medium {
  width: 650px;
  height: 300px;
}

.medium-small {
  width: 450px;
  height: 300px;
}

.charts-card {
  background-color: #004054;
  border: 2px solid rgb(167, 167, 167);
  border-radius: 12px;
  padding: 35px 20px 35px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: white;
}

.charts-card h3 {
  margin: 0px;
  font-size: 22px;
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
  top: -1400px;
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
