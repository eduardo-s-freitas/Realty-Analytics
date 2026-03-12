<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { cities } from '../stores/cities';

const selectedCompare = ref(false);
const feedbackMessage = ref("");
const city = ref("");
const cityCompare = ref("");
const router = useRouter();
const availableCities = ['porto', 'lisboa', 'nova york', 'madrid', 'londres'];


const validCity = (c) => availableCities.includes(c.trim().toLowerCase());

const openCompare = () => {
  selectedCompare.value = true
};

const closeCompare = () => {
  selectedCompare.value = false
};

const pesquisar = () => {
  if (cityCompare.value === "") {
    if (!validCity(city.value)) {
      mostrarErro();
      return;
    };

  const cityFormat = city.value.trim().toLowerCase().replace(/\s+/g, '-');
  closeCompare();
  city.value = "";
  router.push(`/dashboard/${cityFormat}`);
  }
  else {
    if (!validCity(city.value) || !validCity(cityCompare.value)) {
      mostrarErro(true);
      return;
    };

    const cityFormat1 = city.value.trim().toLowerCase().replace(/\s+/g, '-');
    const cityFormat2 = cityCompare.value.trim().toLowerCase().replace(/\s+/g, '-');
    closeCompare();
    city.value = "";
    cityCompare.value = "";
    router.push(`/compare-cities/${cityFormat1}/${cityFormat2}`);
  }
};

const mostrarErro = (comparar = false) => {
  feedbackMessage.value = `Digite uma das cidades disponíveis: ${availableCities.map(city => cities[city].name).join(', ')}`;

  setTimeout(() => feedbackMessage.value = "", 5000);
};
</script>

<template>
    <div class="searchbar-div">
        <div class="searchbar" @click="openCompare">
            <img src="/shared/search-icon.svg" class="search-icon" @click="pesquisar"/>
            <input class="search-text" type="text" placeholder="Pesquisa" v-model="city" @keyup.enter="pesquisar"/>
        </div>
            <div v-show="selectedCompare" class="searchbar-compare">
            <img src="/shared/arrow-reduce-icon.svg" class="reduce-icon" @click="closeCompare"/>
            <input class="search-text" type="text" placeholder="Compare com" v-model="cityCompare" @keyup.enter="pesquisar"/>
        </div>
    </div>
    <p class="feedback-message" 
      v-if="feedbackMessage"
      :style="{ backgroundColor: 'rgb(228, 123, 123)'}">
        {{ feedbackMessage }}
    </p>
</template>

<style>

    .searchbar-div {
        display: relative;
        flex-direction: column;
        align-items: center;
        width: 300px;
        margin-right: 100px;
    }

    .searchbar, .searchbar-compare{
        background-color: var(--terciary-color-background);
        color: var(--secondary-color-text);
        border-radius: 12px;
        display: flex;
        flex-direction: row;
        align-items: center;
        padding: 8px 20px;
        gap: 8px;
        width: 300px;
        cursor: pointer;
    }

    .searchbar-compare {
        position: absolute;
        top: 60px;
        left: 748px;
        transform: translateX(-50%);
    }

    .search-icon{
        height: 20px;
        width: auto;
        padding-left: 5px;
        padding-right: 5px;
    }

    .reduce-icon{
        height: 15px;
    }

    .search-text{
        background-color: var(--terciary-color-background);
        border: none;
        font-weight: bold;
        font-size: 16px;
    }

    .search-text:focus{
        outline: none;
    }

    .search-text:focus::placeholder {
        color: transparent;
    }

    .feedback-message{
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        color: var(--primary-color-text);
        text-align: center;
        padding: 10px 20px;
        border-radius: 8px;
        font-weight: 600; 
        z-index: 1000;
    }

</style>