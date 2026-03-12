<script setup>
import { ref, provide, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useFilters} from './models/filters.js';
import Footer from './components/Footer.vue';
import NavBar from './components/NavBar.vue';
import SideBar from './components/SideBar.vue';
import Filter from './components/Filter.vue';

const route = useRoute();
const showFilter = ref(false);
const currentRouteName = ref(route.name);

const pagesWithSideBar = ['dashboard', 'maps', 'charts', 'temporal'];
const pagesWithFilter = ['dashboard', 'maps', 'charts', 'temporal', 'compare-cities'];

const { activeFilters, setFilters, clearFilters } = useFilters();

const openFilter = () => {
  showFilter.value = true;
};

const closeFilter = () => {
  showFilter.value = false;
};

watch(route, (newRoute) => {
  if (newRoute.name !== currentRouteName.value) {
    showFilter.value = false;
    currentRouteName.value = newRoute.name;
  }
});

provide('openFilter', openFilter);
provide('closeFilter', closeFilter);

provide('activeFilters', activeFilters);
provide('setFilters', setFilters);
provide('clearFilters', clearFilters);
</script>

<template>
  <div>
    <NavBar />

    <SideBar v-if="pagesWithSideBar.includes($route.name)" />

    <Filter
      v-show="pagesWithFilter.includes($route.name) && showFilter"
      @apply="setFilters"
    />

    <RouterView />

    <Footer />
  </div>
</template>
