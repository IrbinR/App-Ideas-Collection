<script setup lang="ts">
    import {ref} from 'vue'
    import {useBinaryConverterStore} from '../store/BinaryConverter'

    const useBinaryConverter = useBinaryConverterStore();
    const translate = ref<boolean>(false)
    const inputValue = ref<number>();

    const activeTranslate = () => {
        translate.value = !translate.value
    }

    const eraser = () => {
        inputValue.value = undefined;
    }

    const conversor = () => {
        let value = inputValue.value ?? '';
        if (value !== '') {
            if (!translate.value) {
                const binaryStr = value.toString();
                let binaryLength = binaryStr.length;
                const rpt = binaryStr.split('').reduce((acu, num) => {
                    binaryLength--;
                    return acu + parseInt(num)*2**binaryLength;
                }, 0);
                console.log(rpt);
            } else {
                let numberDecimal = Number(value);
                const binario: Number[] = [];
                while (numberDecimal !== 0) {
                      binario.unshift(numberDecimal % 2);
                      numberDecimal = Math.floor(numberDecimal / 2);
                }
                const rpt = binario.join('');
                console.log(rpt);
            }
        }
    }

    
</script>

<template>
    <main :class="['container', {'container-light': useBinaryConverter.isDark}]">
        <div class="convertidor">
            <div class="convertidor__modes">
                <div class="convertidor__mode-info">
                    <div :class="['convertidor__mode-type', {'convertidor-translate-binary': translate}]">BINARY</div>
                    <svg :class="['convertidor__icon', {'convertidor-translate-icon': translate}]">
                        <use href="../assets/icons.svg#arrowRight"></use>
                    </svg>
                    <div :class="['convertidor__mode-type', {'convertidor-translate-decimal': translate}]">DECIMAL</div>
                </div>

                <div class="convertidor__mode-button" @click="activeTranslate">
                    <svg class="convertidor__icon">
                        <use href="../assets/icons.svg#arrowMode"></use>
                    </svg>
                    <span>Mode</span>
                </div>
            </div>

            <div class="convertidor__input">
                <label>Introducir binario</label>
                <div class="convertidor__input-number">
                    <input type="number" placeholder="0101101" v-model="inputValue" @input="conversor">
                    <svg class="convertidor__icon" @click="eraser">
                        <use href="../assets/icons.svg#eraser"></use>
                    </svg>
                </div>
            </div>

            <div class="convertidor__arrowDown">
                <span class="convertidor-wraper">
                    <svg class="convertidor__icon">
                        <use href="../assets/icons.svg#arrowsDown"></use>
                    </svg>
                </span>
            </div>

            <div class="convertidor__result">
                <label for="">Resultado Decimal</label>
                <div class="convertidor__result-view">
                    <div class="convertidor__result-values">
                        <p>90</p>
                        <p>VALOR ENTERO</p>
                    </div>
                    <div class="convertidor-wrapper-copy">
                        <button type="button" class="convertidor__copy-button">
                            <svg class="convertidor__icon">
                                <use href="../assets/icons.svg#copy"></use>
                            </svg>
                            <span>Copy</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </main>
</template>

<style scoped>
    .container,
    .convertidor,
    .convertidor__modes,
    .convertidor__mode-info,
    .convertidor__mode-button,
    .convertidor__input,
    .convertidor__input-number,
    .convertidor__arrowDown,
    .convertidor__arrowDown .convertidor-wraper,
    .convertidor__result,
    .convertidor__result-view,
    .convertidor__copy-button {
        display: flex;
    }

    .convertidor,
    .convertidor__input,
    .convertidor__result {
        flex-direction: column;
    }

    .container {
        background-color: var(--neutral);
        flex-grow: 1;
    }

    .container-light,
    .container-light :is(.convertidor__input-number, .convertidor__result-view) { 
        background-color: var(--neutral-light);
    }

    .container,
    .convertidor__arrowDown,
    .convertidor__arrowDown .convertidor-wraper {
        justify-content: center;
    }

    .container,
    .convertidor__mode-info,
    .convertidor__input-number,
    .convertidor__arrowDown .convertidor-wraper,
    .convertidor__copy-button {
        align-items: center;
    }

    .convertidor {
        gap: 1.5rem;
        width: 30rem;
        color: var(--tertiary);
    }


    .convertidor__modes,
    .convertidor__result-view {
        justify-content: space-between;
    }

    .convertidor__mode-info {
        gap: 1rem;
    }

    .convertidor {
        border: solid 1px var(--tertiary-border);
        padding: 1.2rem;
    }

    .container-light .convertidor {
        border: none;
        box-shadow: 1px 1px 12px 0px var(--tertiary-border);
    }

    .convertidor,
    .convertidor__input-number,
    .convertidor__result-view,
    .convertidor__icon,
    .convertidor__copy-button {
        border-radius: 1rem;
    }

    .convertidor__mode-info .convertidor__mode-type,
    .convertidor__mode-button {
        border-radius: 0.8rem;
        padding: 0.2rem 0.5rem;
    }

    .convertidor__mode-info .convertidor__mode-type:first-child,
    .convertidor__mode-button {
        color: var(--primary);
    }

    .convertidor__mode-info .convertidor__mode-type,
    .convertidor__mode-info .convertidor__icon {
        transition: transform 0.3s;
    }

    .convertidor-translate-binary {
        transform: translate(7.7rem);
    }

    .convertidor-translate-decimal {
        transform: translate(-7.7rem);
    }

    .container-light .convertidor__mode-info .convertidor__mode-type:first-child {
        color: var(--primary-light);
    }

    .convertidor__mode-info .convertidor__mode-type:first-child {
        background-color: var(--primary-binary);
    }

    .container-light .convertidor__mode-info .convertidor__mode-type:first-child {
        background-color: var(--primary-binary-light);
    }

    .convertidor__mode-button {
        background-color: var(--primary-bg);
    }

    .convertidor__mode-button,
    .convertidor__input-number .convertidor__icon,
    .convertidor-wrapper-copy button {
        cursor: pointer;
    }

    .container-light .convertidor__mode-button {
        background-color: var(--tertiary-mode-light);
    }

    .convertidor__mode-button,
    .convertidor__input,
    .convertidor__result,
    .convertidor__copy-button {
        gap: 0.5rem;
    }

    .convertidor__mode-info .convertidor__mode-type:last-child {
        color: var(--tertiary);
        background-color: var(--secondary-decimal);
    }

    .container-light .convertidor__mode-info .convertidor__mode-type:last-child {
        color: var(--secondary-light);
        background-color: var(--secondary-decimal-light);
    }

    .container-light :is(.convertidor__mode-info .convertidor__icon, .convertidor__input label, .convertidor__result label) {
        color: var(--neutral-icon-light);
    }

    .convertidor__icon {
        width: 1.3rem;
        height: 1.3rem;
    }

    .convertidor-translate-icon {
        transform: translate(0.4rem);
    }


    .convertidor__input-number {
        background-color: var(--neutral-input);
        padding: 1rem;
        height: 5rem;
    }

    .container-light :is( .convertidor__input-number, .convertidor__result-view) {
        border: solid 1px var(--tertiary-border-light);
    }


    .convertidor__input-number input  {
        background-color: transparent;
        flex-grow: 1;
        border: none;
        font-weight: 500;
        color: var(--primary);
        -moz-appearance: textfield;
        appearance: textfield;
    }

    .convertidor__input-number input::-webkit-outer-spin-button,
    .convertidor__input-number input::-webkit-inner-spin-button  {
        -webkit-appearance: none;
        margin: 0;
    }

    .convertidor__input-number input:focus {
        outline: none;
    }

    .convertidor__input-number input,
    .convertidor__input-number input::placeholder {
        font-size: 1.5rem;
    }

    .convertidor__input-number input,
    .convertidor__input-number input::placeholder,
    .convertidor__result-values > p:first-child {
        font-weight: 600;
    }

    .container-light .convertidor__input-number :is( input::placeholder, .convertidor__icon) {
        color: var(--neutral-input-light);
    }

    .convertidor__arrowDown .convertidor-wraper {
        border-radius: 50%;
        width: 2.5rem;
        height: 2.5rem;
        color: var(--neutral);
    }

    .convertidor__arrowDown .convertidor-wraper,
    .convertidor-wrapper-copy button {
        background-color: var(--primary-button);
    }

    .container-light :is(.convertidor__arrowDown .convertidor-wraper,
    .convertidor-wrapper-copy button) {
        background-color: var(--primary-button-light);
    }

    .container-light :is(.convertidor__arrowDown .convertidor-wraper, .convertidor-wrapper-copy button) {
        color: var(--neutral-light);
    }

    .convertidor__result-view {
        background-color: var(--primary-bg);
        padding: 2rem;
    }

    .convertidor__result-values > p:first-child {
        font-size: 2.5rem;
    }

    .convertidor__result-values > p:last-child {
        color: var(--neutral-font-value);
    }

    .container-light :is(.convertidor__result-values > p:first-child, .convertidor__mode-button) {
        color: var(--neutral);
    }

    .container-light .convertidor__result-values > p:last-child {
        font-weight: 200;
    }

    .convertidor-wrapper-copy button {
        border: none;
        padding: 0.5rem 0.8rem;
    }

    .convertidor__copy-button {
        color: var(--neutral);
        font-weight: 700;
    }



    
</style>
