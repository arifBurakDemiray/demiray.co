<template>
  <div class="color-d-f px-4 py-8 max-w-3xl mx-auto policy">
    <router-link :to="'/' + slug" class="text-sm color-d-s hover:hover-color transition-colors">&larr; {{ g.name }}</router-link>
    <h1 class="text-3xl md:text-4xl font-bold mt-4 mb-2">{{ g.name }} Terms of Service</h1>
    <p class="text-sm opacity-70 mb-8">
      Effective date: November 4, 2026<br>
      Developer: Arif Burak Demiray (euxinos), contact: <a :href="'mailto:' + g.email" class="underline">{{ g.email }}</a>
    </p>

    <p>These terms apply when you download or play {{ g.name }} from Google Play. By playing, you agree to them; if you do not, please uninstall the game. In these terms, "we" and "us" means Arif Burak Demiray, the developer, publishing as euxinos.</p>

    <h2>Your license to play</h2>
    <p>We give you a personal, non-exclusive, non-transferable license to install and play {{ g.name }} on devices you own or control, for your own non-commercial use. You may not copy, sell, rent or redistribute the game, reverse engineer it except where the law allows it, or use cheats, bots or modified versions to get rewards or leaderboard places.</p>

    <h2>In-game currency and items</h2>
    <p>{{ g.currency }} and what you unlock with them ({{ g.items }}) exist only inside the game. They have no real-world value, cannot be exchanged for money or moved to another player, and belong to your save. We may rebalance prices and rewards in updates. Progress kept only on your device is lost if you uninstall the game or clear its data, unless cloud save is on.</p>

    <h2>Supporter pack</h2>
    <p>The supporter pack is a one-time purchase sold through Google Play. It gives {{ g.perks }}. Google Play handles payment, receipts and refunds under the <a href="https://play.google.com/about/play-terms/" target="_blank" rel="noopener" class="underline">Google Play Terms of Service</a>. If a purchase is refunded, its benefits are removed. If something you bought does not work, email us and we will fix it or help you request a refund.</p>

    <h2>Ads</h2>
    <p>Ads are optional. You choose to watch a rewarded ad in exchange for an in-game reward, which is given when the ad finishes. Ads are served by Google AdMob, and we do not control their content.</p>

    <h2>Google Play Games</h2>
    <p>Achievements, leaderboards and cloud save run on Google Play Games under Google's terms. We may remove leaderboard scores that look cheated.</p>

    <h2>Updates and availability</h2>
    <p>We work to keep the game running as described, but we may update it, change or remove features, or stop offering it. Some updates may be needed to keep playing.</p>

    <h2>Your consumer rights</h2>
    <p>If you are a consumer, nothing in these terms limits the rights you have under the consumer protection laws of the country you live in, including your rights when digital content is faulty.</p>

    <h2>Liability</h2>
    <p>The game is provided as it is, and we do not promise that it will always be available or free of bugs. As far as the law allows, we are not liable for indirect losses or for events outside our control. We do not exclude liability that the law does not allow us to exclude, such as liability for intent, gross negligence, or death or personal injury caused by negligence.</p>

    <h2>Governing law</h2>
    <p>These terms are governed by the laws of Türkiye. If you are a consumer living in another country, you keep the protection of that country's mandatory laws and can bring a claim in its courts.</p>

    <h2>Changes</h2>
    <p>If these terms change, the new version will be posted at this address with a new effective date. Playing after a change means you accept the new terms.</p>

    <h2>Contact</h2>
    <p>For questions, refunds or problems, email <a :href="'mailto:' + g.email" class="underline">{{ g.email }}</a>. The <router-link :to="'/' + slug + '/privacy'" class="underline">privacy policy</router-link> explains what data the game handles.</p>
  </div>
</template>

<script>
export default {
  name: 'GameTermsPage',
  props: {
    slug: { type: String, required: true }
  },
  /** The per-game details the shared terms text fills in. */
  data() {
    return {
      games: {
        ashglyph: {
          name: 'Ashglyph',
          email: 'ashglyph.games@gmail.com',
          currency: 'Embers',
          items: 'weapons, forge levels, gear and other unlocks',
          perks: 'no ads, every ad reward for free, 1500 embers and exclusive supporter gear'
        },
        glyphloop: {
          name: 'Glyphloop',
          email: 'glyphloop.games@gmail.com',
          currency: 'Bytes',
          items: 'line styles, palettes, hints, streak freezes and other unlocks',
          perks: 'no ads, every ad reward for free, the Gilded lines and Gold palette, and 1000 bytes'
        }
      }
    };
  },
  computed: {
    /** The details of the game this route shows. */
    g() {
      return this.games[this.slug];
    }
  }
};
</script>

<style scoped>
.policy p {
  font-size: 0.95rem;
  line-height: 1.65;
  opacity: 0.9;
  margin-bottom: 1rem;
}
.policy h2 {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 2rem 0 0.75rem;
}
</style>
