<template>
  <div
    v-if="state.prompt"
    class="fixed bottom-0 inset-x-0 z-50 p-4"
    role="dialog"
    aria-label="Analytics consent"
  >
    <div class="max-w-xl mx-auto border border-color rounded-lg p-4 bg-demiray color-d-f text-sm shadow-lg">
      <p class="mb-3 opacity-90">
        May this site count your visit? It uses Countly analytics to see which pages and links get used. Nothing is used for ads.
      </p>
      <div class="flex gap-3 justify-end">
        <button
          type="button"
          class="px-4 py-2 rounded-lg border border-color hover:opacity-80 transition-opacity"
          @click="decline"
        >Decline</button>
        <button
          type="button"
          class="px-4 py-2 rounded-lg bg-two color-bg font-medium hover:opacity-90 transition-opacity"
          @click="accept"
        >Allow</button>
      </div>
    </div>
  </div>
  <button
    v-else-if="state.needed"
    type="button"
    class="fixed bottom-3 left-3 z-40 text-xs color-d-f opacity-50 hover:opacity-100 transition-opacity"
    @click="reopen"
  >Privacy choices</button>
</template>

<script>
import { consentState, grantConsent, denyConsent, openConsentPrompt } from '../analytics';

export default {
  name: 'ConsentBanner',
  data() {
    return { state: consentState };
  },
  methods: {
    accept: grantConsent,
    decline: denyConsent,
    reopen: openConsentPrompt
  }
};
</script>
