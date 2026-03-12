<script setup>
import { inject, watch, onMounted, ref, onBeforeUnmount, computed } from "vue";
import { useListingsMetrics } from "../models/listings.js";
import { useRoute } from "vue-router";
import { cities } from "../stores/cities.js";

const route = useRoute();
const cityName = route.params.city;
const openFilter = inject('openFilter')
const activeFilters = inject("activeFilters");
const showExportDropdown = ref(false);
const exportMessage = ref("");
const yellowAlertMessage = ref(false);
const redAlertMessage = ref(false);
const fstAlert = computed(() => totalRegularizacoes.value ? 1 : 0);
const sndAlert = computed(() => acumulaDisponibilidade.value[0] !== 0 ? 1 : 0);
const nrAlerts = computed(() => fstAlert.value + sndAlert.value);
const mapContainer = ref(null);
let map = null;
let markers = [];

const {
  totalListagens,
  listingsCoordinates,
  totalRegularizacoes,
  acumulaDisponibilidade,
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

const initMap = () => {
  const center = cities[cityName].center;      
  map = new window.google.maps.Map(mapContainer.value, {
        center,
        zoom: cities[cityName].zoom,
        mapTypeId: "roadmap",
      });

  listingsCoordinates.value.forEach(loc => {
      const marker = new window.google.maps.Marker({
        position: { lat: loc.lat, lng: loc.lng },
        map,
        title: loc.title,
      });

      const markerInfo = new window.google.maps.InfoWindow({
          content: `
        <div style="
          width: 200px;
          height: 70px; 
          padding: 4px;
        ">
          <h3 style="margin: 0 0 5px 0; font-size: 14px; color: var(--primary-color-background);">${loc.title}</h3>
          <p style="margin: 4px 0; font-size: 12px; color: #555;">
            <strong>Host:</strong> ${loc.host}
          </p>
          <p style="margin: 4px 0; font-size: 12px; color: var(--secondary-color-background);">
            <strong>Preço: €</strong>${loc.price}
          </p>
        </div>
      `,
    });

      marker.addListener("mouseover", () => {
        markerInfo.open(map, marker);
      });

      marker.addListener("mouseout", () => {
        markerInfo.close();
      });

      markers.push(marker);
  });
  map.data.loadGeoJson(cities[cityName].geoJson);

  map.data.setStyle(feature => {
    return {
      fillColor: 'rgba(0, 123, 255, 0.3)',
      strokeColor: '#007bff',
      strokeWeight: 2
    };
  });
};

onMounted(async () => {
  await carregarListagens(cityName);

  if (window.google && window.google.maps) {
    initMap();
  } else {
    const checkInterval = setInterval(() => {
      if (window.google && window.google.maps) {
        clearInterval(checkInterval);
        initMap();
      }
    }, 100);
  }
});

onBeforeUnmount(() => {
  markers.forEach(marker => marker.setMap(null))
  markers = []
  map = null
});

watch(activeFilters, (newFilters) => {aplicarFiltros(newFilters.filters, newFilters.isCompare)}, { deep: true });

watch(() => route.params.city, async (novaCidade) => {
  if (!novaCidade) return;

  await carregarListagens(novaCidade);

  if (map) {
    markers.forEach(marker => marker.setMap(null));
    markers = [];

    map.data.forEach(feature => map.data.remove(feature));

    map.data.loadGeoJson(`../db/loc/neighbourhoods-${novaCidade}.geojson`);
  }
});


watch(listingsCoordinates, (newMarkers) => {
  markers.forEach(marker => marker.setMap(null));
  markers = [];

  newMarkers.forEach(loc => {
    const marker = new window.google.maps.Marker({
      position: { lat: loc.lat, lng: loc.lng },
      map,
      title: loc.title
    });

    const markerInfo = new window.google.maps.InfoWindow({
      content: `<strong>${loc.title}</strong>`,
    });

    marker.addListener("mouseover", () => {markerInfo.open(map, marker);});

    marker.addListener("mouseout", () => { markerInfo.close();});


    markers.push(marker);
  });
}, { deep: true });

</script>

<template><main class="maps-page">
      <div class="maps-banner"
        :style="{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6)),
        url(${cities[cityName].image})`}">
        <h1>{{ cities[cityName].name }}</h1>
      </div>
      <div class="maps-content">
        <div class="maps-tools">
          <div class="maps-title">
            <h1>MAPA<span class="home">/HOME</span></h1>
          </div>
          <div class="maps-buttons">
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
                <p> Aplicar Filtros</p>
            </button> 
          </div>
        </div>
          <div class="map-wrapper">
            <h3>Mapa do Distrito de {{ cities[cityName].name }}</h3>
            <div class="total-listings">
              <p>Número de Acomodações: {{ totalListagens }}</p>  
            </div>
            <div ref="mapContainer" class="map"></div>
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
  .maps-page {
    padding: 70px 0px 50px 0px;
    display: flex;
    flex-direction: column;
    background-color: var(--primary-color-background);
    color: var(--primary-color-text);
  }

  .maps-banner {
      height: 300px;
      width: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      text-align: center;
      margin-bottom: 40px;
      background-size: cover;
      background-position: center;
      background-size: cover;
      font-size: 22px;
  }

  .maps-content{
    padding: 20px 300px 50px 300px;
  }

  .maps-tools{
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }

  .maps-title{
    font-size: 12px;
  }

  .home {
  opacity: 0.5;
  }

  .maps-buttons{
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

  .export{
    background-color: #1E1E1E;
  }

  .alerts{
    background-color: #B17300;
  }

  .filter{
    background-color: #004054;
    border: none;
  }

  .export, .alerts{
    border: 2px solid rgb(192, 192, 192);
  }

  .export-icon, .alert-icon, .filter-icon{
    height: 20px;
  } 

  .map-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 1200px;
    background-color: #D9D9D9;
    color: black;
    font-size: 20px;
    margin-top: 60px;
    border-radius: 12px;
  }

  .map-wrapper h3 {
    font-size: 30px;
    margin-bottom: 0;
  }

  .total-listings {
    position: relative;         
    right: -450px;
    font-size: 18px;
    font-weight: 500
  }

  .map {
    width: 90%;
    height: 80%;
    border-radius: 12px;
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
    background-color: #B17300;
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
    top: -1250px;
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
    background:
    linear-gradient(
      to bottom,
      rgba(255, 204, 0, 1),
      rgba(255, 204, 0, 0)
    ) top / 100% 8px no-repeat,
    #fff;
  }

  .red-alert {
    position: absolute;
    right: 0;
    top: 0;
    background:
    linear-gradient(
      to bottom,
      rgba(255, 0, 0, 1),
      rgba(255, 0, 0, 0)
    ) top / 100% 8px no-repeat,
    #fff;
  }

  .yellow-alert p, .red-alert p{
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

  .yellow-button:hover, .red-button:hover{
    opacity: 0.8;
  }

  .yellow-button{
    background-color: rgb(255, 204, 0);
  }

  .red-button{
    background-color: red;
  }

</style>