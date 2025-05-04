<template>
  <OverlayPanel ref="op" id="overlay_menu" :popup="true" class="w-[240px] rounded-lg">
    <!-- Modal Header -->
    <div>
      <div class="flex items-center justify-between px-4 py-[10px] bg-neutral-20">
        <div class="flex items-center gap-3">
          <h5 class="label text-neutral-500">Filter</h5>
        </div>
        <button @click="toggle">
          <i
            class="pi pi-times text-neutral-500 text-xs hover:bg-primary-50 p-2 hover:rounded-full"
          />
        </button>
      </div>
    </div>
    <div class="p-4">
      <div v-for="(item, index) in items" :key="index" class="mb-4">
        <div class="mb-2 flex justify-between items-center">
          <label class="body-small text-neutral-200">{{ item.label }} </label>
          <p @click="handleClear(index)" class="body-small text-violet-80 cursor-pointer">Clear</p>
        </div>
        <FormSelect
          v-if="item.field === 'Select'"
          v-model="selectedValues[index]"
          optionLabel="name"
          item-value="value"
          placeholder="Select"
          required
          class="h-[36px]"
          :options="item.options"
          :value="selectedValues[index]"
          name="field"
          @change="handleSelectChange(index)"
        />

        <div class="flex items-center gap-2" v-if="item.hasDates">
          <div v-if="item.field === 'fromDate'">
            <DatePicker v-model="fromDate" class="!h-10 shadow-none w-full" placeholder="From" />
          </div>
          <div v-if="item.field_2 === 'toDate'">
            <DatePicker v-model="toDate" class="!h-10 shadow-none w-full" placeholder="To" />
          </div>
        </div>
      </div>

      <!-- Modal Footer -->
      <div class="flex items-center gap-4 pt-4 border-t border-neutral-100">
        <div class="w-full">
          <CommonButton
            title="Reset"
            bgColor="bg-neutral-30"
            textColor="text-neutral-500 text-xs font-semibold !h-8"
            type="button"
            @click="resetModal"
          />
        </div>

        <div class="w-full">
          <CommonButton
            title="Apply"
            bgColor="bg-violet-100 dark:bg-violet-60 !h-8"
            textColor="text-white text-xs font-semibold"
            type="submit"
            :loading="isLoading"
            @click="onPrimaryAction"
          />
        </div>
      </div>
    </div>
  </OverlayPanel>
</template>

<script setup>
import { ref } from 'vue'
import FormSelect from '~/components/common/input/FormSelect.vue'

const op = ref(null)
const selectedValues = ref([]) // Store selected values for each item
const fromDate = ref()
const toDate = ref()

// Define props for the component
const props = defineProps({
  items: {
    type: Array,
    required: true
  }
})

// Emit events for toggling the menu
const emit = defineEmits(['toggle'])

// Define the toggle function
const toggle = (event) => {
  op.value.toggle(event)
  emit('toggle', event)
}

// Handle select change
const handleSelectChange = (index) => {
  console.log('Selected value:', selectedValues.value)
  //   op.value.hide(); // Close the menu after selection
}
// Handle clear button click
const handleClear = (index) => {
  selectedValues.value[index] = null // Reset the selected value
}
// Handle clear button click
const resetModal = () => {
  selectedValues.value = [] // Reset the selected value
}
const onPrimaryAction = (event) => {
  op.value.toggle(event)
  emit('toggle', selectedValues.value)
  selectedValues.value = []
}

// Expose the toggle function to the parent component
defineExpose({
  toggle
})
</script>

<style scoped></style>
