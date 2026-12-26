<template>
    <time
        :datetime="datetime"
        :title="tooltip"
    >
        {{ displayText }}
    </time>
</template>

<script setup>
import {computed} from "vue";

const props = defineProps({
    datetime: {
        type: String,
        required: true
    },
    showDateOnly: {
        type: Boolean,
        default: false
    }
});

const instant = computed(() => Temporal.Instant.from(props.datetime));

const tooltip = computed(() => {
    return props.datetime;
});
const displayText = computed(() => {
    return instant.value.toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: (props.showDateOnly) ? undefined : 'long'
    })
});
</script>
