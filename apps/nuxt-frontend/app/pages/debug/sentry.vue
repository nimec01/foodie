<script lang="ts" setup>
function triggerError() {
  throw new Error('This is a test error for Sentry debugging on client side');
}
</script>

<template>
  <div>
    <button class="btn btn-secondary" @click="triggerError">
      Trigger error
    </button>
  </div>
</template>
