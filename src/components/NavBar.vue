<script setup>
import { ref, computed } from 'vue';
import Language from './Language.vue';
import Searchbar from './Searchbar.vue';
import { useRoute } from 'vue-router';

const showLanguage = ref(false);
const languageIcon = ref("/header/language-pt.svg");
const route = useRoute();

const showSearchBar = computed(() => {
  const path = route.path;

  return (
    path.startsWith('/compare-cities/') ||
    path.startsWith('/charts/') ||
    path.startsWith('/temporal/') ||
    path.startsWith('/dashboard/') ||
    path.startsWith('/maps/')
  );
});


function changeLanguageIcon(language) {
    languageIcon.value = language === 'pt' ? "/header/language-pt.svg" : "/header/language-en.svg"
};
</script>

<template> 
    <div class="navbar">
        <div class="nav-logo">
            <routerLink to="/" class="home nav-text">
                <img src="/shared/realty-analytics-logo.svg" class="logo"/>
            </routerLink>
        </div>
        <Searchbar v-if="showSearchBar" class="searchbar"/>
        <div class="nav-pages">
            <routerLink to="/" class="home nav-text">Início</routerLink>
            <routerLink to="/about-us" class="about nav-text">Sobre Nós</routerLink>
            <routerLink to="/faqs" class="FAQ nav-text">FAQ</routerLink>
            <routerLink to="/support"class="support nav-text">Suporte</routerLink>
        </div>
        <div @click="showLanguage = !showLanguage" class="language">
            <img :src="languageIcon" class="language-icon"/>
            <Language v-if="showLanguage" class="language-select" @change-language="changeLanguageIcon"/>
        </div>
    </div>
</template>

<style scoped>
    .navbar{
        background-color: var(--secondary-color-background);
        color: var(--primary-color-text);
        height: 80px;
        width: 100%;
        display: flex;
        flex-direction: row;
        position: fixed;
        align-items: center;
        top: 0;
        left: 0;
        z-index: 100;
        font-weight: 600;
        font-size: 20px;
    }

    .logo{
        max-height: 65px;
        width: auto;
        padding-left: 250px;
    }

    .searchbar{
        padding-right: 50px;
    }

    .nav-pages{
        display: flex;
        flex-direction: row;
        gap: 50px;
    }

    .nav-text{
        text-decoration: none;
        color: var(--primary-color-text);
    }

    .nav-text:hover{
        color: var(--accent-color-text);
    }

    .language{
        position: absolute;
        right: 350px;
        display: inline-block;
        
    }

    .language-icon{
        max-height: 64px;
        width: auto;
    }

    .language:hover{
        cursor: pointer;
        border-bottom: 2px solid var(--border-color);
        
    }

    .language-select{
        position: absolute;
        top: 100%;
        right: 0;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
    }

    

</style>