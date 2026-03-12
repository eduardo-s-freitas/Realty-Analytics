import { ref } from 'vue'

const activeFilters = ref({
  filters: null,
  isCompare: null
});

export function useFilters() {
  const setFilters = (newFilters, newIsCompare) => {
    activeFilters.value.filters = newFilters
    activeFilters.value.isCompare = newIsCompare
  };

  const clearFilters = () => {
    activeFilters.value.filters = null;
  };

  return {
    activeFilters,
    setFilters,
    clearFilters
  };
};
