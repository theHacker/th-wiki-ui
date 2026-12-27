import '@fortawesome/fontawesome-free/css/fontawesome.css';
import '@fortawesome/fontawesome-free/css/solid.css';
import './style/style.scss';

import './polyfills';
import {createApp} from 'vue';
import {createHead} from '@unhead/vue/client';
import App from './App.vue';
import router from './router';
import mermaid from "mermaid";

let developmentStage = '';
if (process.env.NODE_ENV === 'development') {
    developmentStage = 'Development';
} else if (window.env.DEVELOPMENT_STAGE || import.meta.env.VITE_DEVELOPMENT_STAGE) {
    developmentStage = window.env.DEVELOPMENT_STAGE || import.meta.env.VITE_DEVELOPMENT_STAGE;
}

const appName = 'tH-Wiki';
const suffixAppName = appName + ((developmentStage !== '') ? ` (${developmentStage})` : '');

const app = createApp(App);
const head = createHead({
    init: [
        {
            titleTemplate: title => title ? `${title} · ${suffixAppName}` : suffixAppName
        }
    ]
});

app.use(head);
app.use(router);

app.config.errorHandler = (err, instance, info) => {
    // Silk browser has no dev console. Use an alert() for that.
    // See https://docs.aws.amazon.com/silk/latest/developerguide/user-agent.html for userAgent.
    if (/\WSilk\//i.test(navigator.userAgent)) {
        alert("Caught error (since this is Silk browser, we use alert()):\n" + err);
    } else {
        console.error('[Vue errorHandler]', err, 'Instance:', instance, 'Info:', info);
    }
};

app.mount('#app');

mermaid.initialize({
    theme: 'dark'
});
