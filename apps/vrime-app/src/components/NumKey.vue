<script setup lang="ts">
import { defineProps, useSlots } from 'vue';
import { NButton } from 'naive-ui'

const NUMPAD0_KEYCODE = 96
const props = defineProps<{ number?: number | string, keyName?: string }>()
const emit = defineEmits(['onKeyPress'])

const slots = useSlots()

function resolveSlotText(): string | undefined {
  const defaultSlot = slots.default?.()
  const firstNode = defaultSlot?.[0]
  const children = firstNode?.children
  return typeof children === 'string' ? children : undefined
}

function onKeyPress() {
  const fallbackText = resolveSlotText()
  const label = props.keyName ?? (props.number !== undefined ? String(props.number) : fallbackText)
  if (!label) {
    return
  }

  if (props.number === undefined) {
    emit('onKeyPress', label)
    return
  }

  const numericValue = Number(props.number)
  if (Number.isNaN(numericValue)) {
    emit('onKeyPress', label)
    return
  }

  const keyCode = NUMPAD0_KEYCODE + numericValue
  const event = new KeyboardEvent('keydown', {
    key: label,
    code: `Numpad${numericValue}`,
    location: KeyboardEvent.DOM_KEY_LOCATION_NUMPAD,
    bubbles: true
  })
  Object.defineProperties(event, {
    keyCode: { value: keyCode },
    which: { value: keyCode }
  })
  emit('onKeyPress', event)
}
</script>

<template>
  <n-button size="large" class="number-key" secondary v-on:click="onKeyPress">
    <slot></slot>
    <span class="number-indicator">{{ props.keyName ?? props.number }}</span>
  </n-button>
</template>

<style>
.number-key {
  font-size: 1.5em;
  ;
}

.number-indicator {
  position: absolute;
  top: 5px;
  right: 5px;
  font-size: 0.8em;
  color: #AAA;
}
</style>