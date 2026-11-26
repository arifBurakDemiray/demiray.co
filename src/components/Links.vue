<template>
  <div
    class="Links"
    :className="divClassName"
  >
    <a
      :href="linkGithub"
      @click="trackEvent('contact_click', { channel: 'GitHub', page: 'home' })"
      :class="className"
      target="_blank"
    ><svg
      aria-hidden="true"
      focusable="false"
      data-prefix="fab"
      data-icon="github"
      class="w-6 h-6 ml-auto"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 496 512"
      fill="currentColor"
    >
      <path :d="githubData" /></svg></a>
    <a
      :href="linkLinkedin"
      @click="trackEvent('contact_click', { channel: 'LinkedIn', page: 'home' })"
      :class="className"
      target="_blank"
    ><svg
      aria-hidden="true"
      focusable="false"
      data-prefix="fab"
      data-icon="linkedin-in"
      class="w-6 h-6 ml-auto"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 448 512"
      fill="currentColor"
    >
      <path :d="linkedinData" /></svg></a>
    <a
      :href="linkMail"
      @click="trackEvent('contact_click', { channel: 'Email', page: 'home' })"
      :class="className"
      target="_blank"
    ><svg
      aria-hidden="true"
      focusable="false"
      data-prefix="fab"
      data-icon="mail"
      class="w-6 h-6 ml-auto"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path :d="mailData" /></svg></a>
    <a
      :href="linkStackOverflow"
      @click="trackEvent('contact_click', { channel: 'Stack Overflow', page: 'home' })"
      :class="className"
      target="_blank"
    ><svg
      aria-hidden="true"
      focusable="false"
      data-prefix="fab"
      data-icon="stack-overflow"
      class="w-6 h-6 ml-auto"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path :d="stackOverflowData" /></svg></a>
    <a
      :href="linkMedium"
      @click="trackEvent('contact_click', { channel: 'Medium', page: 'home' })"
      :class="className"
      target="_blank"
    ><svg
      aria-hidden="true"
      focusable="false"
      data-prefix="fab"
      data-icon="medium"
      class="w-6 h-6 ml-auto"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 50 50"
      fill="currentColor"
    >
      <path :d="mediumData" /></svg></a>
    <a
      :href="linkInstagram
      "
      @click="trackEvent('contact_click', { channel: 'Instagram', page: 'home' })"
      :class="className"
      target="_blank"
    ><svg
      aria-hidden="true"
      focusable="false"
      data-prefix="fab"
      data-icon="medium"
      class="w-6 h-6 ml-auto"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 50 50"
      fill="currentColor"
    >
      <path :d="instagramData" /></svg></a>
    <a
      :href="linkReddit
      "
      @click="trackEvent('contact_click', { channel: 'Reddit', page: 'home' })"
      :class="className"
      target="_blank"
    ><svg
      aria-hidden="true"
      focusable="false"
      data-prefix="fab"
      data-icon="reddit"
      class="w-6 h-6 ml-auto"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path :d="redditData" /></svg></a>
    <!--     <span @click="togglePopup" :class="className" class="hover:cursor-pointer">
      <svg
        aria-hidden="true"
        focusable="false"
        data-prefix="fab"
        data-icon="mail"
        class="w-6 h-6 ml-auto"
        role="img"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
      >
        <path :d="mailData" /></svg
    ></span> -->
  </div>

  <Popup
    v-if="isOpen"
    :handle-click="togglePopup"
  />
</template>

<script>
import Icons from '../assets/Icons.vue';
import Popup from './Popup.vue';
import { trackEvent } from '../analytics';
export default {
  name: 'LinksComponent',
  components: {
    Popup
  },
  props: {
    className: String,
    divClassName: String
  },
  data: function() {
    return {
      isOpen: false,
      githubData: Icons.githubData,
      linkedinData: Icons.linkedinData,
      mailData: Icons.mailData,
      stackOverflowData: Icons.stackOverflowData,
      mediumData: Icons.mediumData,
      redditData: Icons.redditData,
      instagramData: Icons.instagramData,
      linkGithub: 'https://github.com/arifBurakDemiray',
      linkLinkedin: 'http://www.linkedin.com/in/arifBurakDemiray',
      linkInstagram: 'https://www.instagram.com/demirayarifburak',
      linkMail: 'mailto:burakdemiray09@hotmail.com',
      linkMedium: 'https://arifburakdemiray.medium.com/',
      linkStackOverflow: 'https://stackoverflow.com/users/16263216/euxinos',
      linkReddit: 'https://www.reddit.com/user/arbude'
    };
  },
  methods: {
    trackEvent,
    togglePopup() {
      this.isOpen = !this.isOpen;
    }
  }
};
</script>
