import { defineStore } from "pinia";
import { productCards } from "~/data/productCards";

export const useFilterStore = defineStore('filter', {
    state: () => ({
        cards: productCards,
        selectedFilter: 'all',
    }),
    getters: {
        filteredProducts(state){
            if (state.selectedFilter === 'all') {
                return state.cards
            }
            return state.cards.filter( card => {
                if (!card.category) return false;

                const filterCategory = card.category.toLowerCase();
                return state.selectedFilter.some(filter => filterCategory.includes(filter.toLowerCase()))
            })
        }
    },
    actions: {
        setFilter(filter) {
            this.selectedFilter = filter
        }
    }
})