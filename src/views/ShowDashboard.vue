<script setup>
import { inject, watch, onMounted, ref, computed } from "vue";
import { useListingsMetrics } from "../models/listings.js";
import "@/plugins/charts.js";
import { Pie, Bar } from "vue-chartjs";
import { propertyOptions } from "../stores/propertyOptions.js";
import { useRoute } from "vue-router";
import { cities } from "../stores/cities.js";

const route = useRoute();
const cityName = computed(() => route.params.city);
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
  precoMedio,
  zonaMaisListagens,
  taxaOcupacao,
  totalRegularizacoes,
  acumulaNrPropriedades,
  acumulaDisponibilidade,
  acumulaMinimumNights,
  acumulaReviews,
  acumulaReviews6M,
  exportarCSV,
  exportarJSON,
  carregarListagens,
  aplicarFiltros
} = useListingsMetrics();


const toggleExportDropdown = () => {
  showExportDropdown.value = !showExportDropdown.value;
};

const exportar = (format) => {
  if (format === "csv")
    exportarCSV(); 
  else
    exportarJSON();
  toggleExportDropdown();
  exportMessage.value = `Ficheiro ${format} exportado com sucesso!`;
  setTimeout(() => (exportMessage.value = ""), 5000);
  return;
};

const alertsMessage = () => {
  if (fstAlert.value)
    yellowAlertMessage.value = true;
  if (sndAlert.value)
    redAlertMessage.value = true;
  return;
};

const closeYellowAlert = () => {
  yellowAlertMessage.value = false;
};

const closeRedAlert = () => {
  redAlertMessage.value = false;
};

const accomodationTypeData = computed(() => {
  const contagem = acumulaNrPropriedades.value;

  const keysExistentes = Object.keys(contagem);

  const labels = keysExistentes.map(key => {
    const option = propertyOptions.value.find(opt => opt.key === key);
    return option ? option.label : key;
  });

  const data = keysExistentes.map(key => contagem[key]);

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

const minimumNightsData = computed(() => {
  const counts = acumulaMinimumNights.value;
  return {
    labels: ["1 noite", "2-3 noites", "4-5 noites", "6-7 noites", "7+ noites"],
    datasets: [
      {
        label: "Número de Listagens",
        data: counts,
        backgroundColor: "#78d9e5",
        borderColor: "#ffffff",
        borderWidth: 1
      }
    ]
  };
});

const minimumNightsOptions = ref({
  indexAxis: "x",
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: { enabled: true }
  },
  scales: {
    x: {
      beginAtZero: true,
      ticks: { color: "white" },
      grid: { color: "rgba(255,255,255,0.1)" }
    },
    y: {
      ticks: { color: "white" },
      grid: { color: "rgba(255,255,255,0.1)" }
    }
  }
});

onMounted (() => {carregarListagens(cityName.value);});

watch(activeFilters, (newFilters) => {aplicarFiltros(newFilters.filters, newFilters.isCompare)}, { deep: true });

watch(() => route.params.city,(novaCidade) => {
    carregarListagens(novaCidade);
  }
);
</script>

<template>
  <main class="dashboard-page">
    <div class="dashboard-banner"
        :style="{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6)),
        url(${cities[cityName].image})`}">
      <h1>{{ cities[cityName].name }}</h1>
    </div>
    <div class="dashboard-content">
      <div class="dashboard-tools">
        <div class="dashboard-title">
          <h1>DASHBOARD<span class="home">/HOME</span></h1>
        </div>
        <div class="dashboard-buttons">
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
      <div class="introductory-text">Análise Geral</div>
      <div class="dashboard-cards">
        <div class="dashboard-card">
          <img src="/dashboard/all-listings-icon.svg" class="card-icon" />
          <h2 class="card-value">{{ totalListagens }}</h2>
          <p class="card-title">Total de Listagens</p>
        </div>

        <div class="dashboard-card">
          <img src="/dashboard/average-price-icon.svg" class="card-icon" />
          <h2 class="card-value">€{{ precoMedio }}</h2>
          <p class="card-title">Preço Médio por Noite</p>
        </div>

        <div class="dashboard-card">
          <img src="/dashboard/most-visited-icon.svg" class="card-icon" />
          <h2 class="card-value">{{ zonaMaisListagens }}</h2>
          <p class="card-title">Concelho Com Mais Listagens</p>
        </div>

        <div class="dashboard-card">
          <img src="/dashboard/occupation-rate-icon.svg" class="card-icon" />
          <h2 class="card-value">{{ taxaOcupacao }}%</h2>
          <p class="card-title">Taxa de Ocupação no Ano</p>
        </div>
      </div>
      <div class="charts-cards">
        <div class="charts-card">
          <h3>Tipos de Acomodação</h3>
          <Pie :data="accomodationTypeData" :options="accomodationTypeOptions" />
        </div>
        <div class="charts-card">
          <h3>Mínimo de Noites para Reserva</h3>
          <Bar :data="minimumNightsData" :options="minimumNightsOptions" />
        </div>
      </div>
    </div>
      <div class="dashboard-cards">
        <div class="dashboard-card">
          <img src="/dashboard/regulation-icon.svg" class="card-icon" />
          <h2 class="card-value">{{ totalRegularizacoes }}</h2>
          <p class="card-title">Total de Listagens Regularizadas</p>
        </div>

        <div class="dashboard-card">
          <img src="/dashboard/avaliability-icon.svg" class="card-icon" />
          <h2 class="card-value">{{ acumulaDisponibilidade[3] }}</h2>
          <p class="card-title">Acomodações Disponíveis por 180+ Dias</p>
        </div>
        <div class="dashboard-card">
          <img src="/dashboard/most-review-icon.svg" class="card-icon" />
          <h2 class="card-value">{{ acumulaReviews[4] }}</h2>
          <p class="card-title">Acomodações com +400 Reviews</p>
        </div>

        <div class="dashboard-card">
          <img src="/dashboard/low-review-icon.svg" class="card-icon" />
          <h2 class="card-value">{{ acumulaReviews6M[1] }}</h2>
          <p class="card-title">Acomodações sem Reviews nos Últimos 6 Meses</p>
        </div>
      </div>
    <div class="export-dropdown" v-if="showExportDropdown">
      <div class="dropdown-arrow"></div>
      <div class="dropdown-content">
        <button class="format-button csv" @click="exportar('csv')">CSV</button>
        <button class="format-button json" @click="exportar('json')">JSON</button>
      </div>
    </div>
    <p class="export-message" v-if="exportMessage">
      {{ exportMessage }}
    </p>
    <div class="alerts-message">
      <div class="yellow-alert" v-show="yellowAlertMessage">
        <img src="/shared/yellow-alert-icon.svg"/>
        <h2>Acomodações não Regularizadas</h2>
        <p>
          {{ cities[cityName].name }} : <span style="color: rgb(255, 204, 0)">{{ totalListagens  }}</span> propriedades
          com <span style="color: rgb(255, 204, 0)">{{ totalListagens - totalRegularizacoes }}</span> não regularizadas
        </p>
        <button class="yellow-button" @click="closeYellowAlert">Fechar</button>
      </div>
      <div class="red-alert" v-show="redAlertMessage">
        <img src="/shared/red-alert-icon.svg"/>
        <h2>Baixa Disponibilidade</h2>
        <p>
          {{ cities[cityName].name }} : <span style="color: red">{{ acumulaDisponibilidade[0] }}</span> propriedades com
          <span style="color: red">+300</span> dias no ano ocupado
        </p>
        <button class="red-button" @click="closeRedAlert">Fechar</button>
      </div>
    </div>
  </main>
</template>

<style scoped>
.dashboard-page {
  padding-top: 70px;
  display: flex;
  flex-direction: column;
  background-color: var(--primary-color-background);
  color: var(--primary-color-text);
}

.dashboard-banner {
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

.dashboard-content {
  padding: 20px 300px 50px 300px;
}

.dashboard-tools {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}

.dashboard-title {
  font-size: 12px;
}

.home {
  opacity: 0.5;
}

.dashboard-buttons {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 24px;
}

.button{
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

.button:hover{
  cursor: pointer;
  opacity: 1;
}

.button p{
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

.introductory-text {
  margin-top: 60px;
  font-weight: 400;
  font-size: 20px;
}

.dashboard-cards {
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: 30px;
  margin-top: 30px;
  flex-wrap: wrap;
}

.dashboard-card {
  width: 250px;
  background-color: #004054;
  border: 2px solid rgb(167, 167, 167);
  border-radius: 12px;
  padding: 35px 20px 5px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  color: white;
}

.card-icon {
  width: 40px;
  height: 40px;
  margin-bottom: 10px;
}

.card-title {
  font-size: 16px;
  opacity: 0.7;
  margin-bottom: 6px;
}

.card-value {
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 6px;
}

.charts-cards {
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: 60px;
  margin-top: 60px;
  flex-wrap: wrap;
}

.charts-card {
  width: 560px;
  height: 370px;
  background-color: #004054;
  border: 2px solid rgb(167, 167, 167);
  border-radius: 12px;
  padding: 15px 20px 55px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: white;
}

  .charts-card h3{
    margin: 0px;
    margin-bottom: 15px;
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

.export-message{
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
  top: -1050px;
}

.yellow-alert, .red-alert{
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

.yellow-button, .red-button{
  color: white;
  border: none;
  border-radius: 30px;
  padding: 8px 10px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  min-width: 120px;
  margin-top:15px;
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
