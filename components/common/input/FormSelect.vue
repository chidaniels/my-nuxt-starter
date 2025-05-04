<template>
  <div class="flex flex-col gap-1 rounded-lg">
    <label v-if="label" class="text-xs font-semibold text-neutral-800 mb-2"
      >{{ label }}
      <!-- <span class="text-danger-300">{{ required ? "*" : "" }}</span> -->
    </label>
    <MultiSelect
      :name="name"
      v-model="value"
      :options="options"
      :optionLabel="itemText"
      :optionValue="itemValue"
      class="h-[40px] bg-card-light dark:bg-card-dark"
      :showClear="showClear"
      :placeholder="placeholder"
      @change="onChange"
      v-if="multiple"
      :disabled="disabled"
    />
    <Dropdown
      :name="name"
      v-model="value"
      :options="options"
      :optionLabel="itemText"
      :optionValue="itemValue"
      :optionLogo="itemLogo"
      class="w-full h-[40px] px-3 dark:bg-[transparent]"
      :showClear="showClear"
      :placeholder="placeholder"
      @change="onChange"
      :option-disabled="isOptionDisabled"
      v-else
    >
    <template v-if="action" #option="slotProps">
        <div class=" flex items-center w-full gap-1">
          <div class=" ">
            <img
              :src="slotProps.option.logo"
              alt="logo"
              class="rounded-[100px] w-6 h-6"
            />
          </div>
          <div>
            <p class=" body-small">{{ slotProps.option.name }}</p>
            <p class="body-small text-neutral-200">{{ slotProps.option.value }}</p>
          </div>
        </div>
      </template>
  </Dropdown>
  </div>
</template>
<script setup>
const props = defineProps({
  name: { type: String, required: true },
  placeholder: { type: String, required: false },
  required: { type: Boolean, default: false },
  action: { type: Boolean, default: false },
  options: { type: Array, default: () => [] },
  value: { type: [String, Array, Object], required: true },
  itemText: { type: String, default: "name" },
  itemValue: { type: String, default: "value" },
  itemLogo: { type: String, default: "logo" },
  label: { type: String },
  multiple: { type: Boolean, default: false },
  hideError: { type: Boolean, default: false },
  showClear: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
});
const value = ref(props.multiple ? [] : props.value);
const errorMessage = ref("");

const emit = defineEmits(["update:modelValue", "change", "onAction"]);

// const onChange = (e) => {
//   emit("update:modelValue", e.value);
//   emit("change");
// };

// };

const onChange = (e) => {
  if (props.multiple) {
    // If in multiple mode, update value directly
    value.value = e.value;
  } else {
    // If in single mode, update value as a string
    value.value = e.value;
  }
  emit("update:modelValue", value.value);
  emit("change");
};

watch(
  () => props.value,
  (newValue) => {
    value.value = newValue;
  }
);

const isOptionDisabled = (option) => {
  return option[props.itemText] === props.disabledOption; // Disable specific option
};

// Delete Option API Call
const actionOption = async (optionValue) => {
  emit("onAction", optionValue);
};
</script>
