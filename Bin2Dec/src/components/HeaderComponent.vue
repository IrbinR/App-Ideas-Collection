<script setup lang="ts">
    import myIcons from '../assets/icons.svg?url'
    import {useBinaryConverterStore} from '../store/BinaryConverter.ts'
    import {computed} from 'vue'
    
    const useBinaryConverter = useBinaryConverterStore();
    const changeMode = () => {
        useBinaryConverter.isDark = !useBinaryConverter.isDark;
    };

    const iconMode = computed(() => {
        return `${myIcons}#${useBinaryConverter.isDark ? 'moon' : 'sun'}`
    });

</script>

<template>
    <nav :class="['nav', {'nav--light': useBinaryConverter.isDark}]">
        <span>Binary Converter</span>
        <svg class="nav__icon" @click="changeMode">
            <!-- <use href="../assets/icons.svg#moon"></use> -->
            <use :href="iconMode"></use>
        </svg>
    </nav>
</template>

<style scoped>
    .nav {
        display: flex;
        /* height: 3.5rem; */
        align-items: center;
        justify-content: space-between;
        padding: 1.5rem;
        background-color: var(--neutral);
        box-shadow: 0 1px 10px 1px var(--secondary);
        color: var(--primary);
        font-weight: bold;
    }

    .nav--light {
        background-color: var(--neutral-light);
        color: var(--primary-button-light);
    }

    .nav__icon {
        width: 1.5rem;
        height: 1.5rem;
        cursor: pointer;
    }

</style>
