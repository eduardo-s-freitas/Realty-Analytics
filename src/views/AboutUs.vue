<script>
</script>

<template>
  <main class="about-page">
    <div class="about-banner">
      <h1>Sobre nós</h1>
      <p>Home / About</p>
    </div>

    <div class="our-history">
      <div class="history-text">
        <h2>A nossa História</h2>
        <p>
          A Realty Analytics foi fundada em 2025 por três jovens empreendedores com o objetivo de democratizar o acesso a dados de AirBNB.
        </p>
        <p>
          Inspirados pela necessidade de informações claras e acessíveis sobre arrendamentos, combinamos tecnologia e análise de dados para disponibilizar estatísticas personalizadas sobre o impacto do AirBNB em zonas residenciais no mundo.
        </p>
      </div>
      <div class="history-image">
        <img src="/about-us/our-story-image.svg" alt="A nossa História">
      </div>
    </div>

    <div class="our-mission">
      <div class="mission-image">
        <img src="/about-us/our-mission-image.svg" alt="Qual é a nossa missão?">
      </div>
      <div class="mission-text">
        <h2>Qual é a nossa missão?</h2>
        <p>
          Capacitar pessoas e comunidades com dados precisos e atualizados sobre o mercado AirBNB.
        </p>
        <p>
          Acreditamos que informações transparentes sobre preços, tendências e disponibilidade de imóveis ajudam os indivíduos a ter um melhor conhecimento sobre os impactos tanto negativos como positivos desse mercado em constante crescimento.
        </p>
      </div>
    </div>
  </main>
</template>

<style scoped>
    .about-page {
        padding-top: 70px;
        padding-bottom: 260px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 160px;
        background-color: var(--primary-color-background);
        color: var(--primary-color-text);
    }

    .about-banner {
        height: 300px;
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        text-align: center;
        margin-bottom: 40px;
        background-image: url("about-us/about-us-banner.svg");
    }

    .about-banner h1 {
        font-size: 48px;
        margin-bottom: 10px;
    }

    .about-banner p {
        font-size: 20px;
        font-family: 'Inria Serif', serif;
    }

    .our-history,
    .our-mission {
        width: 1222px;
        height: 507px;
        display: flex;
        flex-direction: row;
        gap: 40px;
    }

    .history-text,
    .mission-text {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        padding: 40px 60px;
    
    }

    .our-history h2,
    .our-mission h2 {
        font-size: 36px;
        font-weight: 500;
        color: var(--accent-color-text);
    }

    
    .our-history p,
    .our-mission p {
        font-size: 22px;
    }


    .our-history {
        background-color: var(--secondary-color-background);
    }

    .our-mission {
        background-color: #002C3B;
    }
</style>
