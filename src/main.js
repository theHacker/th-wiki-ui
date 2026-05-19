import '@fortawesome/fontawesome-free/css/fontawesome.css';
import '@fortawesome/fontawesome-free/css/solid.css';
import './style/style.scss';

import './polyfills';
import {createApp} from 'vue';
import {createHead} from '@unhead/vue/client';
import App from './App.vue';
import router from './router';
import mermaid from "mermaid";

const app = createApp(App);
const head = createHead({
    init: [
        {
            titleTemplate: title => title ? `${title} · tH-Wiki` : 'tH-Wiki'
        }
    ]
});

app.use(head);
app.use(router);

app.config.errorHandler = (err, _instance, _info) => {
    // Silk browser has no dev console. Use an alert() for that.
    // See https://docs.aws.amazon.com/silk/latest/developerguide/user-agent.html for userAgent.
    if (/\WSilk\//i.test(navigator.userAgent)) {
        alert("Caught error (since this is Silk browser, we use alert()):\n" + err);
    }
};

app.mount('#app');

mermaid.initialize({
    theme: 'dark'
});
