<script>
</script>

<template>
    <main class="explore-page">
        <div class="explore-banner"></div>
        <h1 class ="explore-title">Todas as cidades disponíveis</h1>
        <div class="explore-content">
            <div class="continents-column">
                <div class="countries-list north-america">
                    <p class="continent-title">América do Norte</p>
                    <hr class="continent-divider">
                    <div class="country-content">
                        <p class="country-name">Canadá</p>
                        <div class="cities-list">
                            <div class="city">
                                <p class="city-name">Toronto</p>
                                <p class="city-state">Ontario</p>
                            </div>
                            <div class="city">
                                <p class="city-name">Montreal</p>
                                <p class="city-state">Quebec</p>
                            </div>
                            <div class="city">
                                <p class="city-name">Ottawa</p>
                                <p class="city-state">Ontario</p>
                            </div>
                        </div>
                    </div>
                    <div class="country-content">
                        <p class="country-name">EUA</p>
                        <div class="cities-list">
                            <div class="city">
                                <p class="city-name">Los Angeles</p>
                                <p class="city-state">California</p>
                            </div>
                            <div class="city">
                                <routerLink to="/dashboard/nova-york" class="city-selection">Nova York</routerLink>
                                <p class="city-state">Nova York</p>
                            </div>
                            <div class="city">
                                <p class="city-name">Seattle</p>
                                <p class="city-state">Washington</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="countries-list south-america">
                    <p class="continent-title">América do Sul</p>
                    <hr class="continent-divider">                
                    <div class="country-content">
                        <p class="country-name">Argentina</p>
                        <div class="cities-list">
                            <div class="city">
                                <p class="city-name">Buenos Aires</p>
                                <p class="city-state">Buenos Aires</p>
                            </div>
                        </div>
                    </div>
                    <div class="country-content">
                        <p class="country-name">Brasil</p>
                        <div class="cities-list">
                            <div class="city">
                                <p class="city-name">Brasilia</p>
                                <p class="city-state">Distrito Federal</p>
                            </div>
                            <div class="city">
                                <p class="city-name">São Paulo</p>
                                <p class="city-state">São Paulo</p>
                            </div>
                            <div class="city">
                                <p class="city-name">Rio de Janeiro</p>
                                <p class="city-state">Rio de Janeiro</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="continents-column">
                <div class="countries-list africa">
                    <p class="continent-title">África</p>
                    <hr class="continent-divider">                
                    <div class="country-content">
                        <p class="country-name">África do Sul</p>
                        <div class="cities-list">
                            <div class="city">
                                <p class="city-name">Cidade do Cabo</p>
                                <p class="city-state">Cabo Ocidental</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="countries-list asia">
                    <p class="continent-title">Ásia - Pacífico</p>
                    <hr class="continent-divider">                
                    <div class="country-content">
                        <p class="country-name">Austrália</p>
                        <div class="cities-list">
                            <div class="city">
                                <p class="city-name">Barossa Valley</p>
                                <p class="city-state">Sul da Austrália</p>
                            </div>
                            <div class="city">
                                <p class="city-name">Brisbane</p>
                                <p class="city-state">Queensland</p>
                            </div>
                            <div class="city">
                                <p class="city-name">Sydney</p>
                                <p class="city-state">Nova Gales do Sul</p>
                            </div>
                            <div class="city">
                                <p class="city-name">Tasmania</p>
                                <p class="city-state">Tasmania</p>
                            </div>
                        </div>
                    </div>
                    <div class="country-content">
                        <p class="country-name">China</p>
                        <div class="cities-list">
                            <div class="city">
                                <p class="city-name">Beijing</p>
                                <p class="city-state">Beijing</p>
                            </div>
                            <div class="city">
                                <p class="city-name">Hong Kong</p>
                                <p class="city-state">Hong Kong</p>
                            </div>
                            <div class="city">
                                <p class="city-name">Shangai</p>
                                <p class="city-state">Shangai</p>
                            </div>
                        </div>
                    </div>
                    <div class="country-content">
                        <p class="country-name">Japão</p>
                        <div class="cities-list">
                            <div class="city">
                                <p class="city-name">Tóquio</p>
                                <p class="city-state">Tóquio</p>
                            </div>
                        </div>
                    </div>
                    <div class="country-content">
                        <p class="country-name">Taiwan</p>
                        <div class="cities-list">
                            <div class="city">
                                <p class="city-name">Taipei</p>
                                <p class="city-state">Norte do Taiwan</p>
                            </div>
                        </div>
                    </div>
                    <div class="country-content">
                        <p class="country-name">Tailândia</p>
                        <div class="cities-list">
                            <div class="city">
                                <p class="city-name">Bangkok</p>
                                <p class="city-state">Centro da Tailândia</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="continents-column">
                <div class="countries-list europe">
                    <p class="continent-title">Europa</p>
                    <hr class="continent-divider">                
                    <div class="country-content">
                        <p class="country-name">Alemanha</p>
                        <div class="cities-list">
                            <div class="city">
                                <p class="city-name">Berlim</p>
                                <p class="city-state">Berlim</p>
                            </div>
                            <div class="city">
                                <p class="city-name">Munique</p>
                                <p class="city-state">Baviera</p>
                            </div>
                        </div>
                    </div>
                    <div class="country-content">
                        <p class="country-name">Espanha</p>
                        <div class="cities-list">
                            <div class="city">
                                <p class="city-name">Barcelona</p>
                                <p class="city-state">Catalunha</p>
                            </div>
                            <div class="city">
                                <routerLink to="/dashboard/madrid" class="city-selection">Madrid</routerLink>
                                <p class="city-state">Madrid</p>
                            </div>
                        </div>
                    </div>
                    <div class="country-content">
                        <p class="country-name">Reino Unido</p>
                        <div class="cities-list">
                            <div class="city">
                                <p class="city-name">Edimburgo</p>
                                <p class="city-state">Lothian</p>
                            </div>
                            <div class="city">
                                <routerLink to="/dashboard/londres" class="city-selection">Londres</routerLink>
                                <p class="city-state">Londres</p>
                            </div>
                        </div>
                    </div>
                    <div class="country-content">
                        <p class="country-name">Portugal</p>
                        <div class="cities-list">
                            <div class="city">
                                <routerLink to="/dashboard/lisboa" class="city-selection">Lisboa</routerLink>
                                <p class="city-state">Lisboa</p>
                            </div>
                            <div class="city">
                                <routerLink to="/dashboard/porto" class="city-selection">Porto</routerLink>
                                <p class="city-state">Porto</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
</template>

<style scoped>

.explore-page {
  padding-top: 70px;
  padding-bottom: 350px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  background-color: var(--primary-color-background);
  color: var(--primary-color-text);
}

.explore-banner {
  height: 300px;
  width: 100%;
  margin-bottom: 40px;
  background-image: url("/explore-cities/explore-cities-banner.svg");
}

.explore-title {
  font-size: 48px;
  margin-bottom: 40px;
  color: var(--primary-color-text);
}

.continent-title {
  font-size: 24px;
  color: var(--primary-color-text);
  font-weight: 600;
  margin-bottom: 0;
}

.continent-divider {
  border: 1px solid rgb(175, 175, 175);
  margin: 0;
}

.explore-content{
  display: flex;
  flex-direction: row;
  gap: 40px;
}

.continents-column {
  display: flex;
  flex-direction: column;
  width: 275px;
  gap: 40px;
}

.countries-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.country-name {
    font-size: 22px;
    color: #00C1FF;
    text-decoration: underline;
    margin: 10px 0;
}

.cities-list {
  display: grid;
  grid-template-columns: auto 1fr;
  column-gap: 16px;
}

.city {
  display: contents;
}

.city-name,
.city-state,
.city-selection {
  margin-bottom: 8px;
  margin-top: 8px;
}

.city-selection {
  color: var(--primary-color-text);
  text-decoration: none;
  cursor: pointer;
}

.city-selection:hover {
  color: var(--accent-color-text);
}

.city-selection:active {
  color: var(--border-color);
}

.city-state {
  color: rgb(189, 189, 189);
}

</style>