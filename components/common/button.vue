<template>
  <div :class="buttonContainerClass">
    <button
      :class="[
        'w-full !h-10 px-5 rounded-[8px] flex justify-center items-center',
        borderClass,
        bgClass,
        textColorClass,
        borderColor !== '' ? `border ${borderColor}` : '',
        { 'opacity-50 cursor-not-allowed': disabled || loading } 

      ]"
      @click="handleClick"
      :disabled="disabled || loading" 
      :type="type"
    >
      <!-- Show spinner when loading -->
      <span v-if="loading">
        <i class="pi pi-spin pi-spinner mr-2"></i>
      </span>

      <!-- Show title and icon when not loading -->
      <span class="flex items-center justify-center">
        <div v-if="iconPosition === 'before' && createIcon" :class="title ? 'mr-2' : ''">
          <BaseCustomIcon :name="createIcon" />
        </div>

        {{ title }}

        <div v-if="iconPosition === 'after' && createIcon" class="ml-2">
          <BaseCustomIcon :name="createIcon" />
        </div>
      </span>
    </button>
  </div>
</template>

<script setup>
import { computed } from "vue";

// Define props
const props = defineProps({
  title: {
    type: String,
    default: "",
  },
  createIcon: {
    type: String,
    default: "",
  },
  iconPosition: {
    type: String,
    default: "before", // can be 'before' or 'after'
  },
  bgColor: {
    type: String,
    default: "bg-blue-500",
  },
  textColor: {
    type: String,
    default: "text-white",
  },
  borderColor: {
    type: String,
    default: "",
  },
  buttonContainerClass: {
    type: String,
    default: "flex items-center gap-3",
  },
  loading: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: "",
  },
  disabled: {
  type: Boolean,
  default: false,
}

});

// Define emit
const emit = defineEmits(["click"]);

// Compute classes
const bgClass = computed(() => props.bgColor);
const textColorClass = computed(() => props.textColor);
const borderClass = computed(() => props.borderColor);

// Handle click event
const handleClick = () => {
  if (props.disabled || props.loading) return; // Prevent clicking when disabled or loading
  emit("click");
};

</script>

<style scoped>
/* Style for the spinner is already defined in PrimeIcons */
</style>
