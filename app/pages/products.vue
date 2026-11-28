<script setup>
    import { storeToRefs } from 'pinia';
    // The store is auto-imported by Nuxt
    const filterStore = useFilterStore()
    const { cards } = storeToRefs(filterStore)

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('en-NG').format(value)
    }

</script>

<template>
    <main class="max-w-screen mx-auto px-margin-mobile md:px-margin-desktop py-8 min-h-screen">
        <!-- max-width -->
        <!-- Page Header -->
        <div class="mb-8">
            <h1 class="text-headline-lg font-headline-lg text-primary mb-2">
                Products Catalog
            </h1>
            <p class="text-on-surface-variant text-body-md max-w-2xl">
                Browse our complete catalog of commercial plastics, catering equipment, and safety gear available across Nigeria.
            </p>
        </div>
        <div class="flex flex-col sm:flex-row gap-gutter">
            <!-- Sidebar Filters -->
            <aside class="w-100 sm:w-72 shrink-0">
                <!--  -->
                <div class="bg-white border border-border-gray p-6 rounded-lg sticky top-24">
                    <div class="flex items-center justify-between mb-6">
                        <h2 class="text-label-lg font-label-lg text-primary uppercase tracking-wider">
                            Filters
                        </h2>
                        <button class="text-secondary text-label-md font-label-md hover:underline font-semibold">
                            Clear All
                        </button>
                    </div>
                    <div class="mb-8">
                        <h3 class="text-label-md font-label-md text-on-surface mb-4">
                            Product Category
                        </h3>
                        <div class="space-y-3">
                            <label class="flex items-center gap-3 cursor-pointer group">
                                <input 
                                type="checkbox"
                                :checked="filterStore.isAllSelected" 
                                class="w-4 h-4 rounded border-border-gray text-secondary focus:ring-secondary accent-secondary"
                                @change="filterStore.setFilter()" 
                                >
                                <span class="text-body-sm text-primary font-medium group-hover:text-secondary">
                                    All Products
                                </span>
                            </label>
                            <label class="flex items-center gap-3 cursor-pointer group">
                                <input 
                                v-model="filterStore.selectedFilter"
                                value="PLASTICS"
                                type="checkbox"
                                class="w-4 h-4 rounded border-border-gray text-secondary focus:ring-secondary accent-secondary" >
                                <span class="text-body-sm text-on-surface-variant group-hover:text-on-surface">
                                    Industrial Plastics
                                </span>
                            </label>
                            <label class="flex items-center gap-3 cursor-pointer group">
                                <input 
                                v-model="filterStore.selectedFilter"
                                value="CATERING"
                                type="checkbox"
                                class="w-4 h-4 rounded border-border-gray text-secondary focus:ring-secondary accent-secondary">
                                <span class="text-body-sm text-on-surface-variant group-hover:text-on-surface">
                                    Catering Equipment
                                </span>
                            </label>
                            <label class="flex items-center gap-3 cursor-pointer group">
                                <input 
                                v-model="filterStore.selectedFilter"
                                value="SAFETY"
                                type="checkbox"
                                class="w-4 h-4 rounded border-border-gray text-secondary focus:ring-secondary accent-secondary">
                                <span class="text-body-sm text-on-surface-variant group-hover:text-on-surface">
                                    Safety Equipment
                                </span>
                            </label>
                        </div>
                    </div>
                    <div class="mb-8">
                        <h3 class="text-label-md font-label-md text-on-surface mb-4">
                            Price Range (₦)
                        </h3>
                        <div class="space-y-4">
                            <div class="flex items-center gap-2">
                                <div class="relative flex-1">
                                    <span class="absolute left-2.5 top-1/2 -translate-y-1/2 text-body-sm text-on-surface-variant">₦
                                    </span>
                                    <input class="w-full pl-6 pr-2 py-2 border border-border-gray rounded text-body-sm font-medium focus:ring-1 focus:ring-secondary outline-none" type="text" value="0">
                                </div>
                                <span class="text-on-surface-variant">-</span>
                                <div class="relative flex-1">
                                    <span class="absolute left-2.5 top-1/2 -translate-y-1/2 text-body-sm text-on-surface-variant">₦</span>
                                    <input class="w-full pl-6 pr-2 py-2 border border-border-gray rounded text-body-sm font-medium focus:ring-1 focus:ring-secondary outline-none" type="text" value="5,000,000">
                                </div>
                            </div>
                            <input class="w-full h-1.5 bg-secondary/20 rounded-lg appearance-none cursor-pointer accent-secondary" max="5000000" min="0" type="range" value="2500000">
                        </div>
                    </div>
                    <div>
                        <h3 class="text-label-md font-label-md text-on-surface mb-4">
                            Stock Status
                        </h3>
                        <div class="space-y-3">
                            <label class="flex items-center gap-3 cursor-pointer group">
                                <input checked class="w-4 h-4 border-border-gray text-secondary focus:ring-secondary accent-secondary" name="stock_status" type="radio">
                                <span class="text-body-sm text-on-surface-variant group-hover:text-on-surface">In Stock</span>
                            </label>
                            <label class="flex items-center gap-3 cursor-pointer group">
                                <input class="w-4 h-4 border-border-gray text-secondary focus:ring-secondary accent-secondary" name="stock_status" type="radio">
                                <span class="text-body-sm text-on-surface-variant group-hover:text-on-surface">
                                    Out of Stock
                                </span>
                            </label>
                        </div>
                    </div>
                </div>
            </aside>
            <!-- Product Grid -->
            <div class="grow">
                <!-- Sorting and View Controls -->
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                    <div>
                        <h2 class="text-headline-sm font-headline-sm font-bold text-primary">
                            All Products
                        </h2>
                        <p class="text-body-sm text-on-surface-variant">
                            Showing 
                            <span class="font-bold text-on-surface">
                                1–12
                            </span> 
                            of 
                            <span class="font-bold text-on-surface">
                                148
                            </span>
                                products
                            </p>
                        </div>
                        <div class="flex items-center gap-4 w-full sm:w-auto">
                            <div class="flex bg-surface-container-low p-1 rounded-lg border border-border-gray">
                                <button class="p-1.5 rounded-md bg-white shadow-sm text-secondary">
                                    <span class="material-symbols-outlined text-[20px]">grid_view</span>
                                </button>
                                <button class="p-1.5 rounded-md text-on-surface-variant hover:text-on-surface transition-colors">
                                    <span class="material-symbols-outlined text-[20px]">view_list</span>
                                </button>
                            </div>
                            <select class="bg-white border border-border-gray rounded-lg px-4 py-2 text-label-md font-label-md focus:ring-secondary outline-none cursor-pointer">
                                <option>Sort by: Popularity</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                            </select>
                        </div>
                    </div>
                    <!-- Exactly 12 Product Cards Grid (3 Columns) -->
                    <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                        <!-- Card 1: Industrial Plastics -->
                        <div v-for="card in filterStore.filteredProducts" :key="card.id" class="bg-white border border-border-gray rounded-lg overflow-hidden group hover:border-secondary hover:shadow-md transition-all flex flex-col shadow-sm">
                            <div class="relative aspect-4/3 bg-surface-container overflow-hidden">
                                <img 
                                :alt=card.title 
                                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                :src="card.image "/>
                                <div 
                                :class="card.inStock ? 'bg-teal-50 border-teal-200 text-teal-700' : 'bg-red-50 border-red-200 text-error' " class="absolute top-3 left-3  border px-2 py-1 rounded-[4px] text-[10px] font-bold uppercase tracking-wider">{{ card.inStock ? 'IN STOCK' : 'OUT OF STOCK' }}</div>
                                <div v-if="card.badge" class="absolute top-3 right-3 bg-primary text-white px-2 py-1 rounded-[4px] text-[10px] font-bold uppercase tracking-wider">WHOLESALE BULK</div>
                            </div>
                            <div class="p-5 grow flex flex-col justify-between">
                                <div>
                                    <span class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-secondary-fixed text-on-secondary-fixed uppercase mb-2">{{card.category}}</span>
                                    <h3 class="text-headline-sm font-headline-sm text-primary mb-1.5 line-clamp-1">
                                        {{card.title}}
                                    </h3>
                                    <p class="text-body-sm text-on-surface-variant mb-3 line-clamp-2">
                                        {{card.description}}
                                    </p>
                                    <NuxtLink to="/product-detail" class="inline-flex items-center gap-1 text-secondary text-label-md font-label-md hover:underline mb-4 font-semibold" href="#">
                                        View Product Details →
                                    </NuxtLink>
                                </div>
                                <div>
                                    <div class="border-t border-border-gray pt-3 space-y-1 mb-4">
                                        <div class="flex justify-between items-baseline">
                                            <span class="text-label-md text-on-surface-variant">
                                                Unit Price
                                            </span>
                                            <span class="text-headline-sm font-bold text-primary">
                                                ₦{{formatCurrency(card.price)}} 
                                                <span class="text-label-md text-on-surface-variant font-normal">
                                                    / {{ card.unit }}
                                                </span>
                                            </span>
                                        </div>
                                        <div class="flex justify-between items-center text-body-sm">
                                            <span class="text-on-surface-variant">
                                                Remaining
                                            </span>
                                            <span class="text-teal-700 font-medium">
                                                {{card.quantityRemaining}} {{card.unitPlural}}  {{card.location}}
                                            </span>
                                        </div>
                                    </div>
                                    <button
                                        :disabled="!card.inStock"
                                        :class="!card.inStock ? 'opacity-50 cursor-not-allowed bg-surface-container-high border-border-gray hover:bg-surface-container-highest transition-colors shadow-sm text-primary' : 'bg-primary text-white hover:bg-secondary transition-colors shadow-sm'"
                                         class="w-full bg-primary py-2.5 rounded-md  font-label-lg flex items-center justify-center gap-2 ">
                                        <span class="material-symbols-outlined text-[18px]">
                                            {{card.inStock ? 'shopping_cart' : 'notifications'}}
                                        </span>
                                        <span>{{card.inStock ? 'Add to Cart' : 'Notify When In Stock'}}</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                </div>
                <!-- Pagination -->
                <div class="mt-12 flex justify-center">
                    <div class="flex flex-col lg:flex-row items-center justify-center  gap-4 w-full pt-6 border-t border-border-gray">
                        <nav class="flex items-center gap-2">
                            <button class="w-10 h-10 flex items-center justify-center rounded-lg border border-border-gray text-on-surface-variant opacity-60 cursor-not-allowed">
                                <span class="material-symbols-outlined">chevron_left</span>
                            </button>
                            <button class="w-10 h-10 flex items-center justify-center rounded-lg bg-secondary text-white font-label-lg shadow-sm">1</button>
                            <button class="w-10 h-10 flex items-center justify-center rounded-lg border border-border-gray text-on-surface-variant hover:bg-surface-container transition-colors font-label-lg">2</button>
                            <button class="w-10 h-10 flex items-center justify-center rounded-lg border border-border-gray text-on-surface-variant hover:bg-surface-container transition-colors">
                                <span class="material-symbols-outlined">chevron_right</span>
                            </button>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    </main>
</template>