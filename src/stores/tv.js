import { reactive, computed } from 'vue';
import { defineStore } from 'pinia';
import api from '@/plugins/axios';

export const useTvStore = defineStore('tv', () => {
  const state = reactive({
    currentTv: null,
  });

  const currentTv = computed(() => state.currentTv);

  const getTvDetail = async (tvId) => {
    try {
      const response = await api.get(`tv/${tvId}`, {
        params: { language: 'pt-BR' },
      });
      state.currentTv = response.data;
    } catch (error) {
      console.error('Erro ao buscar detalhes da série:', error);
      state.currentTv = null;
    }
  };

  return { currentTv, getTvDetail };
});
