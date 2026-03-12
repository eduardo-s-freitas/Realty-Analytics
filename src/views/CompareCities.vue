<script setup>
import { inject, watch, onMounted, ref, computed } from "vue";
import { useListingsMetrics } from "../models/listings.js";
import "@/plugins/charts.js";
import { Bar } from "vue-chartjs";
import { useRoute } from "vue-router";
import { cities } from "../stores/cities.js";

const route = useRoute();
const cityName1 = computed(() => route.params.city1);
const cityName2 = computed(() => route.params.city2);
const openFilter = inject("openFilter");
const activeFilters = inject("activeFilters");
const verFstCity = ref(false);
const verSndCity = ref(false);

const {
  totalListagens,
  totalListagensSecondary,
  precoMedio, 
  precoMedioSecondary,
  taxaOcupacao,
  taxaOcupacaoSecondary,
  acumulaIntervaloPreco,
  acumulaIntervaloPrecoSecondary,
  carregarListagensCompare,
  aplicarFiltros
} = useListingsMetrics();

const priceComparisonData = computed(() => ({
  labels: ["€0-30", "€30-60", "€60-90", "€90-120", "€120-150", "€150-180", "€180-210", "€210-240", "€240-270", "€270-300", "€300+"],
  datasets: [
    {
      label: cities[route.params.city1]?.name,
      data: acumulaIntervaloPreco.value,
      backgroundColor: "#016f04",
      borderColor: "#78d875"
    },
    {
      label: cities[route.params.city2]?.name,
      data: acumulaIntervaloPrecoSecondary.value,
      backgroundColor: "#fe745f",
      borderColor: "#ff908a"
    }
  ]
}));

const priceComparisonOptions = {
  responsive: true,
  plugins: {
    legend: { display: true, labels: { color: "white" } },
    tooltip: { enabled: true }
  },
  scales: {
    x: { ticks: { color: "white" }, grid: { color: "rgba(255,255,255,0.1)" } },
    y: { ticks: { color: "white" }, grid: { color: "rgba(255,255,255,0.1)" } }
  }
};

onMounted(() => { carregarListagensCompare(cityName1.value, cityName2.value);});

watch([() => route.params.city1, () => route.params.city2], ([newCity1, newCity2]) => {
    carregarListagensCompare(newCity1, newCity2);
});

watch(activeFilters, (newFilters) => {aplicarFiltros(newFilters.filters, newFilters.isCompare)}, { deep: true });
</script>

<template>
    <main class="compare-page">
        <div class="compare-content">
            <div class="compare-tools">
              <div class="compare-title">
                  <h1>COMPARAÇÃO<span class="home"> /{{ cities[cityName1].upper }} VS {{ cities[cityName2].upper }}</span></h1>
              </div>
              <div class="compare-buttons">
                <button class="filter button" @click="openFilter">
                    <img src="/shared/apply-filter-icon.svg" class="filter-icon" />
                    <p> Aplicar Filtros</p>
                </button> 
              </div>
            </div>
            <div class="cities-cards">
              <div class="city-container">
                <div class="city-info">
                  <div class="score-circle">
                    <span class="score-value">{{ cities[cityName1].points }}</span>
                    <span class="score-label">PONTOS</span>
                  </div>
                  <h2 class="city-name">{{ cities[cityName1].name }}</h2>
                </div>
                <div class="city-card" 
                  @click="$router.push(`/dashboard/${cityName1}`)"
                  @mouseenter="verFstCity = true"
                  @mouseleave="verFstCity = false">
                  <p v-if="verFstCity">Ver Apenas Esta</p>
                  <img :src="cities[cityName1].image"/>
                </div>
              </div>
              <div class="vs-divider-city">
                <div class="line"></div>
                <div class="vs-badge">VS</div>
                <div class="line"></div>
              </div>
              <div class="city-container">
                <div class="city-info">
                  <div class="score-circle">
                    <span class="score-value">{{ cities[cityName2].points }}</span>
                    <span class="score-label">PONTOS</span>
                  </div>
                  <h2 class="city-name">{{ cities[cityName2].name }}</h2>
                </div>
                <div class="city-card"
                  @click="$router.push(`/dashboard/${cityName2}`)"
                  @mouseenter="verSndCity = true"
                  @mouseleave="verSndCity = false"
                >
                  <p v-if="verSndCity">Ver Apenas Esta</p>
                  <img :src="cities[cityName2].image"/>
                </div>
              </div>
            </div>
            <div class="compare-cards">
              <div class="compare-card">
                <h3 class="compare-card-title">Número de Listagens</h3>
                <div class="comparision-info">
                  <div class="first-card">
                    <h4>{{ totalListagens }}</h4>
                    <p>Acomodações</p>
                  </div>
                  <div class="vs-divider-card">
                    <div class="line"></div>
                    <div class="vs-badge">VS</div>
                    <div class="line"></div>
                  </div>
                  <div class="second-card">
                    <h4>{{ totalListagensSecondary }}</h4>
                    <p>Acomodações</p>
                  </div>
                </div>
              </div>
              <div class="compare-card">
                <h3 class="compare-card-title">Preço Médio</h3>
                <Bar :data="priceComparisonData" :options="priceComparisonOptions" />
              </div>
              <div class="compare-card">
                <h3 class="compare-card-title">Taxa de Ocupação</h3>
                <div class="comparision-info">
                  <div class="first-card">
                    <h4>{{ taxaOcupacao }}%</h4>
                    <p>No Ano</p>
                  </div>
                  <div class="vs-divider-card">
                    <div class="line"></div>
                    <div class="vs-badge">VS</div>
                    <div class="line"></div>
                  </div>
                  <div class="second-card">
                    <h4>{{ taxaOcupacaoSecondary }}%</h4>
                    <p>No Ano</p>
                  </div>
                </div>
              </div>
              <div class="compare-card">
                <h3 class="compare-card-title">Preço Médio</h3>
                <div class="comparision-info">
                  <div class="first-card">
                    <h4>€{{ precoMedio }}</h4>
                    <p>Por Noite</p>
                  </div>
                  <div class="vs-divider-card">
                    <div class="line"></div>
                    <div class="vs-badge">VS</div>
                    <div class="line"></div>
                  </div>
                  <div class="second-card">
                    <h4>€{{ precoMedioSecondary }}</h4>
                    <p>Por Noite</p>
                  </div>
                </div>
              </div>
            </div>
        </div>
    </main>
</template>

<style scoped>
  .compare-page {
    padding: 70px 0px 50px 0px;
    display: flex;
    flex-direction: column;
    background-color: var(--primary-color-background);
    color: var(--primary-color-text);
  }
  .compare-content{
    padding: 50px 300px 50px 300px;
  }

  .compare-tools{
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }

  .compare-title{
    font-size: 12px;
  }

  .home {
  opacity: 0.5;
  }

  .compare-buttons{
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

  .filter{
    background-color: #004054;
    border: none;
  }

  .filter-icon{
    height: 20px;
  } 

  .cities-cards {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 120px;
    padding: 60px 0;
  }

  .city-container {
    display: flex;
    flex-direction: column;
    gap: 30px;
    width: 500px;
  }

  .city-info {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .score-circle {
    width: 55px;
    height: 55px;
    border-radius: 50%;
    border: 5px solid #008dba;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: var(--primary-color-text);
    color: var(--primary-color-background);
  }

  .score-value {
    font-weight: 600;
    font-size: 18px;
  }

  .score-label {
    font-size: 9px;
  }

  .city-name {
    font-size: 24px;
    font-weight: 400;
  }
  .city-card {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    height: 500px;
    width: 100%;
    border-radius: 30px;
    position: relative;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    cursor: pointer;
  }

  .city-card img {
    position: absolute;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.5;
  }

  .city-card img:hover {
    opacity: 1;
  }

  .city-card p{
    position: relative;
    font-size: 24px;
    font-weight: bold;
    z-index: 50;
  }

  .vs-divider-city, .vs-divider-card {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .vs-divider-city {
    height: 550px;
    margin-top: 100px;
  }

  .vs-divider-card {
    height: 200px;
  }

  .line {
    width: 1px;
    flex-grow: 1;
    background-color: #d9d9d9;
  }

  .vs-badge {
    width: 42px;
    height: 42px;
    background-color: #d9d9d9;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 600;
    margin: 15px 0;
    color: var(--primary-color-background);
  }


  .compare-cards {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 60px;
    margin-top: 30px;
    flex-wrap: wrap;
  }

  .compare-card {
    width: 1240px;
    background-color: #004054;
    border: 2px solid rgb(167, 167, 167);
    border-radius: 12px;
    padding: 35px 20px 45px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    color: white;
  }

  .compare-card-title {
    font-size: 26px;
    margin-top: 0;
  }

  .comparision-info {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 280px;
  }

  .first-card h4, .second-card h4{
    font-size: 36px;
    font-weight: 600;
  }

  .first-card p, .second-card p{
    font-size: 20px;
    font-weight: 600;
    opacity: 0.8;
  }

</style>