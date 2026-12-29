<script setup lang="ts">
// Any number of taps, one order: how the real checkout treats repeat taps.
const taps = ref(0)
const paid = ref(false)
let idle: ReturnType<typeof setTimeout> | undefined

const message = computed(() => {
  if (!taps.value) return 'Tap Pay as fast as you can and try to get charged twice. This is a demo, so nothing is charged.'
  if (paid.value) {
    return taps.value === 1
      ? 'One tap, one order, one payment. Now try tapping it many times.'
      : `You tapped ${taps.value} times. One order, one payment.`
  }
  return taps.value === 1 ? 'Order created. Keep tapping.' : `${taps.value} taps, and they all lead to the same order.`
})

function tap() {
  if (paid.value) {
    taps.value = 0
    paid.value = false
    return
  }
  taps.value++
  clearTimeout(idle)
  idle = setTimeout(() => { paid.value = true }, 1300)
}

onBeforeUnmount(() => clearTimeout(idle))
</script>

<template>
  <div id="pay" class="box">
    <p class="total"><span>Your order</span><span>SAR 240</span></p>
    <button id="tap" class="b" type="button" @click="tap">{{ paid ? 'Try again' : 'Pay now' }}</button>
    <dl class="count">
      <div><dt>Taps</dt><dd>{{ taps }}</dd></div>
      <div><dt>Orders</dt><dd>{{ taps ? 1 : 0 }}</dd></div>
      <div><dt>Payments</dt><dd>{{ paid ? 1 : 0 }}</dd></div>
    </dl>
    <p id="say" role="status">{{ message }}</p>
  </div>
</template>
