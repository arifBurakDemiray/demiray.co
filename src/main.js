import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { setupAnalytics } from './analytics';

setupAnalytics(router);

createApp(App).use(router).mount('#app');
