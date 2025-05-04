<template>
  <div class="flex flex-col gap-1 font-inter">
    <label v-if="label" class="text-xs font-semibold text-neutral-800 mb-1">{{ label }} </label>
    <DatePicker
      v-if="type === 'date'"
      v-model="value"
      :name="name"
      showIcon
      iconDisplay="input"
      class="h-10"
      :placeholder="placeholder"
      @change="onChange"
      :class="{ 'p-invalid': errorMessage }"
    />

    <Textarea
      v-else-if="type === 'textarea'"
      v-model="value"
      :name="name"
      class=" px-3 py-2 focus:outline-none text-small"
      autoResize
      rows="5"
      :placeholder="placeholder"
      @input="onChange"
      :class="{ 'p-invalid': errorMessage }"
      style="box-shadow: 0px 1px 2px 0px #1018280d"
      :pt="{
        root: {
          style: 'font-size: 0.875rem; color: #97989A; '
        }
      }"
    />
    <!--    <Editor-->
    <!--      v-else-if="type === 'editor'"-->
    <!--      v-model="value"-->
    <!--      :name="name"-->
    <!--      editorStyle="height: 320px"-->
    <!--      :unstyled="false"-->
    <!--      :class="{ 'p-invalid': errorMessage }"-->
    <!--    />-->
    <Checkbox
      v-model="value"
      :name="name"
      :class="{ 'p-invalid': errorMessage }"
      v-else-if="type === 'checkbox'"
      :binary="true"
      :inputId="inputId"
    ></Checkbox>
    <Password
      v-else-if="type === 'password'"
      v-model="value"
      :name="name"
      class="h-10 text-neutral-200 [&>div]:relative"
      :placeholder="placeholder"
      :type="type"
      :feedback="false"
      :inputProps="{
        autocomplete: 'on',
        type: showPassword ? 'text' : 'password'
      }"
      toggleMask
      @input="onChange"
    >
      <template #hideicon>
        <BaseCustomIcon
          class="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
          name="eye-closed"
          @click="togglePasswordVisibility"
        />
      </template>
      <template #showicon>
        <BaseCustomIcon
          class="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
          :name="showPassword ? 'eye' : 'eye-closed'"
          @click="togglePasswordVisibility"
        />
      </template>
    </Password>
    <InputText
      v-else
      v-model="value"
      :name="name"
      class="w-full h-10 shadow-none"
      :placeholder="placeholder"
      :class="{ 'p-invalid': errorMessage }"
      @input="onChange"
      :type="type"
      :disabled="disabled"
    />
  </div>
</template>
<script setup>
const props = defineProps({
  name: { type: String },
  init: { type: String },
  placeholder: { type: String, default: '' },
  required: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  label: { type: String },
  inputId: { type: String },
  value: { type: String },
  type: { type: String, default: 'text' }
})

// const value = ref(props.init);
const value = ref(props.value)
const showPassword = ref(false)

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value
}

const errorMessage = ref('')
const emit = defineEmits(['update:modelValue'])

const onChange = (e) => {
  emit('update:modelValue', e.target.value)
  // validate();
}

watch(
  () => props.value,
  (newValue) => {
    value.value = newValue
  }
)
</script>
<style>
.p-textarea:enabled:hover {
  border-color: #D9D9DB !important;
}
.p-inputtext {
  border-radius: 8px !important;
  border-color: #D9D9DB !important;
  background: transparent !important;
  color: #121212 !important;
  font-size: 12px !important;
  font-weight: 400;
}

.dark {
  .p-inputtext {
    border-color: #494850 !important;
    background: #05040F !important;
    color: #ffffff !important;
  }
}
.p-inputtext::placeholder {
  color: #97989A !important;
  font-size: 12px;
  font-weight: 400;
}
.p-password .p-inputtext {
  width: 100% !important;
}
</style>
