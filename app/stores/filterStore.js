import { defineStore } from "pinia";
import { productCards } from "~/data/productCards";

export const useFilterStore = defineStore('filter', {
    state: () => ({
        cards: productCards,
        selectedFilter: [],
    }),
    getters: {
        isAllSelected(state){
            return state.selectedFilter.length === 0
        },
        filteredProducts(state){
            if (state.selectedFilter.length === 0) {
                return state.cards
            }
            return state.cards.filter( card => {
                return state.selectedFilter.some((selected) => {
                    card.category.toUpperCase().includes(selected.toUpperCase())
                })

                // if (!card.category) return false;
                // const filterCategory = card.category.toLowerCase();
                // return state.selectedFilter.some(filter => filterCategory.includes(filter.toLowerCase()))
            })
        }
    },
    actions: {
        setFilter(filter) {
            this.selectedFilter = filter
        }
    }
})