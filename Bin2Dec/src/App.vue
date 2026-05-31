<script setup lang="ts">
    import HeadComponent from "./components/HeaderComponent.vue"
    import MainComponent from "./components/MainComponent.vue"
</script>

<template>
    <div class="app-container">
        <HeadComponent/>
        <MainComponent/>
    </div>
</template>

<style scoped>
    .app-container {
        display: flex;
        flex-direction: column;
        min-height: 100dvh;
    }
</style>
