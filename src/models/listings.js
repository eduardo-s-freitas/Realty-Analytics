import { ref } from "vue";
import { fetchListings } from "./utils";

export function useListingsMetrics() {
  const allListings = ref([]);
  const allListingsSecondary = ref([]);
  const filteredListings = ref([]);
  const filteredListingsSecondary = ref([]);
  const totalListagens = ref(0);
  const precoMedio = ref(0);
  const zonaMaisListagens = ref("—");
  const taxaOcupacao = ref(0);
  const totalRegularizacoes = ref(0);
  const acumulaNrPropriedades = ref({});
  const acumulaMinimumNights = ref([0, 0, 0, 0, 0]); // [1, 2-3, 4-5, 6-7, 8+]
  const acumulaIntervaloPreco = ref([0, 0, 0, 0, 0, 0, 0, 0, 0]); // [0-30, 30-60, 60-90, 90-120, 120-150, 150-180, 180-210, 210-240, 240-270, 270-300, 300+]
  const acumulaIntervaloPrecoSecondary = ref([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
  const acumulaDisponibilidade = ref([0, 0, 0, 0]); // [0-65, 65-100, 100-180, 181-365]
  const acumulaReviews = ref([0, 0, 0, 0, 0]); //[0-100, 100-200, 200-300, 300-400, 400+]
  const acumulaLastReview = ref({
    labels: [],
    values: [],
  });
  const acumulaReviews6M = ref([0, 0]); // [com review, sem review]
  const listingsCoordinates = ref([]);
  const totalListagensSecondary = ref(0);
  const precoMedioSecondary = ref(0);
  const taxaOcupacaoSecondary = ref(0);
  const acumulaConcelhos = ref({});

  const formatarNome = (texto) => {
    if (!texto) return "";

    return texto
      .toLowerCase()
      .split(" ")
      .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
      .join(" ");
  };

  const calcularMetricas = (dados) => {
    totalListagens.value = dados.length;

    const somaPrecos = dados.reduce(
      (total, item) => total + Number(item.price || 0),
      0
    );

    precoMedio.value =
      totalListagens.value > 0
        ? Math.round(somaPrecos / totalListagens.value)
        : 0;

    if (precoMedio.value === 0) {
      precoMedio.value = "—";
    }

    const contagemZonas = {};
    dados.forEach((item) => {
      if (!item.neighbourhood_group) return;
      contagemZonas[item.neighbourhood_group] =
        (contagemZonas[item.neighbourhood_group] || 0) + 1;
    });

    acumulaConcelhos.value = contagemZonas;

    let maxZona = "";
    let maxTotal = 0;
    Object.entries(contagemZonas).forEach(([zona, total]) => {
      if (total > maxTotal) {
        maxTotal = total;
        maxZona = zona;
      }
    });

    zonaMaisListagens.value = formatarNome(maxZona);
    if (maxZona === "")
      zonaMaisListagens.value = "—";

    const somaDisponibilidade = dados.reduce(
      (total, item) => total + (item.availability_365 ?? 0),
      0
    );

    const mediaDisponibilidade =
      totalListagens.value > 0 ? somaDisponibilidade / totalListagens.value : 0;

    taxaOcupacao.value = Math.round((1 - mediaDisponibilidade / 365) * 100);

    totalRegularizacoes.value = dados.reduce(
      (total, item) => total + (item.license ? 1 : 0),
      0
    );

    const contagemPropriedades = {};
    dados.forEach((item) => {
      if (!item.room_type) 
        return;
      if (contagemPropriedades[item.room_type])
        contagemPropriedades[item.room_type]++;
      else 
        contagemPropriedades[item.room_type] = 1;
    });
    acumulaNrPropriedades.value = contagemPropriedades;

    const nightsCount = [0, 0, 0, 0, 0];
    dados.forEach((item) => {
      const n = Number(item.minimum_nights) || 0;
      if (n === 1) nightsCount[0]++;
      else if (n === 2 || n === 3) nightsCount[1]++;
      else if (n === 4 || n === 5) nightsCount[2]++;
      else if (n === 6 || n === 7) nightsCount[3]++;
      else if (n >= 8) nightsCount[4]++;
    });
    acumulaMinimumNights.value = nightsCount;

    const priceCount = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    dados.forEach((item) => {
      const p = Number(item.price) || 0;

      if (p <= 30) priceCount[0]++;
      else if (p <= 60) priceCount[1]++;
      else if (p <= 90) priceCount[2]++;
      else if (p <= 120) priceCount[3]++;
      else if (p <= 150) priceCount[4]++;
      else if (p <= 180) priceCount[5]++;
      else if (p <= 210) priceCount[6]++;
      else if (p <= 240) priceCount[7]++;
      else if (p <= 270) priceCount[8]++;
      else if (p <= 300) priceCount[9]++;
      else priceCount[10]++;
    });

    acumulaIntervaloPreco.value = priceCount;

    const disponibilidadeCount = [0, 0, 0, 0];
    dados.forEach((item) => {
      const n = Number(item.availability_365) || 0;
      if (n <= 65) disponibilidadeCount[0]++;
      else if (n <= 100) disponibilidadeCount[1]++;
      else if (n <= 180) disponibilidadeCount[2]++;
      else disponibilidadeCount[3]++;
    });
    acumulaDisponibilidade.value = disponibilidadeCount;

    const reviewsCount = [0, 0, 0, 0, 0];
    dados.forEach((item) => {
      const n = Number(item.number_of_reviews) || 0;
      if (n <= 100) reviewsCount[0]++;
      else if (n <= 200) reviewsCount[1]++;
      else if (n <= 30) reviewsCount[2]++;
      else if (n <= 400) reviewsCount[3]++;
      else reviewsCount[4]++;
    });
    acumulaReviews.value = reviewsCount;

    const reviewsPorMes = {};

    dados.forEach((item) => {
      if (!item.last_review) return;

      const [ano, mes] = item.last_review.split("-");
      const trimestre = Math.ceil(Number(mes) / 3);
      const key = `${ano}-T${trimestre}`;

      reviewsPorMes[key] = (reviewsPorMes[key] || 0) + 1;
    });

    const intervalosOrdenados = Object.keys(reviewsPorMes).sort();

    acumulaLastReview.value = {
      labels: intervalosOrdenados,
      values: intervalosOrdenados.map((k) => reviewsPorMes[k]),
    };

    const hoje = new Date();
    const seisMesesAtras = new Date();
    seisMesesAtras.setMonth(hoje.getMonth() - 6);

    const reviews6MCount = [0, 0];
    dados.forEach((item) => {
      if (!item.last_review) {
        reviews6MCount[1]++;
        return;
      }

      const dataReview = new Date(item.last_review);

      if (dataReview > seisMesesAtras) 
        reviews6MCount[0]++;
      else 
        reviews6MCount[1]++;
    });

    acumulaReviews6M.value = reviews6MCount;

    listingsCoordinates.value = dados
      .filter((item) => item.latitude && item.longitude)
      .map((item) => ({
        lat: Number(item.latitude),
        lng: Number(item.longitude),
        title: item.name,
        host: item.host_name,
        price: item.price ?? "indisponível",
      }));
  };

  const calcularMetricasCompare = (dados) => {
    totalListagensSecondary.value = dados.length;

    const somaPrecos = dados.reduce((t, i) => t + Number(i.price || 0), 0);
    precoMedioSecondary.value = dados.length
      ? Math.round(somaPrecos / dados.length)
      : 0;

    const somaDisponibilidade = dados.reduce(
      (t, i) => t + (i.availability_365 ?? 0),
      0
    );
    const mediaDisponibilidade = dados.length
      ? somaDisponibilidade / dados.length
      : 0;
    taxaOcupacaoSecondary.value = Math.round(
      (1 - mediaDisponibilidade / 365) * 100
    );

    const priceCount = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

    dados.forEach((item) => {
      const p = Number(item.price) || 0;
      if (p <= 30) priceCount[0]++;
      else if (p <= 60) priceCount[1]++;
      else if (p <= 90) priceCount[2]++;
      else if (p <= 120) priceCount[3]++;
      else if (p <= 150) priceCount[4]++;
      else if (p <= 180) priceCount[5]++;
      else if (p <= 210) priceCount[6]++;
      else if (p <= 240) priceCount[7]++;
      else if (p <= 270) priceCount[8]++;
      else if (p <= 300) priceCount[9]++;
      else priceCount[10]++;
    });

    acumulaIntervaloPrecoSecondary.value = priceCount;
  };

  const carregarListagens = async (cidade = "porto") => {
    const data = await fetchListings(cidade);
    allListings.value = data;
    aplicarFiltros(null, false);
  };

  const carregarListagensCompare = async (city1, city2) => {
    const data1 = await fetchListings(city1);
    const data2 = await fetchListings(city2);
    allListings.value = data1;
    allListingsSecondary.value = data2;
    aplicarFiltros(null, true);
  };

  const aplicarFiltros = (filters, isCompare) => {
    const exceptionLondres =
      filters?.locations?.primaryMunicipalities?.includes("Londres");

    if (!filters || exceptionLondres) {
      filteredListings.value = allListings.value;
      calcularMetricas(allListings.value);
      if (isCompare) {
        filteredListingsSecondary.value = allListingsSecondary.value;
        calcularMetricasCompare(allListingsSecondary.value);
      }
      return;
    }

    const cidadesSelecionadosPrimary =
      filters.locations.primaryMunicipalities || [];
    const zonasSelecionadasPrimary =
      filters.locations.primaryNeighbourhoods || [];

    const cidadesSelecionadosSecondary =
      filters.locations.secondaryMunicipalities || [];
    const zonasSelecionadasSecondary =
      filters.locations.secondaryNeighbourhoods || [];

    const resultadoPrimary = filtrarDados(
      allListings.value,
      filters,
      cidadesSelecionadosPrimary,
      zonasSelecionadasPrimary
    );
    const resultadoSecondary = filtrarDados(
      allListingsSecondary.value,
      filters,
      cidadesSelecionadosSecondary,
      zonasSelecionadasSecondary
    );

    filteredListings.value = resultadoPrimary;
    calcularMetricas(resultadoPrimary);

    filteredListingsSecondary.value = resultadoSecondary;
    calcularMetricasCompare(resultadoSecondary);
  };

  const filtrarDados = (
    dados,
    filters,
    cidadesSelecionados,
    zonasSelecionadas
  ) => {
    let resultado = [];

    const temcidade = cidadesSelecionados.length > 0;
    const temZona = zonasSelecionadas.length > 0;

    if (!temcidade && !temZona) {
      resultado = [...dados];
    } else {
      if (temcidade)
        resultado.push(
          ...dados.filter((item) =>
            cidadesSelecionados.includes(item.neighbourhood_group)
          )
        );

      if (temZona)
        resultado.push(
          ...dados.filter((item) =>
            zonasSelecionadas.includes(item.neighbourhood)
          )
        );
    }

    if (filters.price?.min !== null) {
      resultado = resultado.filter(
        (item) => Number(item.price) >= filters.price.min
      );
    }

    if (filters.price?.max !== null) {
      resultado = resultado.filter(
        (item) => Number(item.price) <= filters.price.max
      );
    }
    const propriedadesAtivas = Object.keys(filters.properties).filter(
      (k) => filters.properties[k]
    );

    if (propriedadesAtivas.length) {
      resultado = resultado.filter((item) =>
        propriedadesAtivas.includes(item.room_type)
      );
    }

    return resultado;
  };

  const exportarJSON = (nome = "resultados.json") => {
    const blob = new Blob([JSON.stringify(filteredListings.value, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = nome;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportarCSV = (nome = "resultados.csv") => {
    if (!filteredListings.value.length) return;

    const headers = Object.keys(filteredListings.value[0]);

    const linhas = filteredListings.value.map((item) =>
      headers.map((h) => `"${item[h] ?? ""}"`).join(",")
    );

    const csv = [headers.join(","), ...linhas].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = nome;
    a.click();
    URL.revokeObjectURL(url);
  };

  return {
    allListings,
    filteredListings,
    filteredListingsSecondary,
    totalListagens,
    precoMedio,
    zonaMaisListagens,
    taxaOcupacao,
    totalRegularizacoes,
    acumulaNrPropriedades,
    acumulaMinimumNights,
    acumulaIntervaloPreco,
    acumulaDisponibilidade,
    acumulaReviews,
    acumulaConcelhos,
    acumulaLastReview,
    acumulaReviews6M,
    listingsCoordinates,
    totalListagensSecondary,
    precoMedioSecondary,
    taxaOcupacaoSecondary,
    acumulaIntervaloPrecoSecondary,
    exportarJSON,
    exportarCSV,
    carregarListagens,
    carregarListagensCompare,
    aplicarFiltros,
  };
}
