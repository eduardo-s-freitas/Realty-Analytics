<script setup>
import { computed, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { useRoute } from 'vue-router';

const hoverIndex = ref(null);
const route = useRoute();
const cityName = computed(() => route.params.city);
</script>

<template>
  <div class="sidebar">
    <div class="sidebar-item" @mouseenter="hoverIndex = 0" @mouseleave="hoverIndex = null">
      <RouterLink :to="`/dashboard/${cityName}`">
        <img src="/sidebar/sidebar-dashboard-icon.svg" class="sidebar-icon" />
      </RouterLink>
      <span v-if="hoverIndex === 0" class="sidebar-label">Dashboard</span>
    </div>
    <hr class="sidebar-divider" />
    <div class="sidebar-item" @mouseenter="hoverIndex = 1" @mouseleave="hoverIndex = null">
      <RouterLink :to="`/maps/${cityName}`">
        <img src="/sidebar/sidebar-map-icon.svg" class="sidebar-icon" />
      </RouterLink>
      <span v-if="hoverIndex === 1" class="sidebar-label">Mapas</span>
    </div>
    <hr class="sidebar-divider" />
    <div class="sidebar-item" @mouseenter="hoverIndex = 2" @mouseleave="hoverIndex = null">
      <RouterLink :to="`/charts/${cityName}`">
        <img src="/sidebar/sidebar-chart-icon.svg" class="sidebar-icon" />
      </RouterLink>
      <span v-if="hoverIndex === 2" class="sidebar-label">Gráficos</span>
    </div>
    <hr class="sidebar-divider" />
    <div class="sidebar-item" @mouseenter="hoverIndex = 3" @mouseleave="hoverIndex = null">
      <RouterLink :to="`/temporal/${cityName}`">
        <img src="/sidebar/sidebar-temporal-icon.svg" class="sidebar-icon" />
      </RouterLink>
      <span v-if="hoverIndex === 3" class="sidebar-label">Temporal</span>
    </div>
  </div>
</template>

<style>
.sidebar{
    position: fixed;
    top: 128px;
    left: 0;
    z-index: 100;
    width: 64px;
    border-radius: 0 4px 4px 0 ;
    padding: 12px 0;
    background-color: #006E83;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.sidebar-item{
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    position: relative;
}

.sidebar-item:hover{
    opacity: 0.8;
}

.sidebar-icon{
    height: 28px;
}

.sidebar-divider{
    width: 90%;
    border: 1px solid #FFFFFF;
    margin: 8px 0;
}

.sidebar-label {
    position: absolute;
    left: 40px;
    background-color: #006E83;
    color: var(--primary-color-text);
    padding: 5px 10px;
    border-radius: 4px;
    font-size: 14px;
}
</style>
