<script setup>
import { ref, computed, watch, reactive, onMounted, inject } from "vue";
import { useRoute } from "vue-router";
import { propertyOptions } from "../stores/propertyOptions.js";
import { neighbourhoods } from "../stores/neighbourhoods.js";
import { cities } from "../stores/cities.js";
import { formatName } from "../models/utils.js";

const closeFilter = inject("closeFilter");
const route = useRoute();

const isComparePage = computed(() => route.name === "compare-cities");
const city1 = computed(() => isComparePage.value ? route.params.city1 : route.params.city);
const city2 = computed(() => isComparePage.value ? route.params.city2 : null);

const primaryCity = reactive({});
const secondaryCity = reactive({});
const properties = reactive({});
const minPrice = ref("");
const maxPrice = ref("");

const showMorePrimary = ref(false);
const showMoreSecondary = ref(false);

const emit = defineEmits(["apply"]);

const initializeCityData = (cityKey, targetObj) => {
  if (!cityKey || !cities[cityKey]) return;

  targetObj[cityKey] = {};

  cities[cityKey].municipalities.forEach(municipality => {
    targetObj[cityKey][municipality] = {
      selected: false,
      neighbourhoods: Object.fromEntries(
        (neighbourhoods[municipality] || []).map(nb => [nb, false])
      )
    };
  });
};

propertyOptions.value.forEach(option => {
  properties[option.key] = false;
});

const setupCities = () => {
  Object.keys(primaryCity).forEach(k => delete primaryCity[k]);
  Object.keys(secondaryCity).forEach(k => delete secondaryCity[k]);

  initializeCityData(city1.value, primaryCity);

  if (isComparePage.value && city2.value)
    initializeCityData(city2.value, secondaryCity);
};

onMounted(setupCities);
watch([city1, city2, isComparePage], setupCities);

const onMunicipalityChange = (type, cityKey, municipality, checked) => {
  if (!checked) {
    const target = type === 'primary' ? primaryCity : secondaryCity;
    const hoods = target[cityKey][municipality].neighbourhoods;
    Object.keys(hoods).forEach(nb => {
      hoods[nb] = false;
    });
  }
};

const applyFilters = () => {

const getSelected = (cityObj) => {
  const municipalities = [];
  const neighbourhoodsList = [];

  Object.entries(cityObj).forEach(([cityKey, munis]) => {
    Object.entries(munis).forEach(([munKey, data]) => {
      const selectedHoods = Object.entries(data.neighbourhoods)
        .filter(([_, sel]) => sel)
        .map(([hood]) => hood);

      if (selectedHoods.length > 0)
        neighbourhoodsList.push(...selectedHoods);

      if (data.selected && selectedHoods.length === 0)
        municipalities.push(munKey);

    });
  });

  return { municipalities, neighbourhoodsList };
};

  const primary = getSelected(primaryCity);
  const secondary = isComparePage.value ? getSelected(secondaryCity) : { municipalities: [], neighbourhoodsList: [] };

  const filters = {
    locations: isComparePage.value
      ? {
          primaryMunicipalities: primary.municipalities,
          primaryNeighbourhoods: primary.neighbourhoodsList,
          secondaryMunicipalities: secondary.municipalities,
          secondaryNeighbourhoods: secondary.neighbourhoodsList,
        }
      : {
          primaryMunicipalities: primary.municipalities,
          primaryNeighbourhoods: primary.neighbourhoodsList,
        },
    properties: { ...properties },
    price: {
      min: minPrice.value ? Number(minPrice.value) : null,
      max: maxPrice.value ? Number(maxPrice.value) : null,
    },
  };

  emit("apply", filters, isComparePage.value);

};

const clearAll = () => {
  const clearCity = (cityObj) => {
    Object.values(cityObj).forEach(munis => {
      Object.values(munis).forEach(data => {
        data.selected = false;
        Object.keys(data.neighbourhoods).forEach(nb => {
          data.neighbourhoods[nb] = false;
        });
      });
    });
  };

  clearCity(primaryCity);
  clearCity(secondaryCity);

  Object.keys(properties).forEach(key => {
    properties[key] = false;
  });

  minPrice.value = "";
  maxPrice.value = "";
};
</script>

<template>
  <div class="filter-panel">
    <div class="filter-header">
      <h1>Filtrar por:</h1>
      <button class="clear-all" @click="clearAll">Limpar tudo</button>
      <img src="/shared/clear-close-icon.svg" class="close-icon" @click="closeFilter" />
    </div>
    <hr class="filter-divider" />
    <div class="filter-content">
      <div class="filter-section" v-if="city1 && cities[city1]">
        <h3>Localização</h3>
        <h4>{{ cities[city1].name }}</h4>
        <div v-for="(municipality, index) in Object.keys(primaryCity[city1] || {})" :key="municipality">
          <div class="option" v-show="showMorePrimary || index < 5">
            <input
              type="checkbox" v-model="primaryCity[city1][municipality].selected" 
              @change="onMunicipalityChange('primary', city1, municipality, $event.target.checked)"/>
            {{ formatName(municipality) }}
          </div>
          <div v-if="primaryCity[city1][municipality]?.selected" class="neighbourhoods">
            <div v-for="(selected, neighbourhood) in primaryCity[city1][municipality].neighbourhoods"
              :key="neighbourhood" class="option-neighbourhood">
              <input type="checkbox" v-model="primaryCity[city1][municipality].neighbourhoods[neighbourhood]" />
              {{ formatName(neighbourhood) }}
            </div>
          </div>
        </div>
        <button class="show-more" @click="showMorePrimary = !showMorePrimary" v-if="Object.keys(primaryCity[city1] || {}).length > 5">
          {{ showMorePrimary ? "Mostrar Menos" : "Mostrar Mais" }}
        </button>
      </div>
      <div class="filter-section" v-if="isComparePage && city2 && cities[city2]">
        <h4>{{ cities[city2].name }}</h4>
        <div v-for="(municipality, index) in Object.keys(secondaryCity[city2] || {})" :key="municipality">
          <div class="option" v-show="showMoreSecondary || index < 5">
            <input
              type="checkbox"
              v-model="secondaryCity[city2][municipality].selected"
              @change="onMunicipalityChange('secondary', city2, municipality, $event.target.checked)"
            />
            {{ formatName(municipality) }}
          </div>

          <div v-if="secondaryCity[city2][municipality]?.selected" class="neighbourhoods">
            <div
              v-for="(selected, neighbourhood) in secondaryCity[city2][municipality].neighbourhoods"
              :key="neighbourhood"
              class="option-neighbourhood"
            >
              <input type="checkbox" v-model="secondaryCity[city2][municipality].neighbourhoods[neighbourhood]" />
              {{ formatName(neighbourhood) }}
            </div>
          </div>
        </div>

        <button class="show-more" @click="showMoreSecondary = !showMoreSecondary" v-if="Object.keys(secondaryCity[city2] || {}).length > 5">
          {{ showMoreSecondary ? "Mostrar Menos" : "Mostrar Mais" }}
        </button>
      </div>

      <!-- Propriedades -->
      <div class="filter-section">
        <h3>Propriedade</h3>
        <div class="option" v-for="option in propertyOptions" :key="option.key">
          <input type="checkbox" v-model="properties[option.key]" />
          {{ option.label }}
        </div>
      </div>

      <!-- Preço -->
      <div class="filter-section">
        <h3>Preço</h3>
        <div class="price-input">
          <p>Preço Mínimo</p>
          <input type="number" v-model="minPrice" placeholder="€" />
        </div>
        <div class="price-input">
          <p>Preço Máximo</p>
          <input type="number" v-model="maxPrice" placeholder="€" />
        </div>
      </div>
    </div>

    <button class="apply-button" @click="applyFilters(); closeFilter()">
      <p>Aplicar</p>
      <img src="/shared/confirm-arrow-icon.svg" class="apply-icon" />
    </button>
  </div>
</template>

<style scoped>
.filter-panel {
  position: fixed;
  top: 0;
  bottom: 0;
  right: 0;
  background-color: #d9d9d9;
  border-radius: 8px 0px;
  padding: 48px;
  width: 380px;
  z-index: 1000;
  color: var(--primary-color-background);
  font-weight: 600;
}

.filter-header {
  display: flex;
  justify-content: space-between;
}

.filter-header h1 {
  font-size: 24px;
}

.clear-all {
  background: none;
  border: none;
  color: #797979;
  font-size: 16px;
  cursor: pointer;
  margin-left: 80px;
  text-decoration: underline;
}

.clear-all:hover {
  opacity: 0.5;
}

.close-icon {
  cursor: pointer;
  margin-right: 16px;
}

.close-icon:hover {
  opacity: 0.7;
}

.filter-divider {
  border: none;
  border-top: 2px solid var(--primary-color-background);
  margin: 16px 0;
}

.filter-content {
  overflow-y: auto;
  height: 82.5%;
}

/* Remove a Scroll Bar no chrome */
.filter-content::-webkit-scrollbar {
  display: none;
}

.filter-section {
  margin-bottom: 24px;
}

.filter-section h3{
  font-size: 24px;
  margin-bottom: 12px;
  color: black;
}

.filter-section h4 {
  font-size: 22px;
}

.option, .option-neighbourhood {
  display: block;
  margin-bottom: 10px;
  margin-right: 150px;
  cursor: pointer;
}

.option {
  font-size: 19px;
}

.option-neighbourhood {
  margin-left: 20px;
  font-size: 17px;
  opacity: 0.9;
}

input[type="checkbox"] {
  cursor: pointer;
}

.show-more {
  background: none;
  border: none;
  color: #4b4b4b;
  font-size: 14px;
  cursor: pointer;
}

.price-input {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.price-input input {
  width: 150px;
  padding: 6px;
  border: 1px solid #ccc;
  border-radius: 6px;
  box-sizing: border-box;
}

.apply-div {
  background-color: #d9d9d9;
  margin: -24px;
  padding: 24px;
}

.apply-button {
  position: sticky;
  bottom: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  background-color: black;
  color: var(--primary-color-text);
  border: none;
  border-radius: 4px;
  padding: 0px 12px;
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
}

/* Remover as setas do input number no chrome */
input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.apply-button:hover {
  background-color: rgb(41, 41, 41);
}
</style>
