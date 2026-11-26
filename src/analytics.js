import { reactive } from 'vue';

const APP_KEY = process.env.VUE_APP_COUNTLY_APP_KEY;
const SERVER_URL = process.env.VUE_APP_COUNTLY_URL;
const CONSENT_KEY = 'analytics-consent';

// EU member states and the rest of the EEA: analytics there need opt-in consent.
const CONSENT_COUNTRIES = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE',
  'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
  'IS', 'LI', 'NO'
]);

/**
 * True when both credentials were set at build time, so analytics can run at all.
 */
export const analyticsConfigured = Boolean(APP_KEY && SERVER_URL);

/**
 * Consent UI state: `prompt` while the consent banner is open, `active` while analytics
 * is running or loading in this browser.
 */
export const consentState = reactive({ prompt: false, active: false });

let countly = null;
let loading = false;
let wanted = false;
let currentPath = null;

/**
 * Reads the stored consent choice.
 *
 * @returns {string|null} 'granted', 'denied', or null when the visitor has not chosen
 */
function readChoice() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch (e) {
    return null;
  }
}

/**
 * Stores the consent choice. With storage blocked it only lasts for this page load.
 *
 * @param {string} choice 'granted' or 'denied'
 */
function saveChoice(choice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch (e) {
    return;
  }
}

/**
 * Removes everything the SDK stored for this app (device ID, queues, config).
 */
function clearCountlyStorage() {
  try {
    Object.keys(localStorage)
      .filter((key) => key.startsWith(`${APP_KEY}/`))
      .forEach((key) => localStorage.removeItem(key));
  } catch (e) {
    return;
  }
}

/**
 * Asks the server where the visitor is. An unknown location counts as needing consent,
 * because tracking someone without it is the costlier mistake.
 *
 * @returns {Promise<boolean>} true when the visitor must opt in first
 */
function needsConsent() {
  return fetch('/api/geo')
    .then((res) => res.json())
    .then(({ country }) => !country || CONSENT_COUNTRIES.has(country))
    .catch(() => true);
}

/**
 * Downloads and starts Countly once, then records the route the visitor is on.
 */
function startCountly() {
  wanted = true;
  consentState.active = true;
  if (loading) {
    return;
  }
  loading = true;

  import('countly-sdk-web')
    .then(({ default: Countly }) => {
      if (!wanted) {
        loading = false;
        return;
      }
      // The heatmap overlay served by the Countly server reads the global instance.
      window.Countly = Countly;

      Countly.init({
        app_key: APP_KEY,
        url: SERVER_URL
      });
      Countly.track_sessions();
      Countly.track_clicks();
      Countly.track_scrolls();
      Countly.track_links();
      Countly.track_errors();
      countly = Countly;
      if (currentPath) {
        Countly.track_pageview(currentPath);
      }
    })
    // A blocked or failed chunk only means this visit goes untracked.
    .catch(() => {
      loading = false;
      consentState.active = false;
    });
}

/**
 * Records a view for a route the SPA navigated to, when Countly is running.
 *
 * @param {string} path route path, used as the view name
 */
function trackView(path) {
  currentPath = path;
  if (countly) {
    countly.track_pageview(path);
  }
}

/**
 * Wires analytics into the router and starts Countly when the visitor may be tracked:
 * straight away outside the consent region, after opt-in inside it. Does nothing
 * unless both credentials were set at build time.
 *
 * @param {import('vue-router').Router} router the app router
 */
export function setupAnalytics(router) {
  if (!analyticsConfigured) {
    return;
  }
  router.afterEach((to) => trackView(to.path));

  const choice = readChoice();
  if (choice) {
    if (choice === 'granted') {
      startCountly();
    }
    return;
  }

  needsConsent().then((needed) => {
    consentState.prompt = needed;
    if (!needed) {
      startCountly();
    }
  });
}

/**
 * Stores the visitor's opt-in and starts tracking.
 */
export function grantConsent() {
  saveChoice('granted');
  consentState.prompt = false;
  startCountly();
}

/**
 * Stores the visitor's opt-out. When Countly is already running, it is stopped, its
 * stored data removed, and the page reloaded so no listener keeps sending.
 */
export function denyConsent() {
  saveChoice('denied');
  wanted = false;
  consentState.prompt = false;
  consentState.active = false;
  if (countly) {
    countly.halt();
    clearCountlyStorage();
    window.location.reload();
  }
}

/**
 * Records a custom event, when Countly is running.
 *
 * @param {string} key event name
 * @param {Object} [segmentation] event properties, never personal data
 */
export function trackEvent(key, segmentation) {
  if (countly) {
    countly.add_event({ key, count: 1, segmentation });
  }
}
