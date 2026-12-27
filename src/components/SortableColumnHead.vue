<template>
    <th
        class="cursor-pointer text-nowrap"
        @click="$emit('click', sortingBy)"
    >
        {{ title }}
        <i
            v-if="currentSortingBy === sortingBy && currentSortingDir === SortingDir.ASC"
            class="fas fa-sort-up"
        />
        <i
            v-if="currentSortingBy === sortingBy && currentSortingDir === SortingDir.DESC"
            class="fas fa-sort-down"
        />
    </th>
</template>

<script>
export const SortingDir = Object.freeze({
    ASC: Symbol('ASC'),
    DESC: Symbol('DESC')
});

export const SortingDirOptions = [
    {
        value: SortingDir.ASC,
        icon: 'arrow-down-short-wide',
        title: 'Ascending'
    }, {
        value: SortingDir.DESC,
        icon: 'arrow-down-wide-short',
        title: 'Descending'
    }
];
</script>

<script setup>
defineProps({
    title: {
        type: String,
        required: true
    },
    sortingBy: {
        type: Symbol,
        required: true
    },
    currentSortingBy: {
        type: Symbol,
        required: true
    },
    currentSortingDir: {
        type: Symbol,
        required: true
    }
});

defineEmits(['click']);
</script>
