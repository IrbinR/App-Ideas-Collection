import { defineStore } from "pinia";
import { ref } from "vue";

export const useBinaryConverterStore = defineStore('binaryConverter', () => {
    const isDark = ref<boolean>(false)  

    return {
        isDark
    }

});
