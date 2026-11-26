<template>
  <div class="color-d-f px-4 py-8 max-w-3xl mx-auto policy">
    <h1 class="text-3xl md:text-4xl font-bold mb-2">Privacy Policy</h1>
    <p class="text-sm opacity-70 mb-8">
      Effective date: November 26, 2026<br>
      Site owner: Arif Burak Demiray, contact: <a :href="'mailto:' + email" class="underline">{{ email }}</a>
    </p>

    <p>demiray.co is my personal website. There are no accounts and no ads, and I do not ask for your name or email address. This policy explains the small amount of data the site handles, why, and the choices you have.</p>

    <div v-if="configured" class="border border-color rounded-lg p-4 mb-8 flex flex-wrap items-center justify-between gap-3">
      <span class="text-sm">Analytics is <strong>{{ state.active ? 'on' : 'off' }}</strong> in this browser.</span>
      <button
        v-if="state.active"
        type="button"
        class="px-4 py-2 rounded-lg border border-color text-sm hover:opacity-80 transition-opacity"
        @click="turnOff"
      >Turn off</button>
      <button
        v-else
        type="button"
        class="px-4 py-2 rounded-lg bg-two color-bg font-medium text-sm hover:opacity-90 transition-opacity"
        @click="turnOn"
      >Turn on</button>
    </div>

    <h2>What the site collects</h2>
    <div class="overflow-x-auto">
      <table>
        <thead>
          <tr><th>Data</th><th>When</th><th>Why</th><th>Who receives it</th></tr>
        </thead>
        <tbody>
          <tr v-for="row in collected" :key="row[0]">
            <td v-for="cell in row" :key="cell">{{ cell }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>Your IP address reaches the analytics server as part of any internet request. It is used to derive an approximate location (country and city) for statistics and is not stored with your visit data. To decide whether to ask for consent first, the site also looks up your country from your IP address when you open it; only the country is used and nothing is stored.</p>

    <h2>Other services</h2>
    <ul>
      <li><strong>Hosting.</strong> Like any website, the hosting provider receives your IP address and browser details when a page loads, to deliver it and keep the service secure.</li>
      <li><strong>Project list.</strong> The Projects page loads my public repositories directly from GitHub, which receives your IP address like any site you visit.</li>
      <li><strong>Contact form.</strong> Sending the form opens your own email app with the message filled in. The site never sends or stores what you type; with analytics on, it only counts that the form was used.</li>
      <li><strong>External links.</strong> Links to GitHub, LinkedIn, Google Play and other sites lead to services with their own privacy policies.</li>
    </ul>

    <h2>Browser storage</h2>
    <p>The site keeps your analytics choice in your browser's local storage. While analytics is on, it also keeps the random ID and statistics not yet sent there (in a cookie only if your browser blocks local storage). Turning analytics off deletes them.</p>

    <h2>Your choices</h2>
    <ul>
      <li><strong>Consent:</strong> in the EU and the EEA the site asks before collecting anything, and the legal basis is your consent. Elsewhere statistics are on by default, based on my interest in knowing how the site is used.</li>
      <li><strong>Changing your mind:</strong> use the switch at the top of this page at any time. The "Privacy" link at the bottom of every page leads here.</li>
      <li><strong>Deletion:</strong> turning analytics off removes the random ID from your browser, so earlier statistics can no longer be linked to you. For access, deletion or any other request, email <a :href="'mailto:' + email" class="underline">{{ email }}</a>.</li>
    </ul>

    <h2>Retention and security</h2>
    <p>Statistics are kept for up to 24 months and then deleted or aggregated. All data is sent over encrypted connections (HTTPS).</p>

    <h2>Changes</h2>
    <p>If this policy changes, the new version will be posted at this address with a new effective date.</p>
  </div>
</template>

<script>
import { analyticsConfigured, consentState, grantConsent, denyConsent } from '../analytics';

export default {
  name: 'PrivacyPage',
  data() {
    return {
      email: 'burakdemiray09@hotmail.com',
      configured: analyticsConfigured,
      state: consentState,
      collected: [
        ['Visit statistics: pages viewed and time on each, clicks and scroll depth, which links and buttons are used (such as store, contact and project links), and page errors', 'When allowed (see Your choices)', 'To see which pages are useful and to fix errors', 'My analytics provider, which processes it on my behalf'],
        ['Device information: browser, operating system, screen size, language, the site or campaign that referred you, and a random ID created in your browser', 'With the statistics above', 'To group statistics by device and count visitors without knowing who they are', 'My analytics provider, as above']
      ]
    };
  },
  methods: {
    turnOn: grantConsent,
    turnOff: denyConsent
  }
};
</script>

<style scoped>
.policy p,
.policy ul {
  font-size: 0.95rem;
  line-height: 1.65;
  opacity: 0.9;
  margin-bottom: 1rem;
}
.policy ul {
  list-style: disc;
  padding-left: 1.25rem;
}
.policy li {
  margin-bottom: 0.5rem;
}
.policy h2 {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 2rem 0 0.75rem;
}
.policy table {
  width: 100%;
  min-width: 560px;
  border-collapse: collapse;
  font-size: 0.85rem;
  margin-bottom: 1rem;
}
.policy th,
.policy td {
  border: 1px solid var(--demiray-color-five);
  padding: 0.5rem 0.6rem;
  text-align: left;
  vertical-align: top;
}
.policy th {
  color: var(--demiray-color-two);
}
</style>
