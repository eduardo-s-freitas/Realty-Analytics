<script setup>
import { ref } from 'vue'

const selectedRating = ref(0);

const hoverRating = ref(0);

const nome = ref("");
const apelido = ref("");
const email = ref("");
const telefone = ref("");
const mensagem = ref("");

const feedbackMessage = ref("");
const isError = ref(false);


const setRating = (n) => {
  selectedRating.value = n;
};

const setHover = (n) => {
  hoverRating.value = n;
};

const resetHover = () => {
  hoverRating.value = 0;
};

const enviarFormulario = () => {
  if (
    nome.value.trim() === "" ||
    apelido.value.trim() === "" ||
    email.value.trim() === "" ||
    telefone.value.trim() === "" ||
    mensagem.value.trim() === ""
  ) {
    feedbackMessage.value = "Por favor, preencha todos os campos.";
    isError.value = true;
    setTimeout(() => feedbackMessage.value = "", 5000);
    return;
  }

  feedbackMessage.value = "A sua mensagem foi enviada com sucesso! Iremos responder em breve.";
  isError.value = false;
  setTimeout(() => feedbackMessage.value = "", 5000);
  resetForm();
};

const resetForm = () => {
  nome.value = "";
  apelido.value = "";
  email.value = "";
  telefone.value = ""; 
  mensagem.value = "";
};
</script>

<template>
  <main class="support-page">
    <div class="support-banner">
      <h1>Contactos</h1>
      <p>Home / Support</p>
    </div>

    <div class="content-forms">
      <div class="contact-content">
        <h2 class="content-title">Envie-nos uma mensagem</h2>
        <p class="content-text">
            Pode utilizar o formulário ao lado direito para submeter alguma ideia 
            ou transmitir alguma experiência que tenha tido no nosso website, caso pretenda um suporte diferente, 
            abaixo estão as informações de contacto da Realty Analytics
        </p>
        <hr class="contact-content-divider">
        <div class="contact-info">
            <div class="phone-info info">
            <img src="/support/phone-circle-icon.svg" class="phone-icon">
            <div class="phone-info-text info-text">
                <h3 >Telefone</h3>
                <p>(+351) 932 183 183</p>
            </div>
            </div>
            <div class="email-info info">
            <img src="/support/email-circle-icon.svg" class="email-icon">
            <div class="email-info-text info-text">
                <h3 >E-mail</h3>
                <p>support@realtyanalytics.com</p>
            </div>
            </div>
            <div class="location-info info">
            <img src="/support/location-circle-icon.svg" class="location-icon">
            <div class="location-info-text info-text">
                <h3 >A nossa localização</h3>
                <p>R. da Universidade, 4710 057 Braga</p>
            </div>
            </div>
        </div>
        <div class="rating">
            <h2>Avalie-nos</h2>
            <div class="rating-circles">
              <span class="rating-circle" v-for="n in 10" :key="n"
              @mouseover="setHover(n)" @mouseleave="resetHover" @click="setRating(n)"
              :style="{ backgroundColor: hoverRating >= n || (!hoverRating && selectedRating >= n) ? '#004054' : 'white',
              color: (hoverRating >= n || (!hoverRating && selectedRating >= n)) ? 'white' : '#004054'}">{{ n }}</span>
            </div>
        </div>
      </div>
      <div class="contact-forms">  
        <h2 class="forms-title">Formulário</h2>
        <div class="forms-name forms-div">
          <img src="/support/identity-square-icon.svg" class="identity-icon">
          <input type="text" placeholder="Nome" class="input-text" v-model="nome"/>
        </div>
        <div class="forms-apelido forms-div">
          <img src="/support/identity-square-icon.svg" class="identity-icon">
          <input type="text" placeholder="Apelido" class="input-text" v-model="apelido"/>
        </div>
        <div class="forms-email forms-div">
          <img src="/support/email-square-icon.svg" class="email-icon">
          <input type="email" placeholder="Email" class="input-text" v-model="email"/>
        </div>
        <div class="forms-phone forms-div">
          <img src="/support/phone-square-icon.svg" class="phone-icon">
          <input type="text" placeholder="Número de Telefone" class="input-text" v-model="telefone"/>
        </div>
        <div class="forms-message forms-div">
          <img src="/support/message-square-icon.svg" class="message-icon">
          <textarea placeholder="Mensagem" class="input-text message-input" v-model="mensagem"></textarea>
        </div>
        <button class="send-message"
        @click="enviarFormulario">
        Enviar
        </button>
        <p class="feedback-message" 
        v-if="feedbackMessage"
        :style="{ backgroundColor: isError ? 'rgb(228, 123, 123)' : 'rgb(121, 214, 121)'}">
          {{ feedbackMessage }}
        </p>
      </div>

    </div>
  </main>
</template>

<style scoped>

.support-page {
  padding-top: 70px;
  padding-bottom: 350px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: var(--primary-color-background);
  color: var(--primary-color-text);
}

.support-banner {
  height: 300px;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  margin-bottom: 40px;
  background-image: url("support/support-banner.svg");
  margin-bottom: 100px;
}

.support-banner h1 {
  font-size: 48px;
  margin-bottom: 10px;
}

.support-banner p {
  font-size: 20px;
  font-family: "Inria Serif", serif;
}

.content-forms{
  background-color: var(--secondary-color-background);
  display: flex;
  flex-direction: row;
  height: 714px;
  width: 1225px;
  padding: 80px;
  gap: 120px;
}

.contact-content{
  flex: 1;
  display: flex;
  flex-direction: column;
}

.content-title {
  font-size: 36px;
}

.content-text {
  color: #BAEEFF;
  font-size: 18px;
  margin-bottom: 40px;
}

.contact-content-divider{
  border: 1px solid #004054;
  margin: 0 20px;
  margin-bottom: 40px;
}

.info {
  display: flex;
  flex-direction: row;
  gap: 20px;
  padding-bottom: 20px;
}

.info-text h3,
.info-text p{
  font-size: 20px;
  margin: 10px;
}

.rating-circles{
  display: flex;
  flex-direction: row;
  gap: 2px;
  margin-top: 30px;
}

.rating-circle{
  display: flex;
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: white;
  color: var(--primary-color-background);
  font-weight: 600;
  cursor: pointer;
}


.contact-forms{
  flex: 1;
  display: flex;
  flex-direction: column;
}

.forms-title {
  font-size: 36px;
  padding-bottom: 30px;
}

.forms-div {
  background-color: var(--primary-color-background);
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  margin-bottom: 15px;
}

.input-text {
  background-color: var(--primary-color-background);
  border: none;
  padding: 5px;
  width: 100%;
  color: var(--primary-color-text);
  font-weight: 600;
  font-size: 20px;
  resize: none;
  box-sizing: border-box;
}

.input-text::placeholder {
  color: #027092;
  font-weight: 400;
}

.input-text:focus {
  outline: none;
}

.message-input {
  height: 100%;
}

.send-message {
  background-color: var(--border-color);
  border: 1px solid var(--primary-color-background);
  color: var(--primary-color-background);
  border-radius: 12px;
  padding: 10px 20px;
  font-size: 20px;
  font-weight: 600;
  align-self: flex-end;
  cursor: pointer;
  transition: all 0.15s ease-in-out; 
  transform: translateY(0);
}

.send-message:hover {
  background-color: white;
  color: var(--border-color);
}

.feedback-message{
  position: fixed;
  top: 400px;
  left: 50%;
  transform: translateX(-50%);
  color: var(--primary-color-text);
  text-align: center;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 20px; 
  z-index: 1000;
}


</style>