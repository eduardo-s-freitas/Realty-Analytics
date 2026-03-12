<script setup>
import { defineEmits } from 'vue';

const emit = defineEmits(['change-language']);

function selectLanguage(language) {
    emit('change-language', language)
};
</script>

<template>
    <div class="language-select">
        <div @click="selectLanguage('pt')" class="option">PT</div>
        <hr class="language-divider"></hr>
        <div @click="selectLanguage('en')" class="option">EN</div>
    </div>
</template>

<style scoped>
    .language-select{
        height: 74px;
        width: 100%;
        background-color: var(--primary-color-background);
        color: var(--primary-color-text);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        border-top: 2px solid var(--border-color);
    }

    .option{
        font-size: 14px;
        width: 100%;
        text-align: center;
    }

    .language-divider {
        width: 80%;
        height: 1px;
        background-color: white;
        border: none;
    }

    .option:hover{
        cursor: pointer;
        color: var(--accent-color-text);
    }

</style>