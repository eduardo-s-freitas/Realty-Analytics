<script setup>
import { ref } from "vue";

const faqs = ref([
  {
    question: "O que é a RealtyAnalytics?",
    answer:
      "A RealtyAnalytics é uma plataforma de visualização de dados sobre alojamento local, desenvolvida para analisar o impacto do turismo urbano nas cidades portuguesas e europeias.",
  },
  {
    question: "Como posso fazer login na plataforma?",
    answer:
      "Não é necessário fazer login na nossa plataforma. Basta procurar pelos dados das cidades.",
  },
  {
    question: "De onde vêm os dados apresentados?",
    answer:
      "Os dados são obtidos através da plataforma InsideAirBNB que contém diferentes fontes de informação sobre alojamentos na cidade.",
  },
  {
    question: "Com que frequência os dados são atualizados?",
    answer:
      "Os dados são atualizados mensalmente, refletindo as informações mais recentes disponibilizadas pela InsideAirBNB.",
  },
  {
    question: "Por que é importante esta análise?",
    answer:
      "Esta análise é crucial para compreender o impacto dos arrendamentos de alojamentos na cidade, permitindo entender os aspectos sociais e econômicos que podem influenciar a qualidade de vida dos habitantes e o crescimento econômico da cidade.",
  },
]);
const openFaqs = ref(new Set());

const changeOpenFaqs = (index) => {
  if (openFaqs.value.has(index)) openFaqs.value.delete(index);
  else openFaqs.value.add(index);
};
</script>

<template>
  <main class="faq-page">
    <div class="faq-banner">
      <h1>FAQ</h1>
      <p>
        Encontra respostas sobre os dados, funcionalidades e objetivos desta
        plataforma.
      </p>
    </div>
    <h2>Perguntas Frequentes</h2>
    <div v-for="(faq, index) in faqs" :key="index" class="faq-section">
      <div class="question-item">
        <h3>{{ faq.question }}</h3>
        <img
          @click="changeOpenFaqs(index)"
          :src="
            openFaqs.has(index) ? '/FAQs/minus-icon.svg' : '/FAQs/plus-icon.svg'
          "
          :class="openFaqs.has(index) ? 'minus-icon' : 'plus-icon'"
        />
      </div>
      <transition name="answer-item">
        <div v-show="openFaqs.has(index)" class="answer-item">
          <div class="vertical-bar"></div>
          <p class="answer-text">{{ faq.answer }}</p>
        </div>
      </transition>
    </div>
  </main>
</template>

<style scoped>
.faq-page {
  padding-top: 70px;
  padding-bottom: 350px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  background-color: var(--primary-color-background);
  color: var(--primary-color-text);
}

h2{
  font-size: 36px;  
}

p {
  font-size: 20px;
}

.faq-banner {
  height: 300px;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  margin-bottom: 40px;
  background-image: url("FAQs/FAQs-banner.svg");
}

.faq-banner h1 {
  font-size: 48px;
  margin-bottom: 10px;
}

.faq-banner p {
  font-size: 22px;
  font-family: "Inria Serif", serif;
}

.faq-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.question-item {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  height: 75px;
  width: 1000px;
  background-color: var(--terciary-color-background);
  padding: 10px 50px;
  border-radius: 8px;
}

.question-item h3 {
  font-size: 32px;
  color: var(--primary-color-background);
}

.minus-icon:hover,
.plus-icon:hover {
  cursor: pointer;
}

.minus-icon {
  padding-right: 5px;
}

.answer-item {
  display: flex;
  flex-direction: row;
  justify-content: left;
  align-items: stretch;
  gap: 40px;
  width: 1000px;
  padding: 10px 50px 40px 50px;
}

.answer-item-enter-active{
  transition: opacity 0.7s, max-height 0.7s;
}
ff

.answer-item-leave-active {
  transition: opacity 0.5s, max-height 0.5s;
  overflow: hidden;
}

.answer-item-enter-from,
.answer-item-leave-to {
  opacity: 0;
  max-height: 0;
}

.answer-item-enter-to,
.answer-item-leave-from {
  opacity: 1;
  max-height: 300px; 
}

.vertical-bar {
  width: 6px;
  background: var(--terciary-color-background);
  flex-shrink: 0;
}

.answer-text {
  text-align: left;
}
</style>
