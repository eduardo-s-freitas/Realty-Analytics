<script setup>
import {ref} from 'vue';
import { useRouter } from 'vue-router';
import { cities } from '../stores/cities';

const selectedView = ref('pesquisar');
const feedbackMessage = ref("");
const city = ref("");
const cityCompare1 = ref("");
const cityCompare2 = ref("");
const router = useRouter();
const availableCities = ['porto', 'lisboa', 'nova york', 'madrid', 'londres'];

const validCity = (c) => availableCities.includes(c.trim().toLowerCase());

const pesquisar = () => {
  if (selectedView.value === 'pesquisar') {
    if (!validCity(city.value)) {
      mostrarErro();
      return;
    };
  const cityFormat = city.value.trim().toLowerCase().replace(/\s+/g, '-');
  router.push(`/dashboard/${cityFormat}`);
  };

  if (selectedView.value === 'comparar') {
    if (!validCity(cityCompare1.value) || !validCity(cityCompare2.value)) {
      mostrarErro();
      return;
    };

    const cityFormat1 = cityCompare1.value.trim().toLowerCase().replace(/\s+/g, '-');
    const cityFormat2 = cityCompare2.value.trim().toLowerCase().replace(/\s+/g, '-');
    router.push(`/compare-cities/${cityFormat1}/${cityFormat2}`);
  }
};

const mostrarErro = () => {
  const cityNames = Object.keys(cities).map(key => cities[key].name).join(', ');

  feedbackMessage.value = `Digite uma das cidades disponíveis: ${cityNames}`;
  setTimeout(() => feedbackMessage.value = "", 5000);
};
</script>

<template>
  <main class="initial-page">
    <div class="title">
      <h1 class="title-question">Como o alojamento local está a transformar as cidades?</h1>
      <p class="title-text">Explora dados abertos sobre alojamentos, preços e ocupação para compreender 
        o impacto real do turismo urbano e do mercado de curta duração. 
        Com gráficos simples e impactantes, compare cidades de uma forma intuitiva e personalizável.
      </p>
    </div>
    <div class="search-selector">
      <h2 :class="{active: selectedView === 'pesquisar'}" @click="selectedView = 'pesquisar'">Pesquisar Cidade</h2>
      <div class="vertical-bar"></div>
      <h2 :class="{ active: selectedView === 'comparar'}" @click="selectedView = 'comparar'">Comparar com Cidade</h2>
    </div>
    <div v-if="selectedView === 'pesquisar'" class="underline und1"></div>
    <div v-if="selectedView === 'comparar'"class="underline und2"></div>
    
    <div v-show="selectedView === 'pesquisar'" class="search">
      <input class="city-input cindv" type="text" placeholder="Selecione uma cidade" v-model="city" @keyup.enter="pesquisar"/>
      <button class="search-button" @click="pesquisar">Pesquisar</button>
    </div>

    <div v-show="selectedView === 'comparar'" class="search">
      <input class="city-input ccomp1" type="text" placeholder="Selecione uma cidade" v-model="cityCompare1" @keyup.enter="pesquisar"/>
      <input class="city-input ccomp2" type="text" placeholder="Selecione uma cidade" v-model="cityCompare2" @keyup.enter="pesquisar"/>
      <button class="search-button" @click="pesquisar">Comparar</button>
    </div>

    <p v-if="feedbackMessage" class="feedback-message" >
        {{ feedbackMessage }}
    </p>

    <div class="suggested-cities">
      <p class="title-cities">Cidades Sugeridas</p>
      <div class="grid-cities">
        <div class="city-card" @click="router.push('/dashboard/londres')">
          <img :src="cities.londres.image">
          <p>Londres</p>
        </div>
        <div class="city-card" @click="router.push('/dashboard/madrid')">
            <img :src="cities.madrid.image">
            <p>Madrid</p>
        </div>
        <div class="city-card" @click="router.push('/dashboard/nova-york')">
            <img :src="cities.madrid.image">
            <p>Nova York</p>
        </div>
        <div class="city-card" @click="router.push('/dashboard/lisboa')">
            <img :src="cities.lisboa.image">
            <p>Lisboa</p>
        </div>
      </div>
    </div>

    <div class="see-all">
      <routerLink to="/explore-cities" class="see-all-text">Explorar todas</routerLink>
    </div>
  </main>
</template>

<style scoped>

.initial-page {
  padding: 70px 450px 350px 450px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: var(--primary-color-background);
  color: var(--primary-color-text);  
}

.title {
  padding-top: 50px;
  padding-right: 150px;
  padding-bottom: 100px;
}

.title-question {
  font-size: 40px;
  margin-bottom: 40px;
}

.title-text {
  font-size: 22px;
  margin-right: 270px;
}

.search-selector {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 75px;
    padding: 0px 0px 10px 0px;
    font-size: 20px;
}

h2:hover{
  cursor: pointer;
}

h2.active{
  color: var(--border-color);
}

.vertical-bar{
  height: 50px;
  width: 2px;
  background: var(--terciary-color-background);
}

.underline{
  height: 2px;
  background: var(--terciary-color-background);
  background-color: var(--border-color);
  margin-bottom: 64px;
}

.und1{
  width: 300px;
  margin-right: 475px;
}

.und2{
  width: 375px;
  margin-left: 400px;
}

.search {
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 10px;
    padding-bottom: 125px;
}

.city-input {
    width: 100%;
    background-color: transparent;
    border: 2px solid var(--border-color);
    border-radius: 8px;
    color: white;
    padding: 10px 20px;
    text-align: left;
    font-size: 24px;
}

.city-input::placeholder {
    color: #bcf3ff;
}

.cindv{
  margin-right: 100px;
}

.ccomp1{
  margin-right: 10px;
}

.ccomp2{
  margin-right: 90px;
}

.search-button{
    background-color: transparent;
    border: 2px solid var(--border-color);
    border-radius: 8px;
    color: var(--accent-color-text);
    font-weight: 600;
    padding: 10px 20px;
    font-size: 24px;
}

.search-button:hover{
  cursor: pointer;
  background-color: #008DBA80;
}

.feedback-message{
  position: fixed;
  top: 300px;
  left: 50%;
  transform: translateX(-50%);
  background-color: rgb(232,65,96);
  color: var(--primary-color-text);
  text-align: center;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 20px;
  font-weight: 600; 
  z-index: 1000;
}

.suggested-cities{
  text-align: center;
}

.title-cities{
  font-size: 42px;
  padding-bottom: 25px;
  font-weight: bold;
}

.grid-cities{
  display: grid;
  grid-template-columns: repeat(2, 380px);
  gap: 25px;
}

.city-card{
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 380px;
  height: 220px;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s ease;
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

.see-all {
  width: 760px;
  padding-top: 24px;
  text-align: right;
}

.see-all-text{
  text-decoration: underline;
  color: var(--primary-color-text);
  cursor: pointer;
  font-size: 18px;
}

.see-all-text:hover{
  color: var(--accent-color-text);
}

.see-all-text:active{
  color: var(--border-color);
}
</style>