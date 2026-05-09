<script setup lang="ts">
    
</script>

<template>
    <main class="container">
        <div class="convertidor">
            <div class="convertidor__modes">
                <div class="convertidor__mode-info">
                    <div class="convertidor__mode-type">BINARY</div>
                    <svg class="convertidor__icon">
                        <use href="../assets/icons.svg#arrowRight"></use>
                    </svg>
                    <div class="convertidor__mode-type">DECIMAL</div>
                </div>

                <div class="convertidor__mode-button">
                    <svg class="convertidor__icon">
                        <use href="../assets/icons.svg#arrowMode"></use>
                    </svg>
                    <span>Mode</span>
                </div>
            </div>

            <div class="convertidor__input">
                <label>Introducir binario</label>
                <div class="convertidor__input-number">
                    <input type="number">
                    <svg class="convertidor__icon">
                        <use href="../assets/icons.svg#eraser"></use>
                    </svg>
                </div>
            </div>

            <svg class="convertidor__separator">
                <use href="../assets/icons.svg#arrowsDown"></use>
            </svg>

            <div class="convertidor__result">
                <label for="">Resultado Decimal</label>
                <div class="convertirdor__result-view">
                    <div class="convertidor__result-values">
                        <p>90</p>
                        <p>VALOR ENTERO</p>
                    </div>
                    <button type="button" class="convertidor__copy-button">
                        <svg class="convertidor__icon">
                            <use href="../assets/icons.svg#copy"></use>
                        </svg>
                        <span>copy</span>
                    </button>
                </div>
            </div>
        </div>
    </main>
</template>

<style scoped>
    
</style>
