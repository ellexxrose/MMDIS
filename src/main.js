import { createApp } from "vue";
import router from "./router";
import App from "./App.vue";
import axios from "axios";

axios.defaults.headers.common["X-Requested-With"] =
    "XMLHttpRequest";

axios.defaults.headers.common["Accept"] =
    "application/json";

/*
|--------------------------------------------------------------------------
| Attach Sanctum Bearer token
|--------------------------------------------------------------------------
*/

axios.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("authToken");

        if (
            token &&
            token !== "undefined" &&
            token !== "null"
        ) {
            config.headers.Authorization =
                `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

/*
|--------------------------------------------------------------------------
| Handle expired/revoked/invalid authentication
|--------------------------------------------------------------------------
*/

axios.interceptors.response.use(
    (response) => response,

    async (error) => {
        if (error.response?.status === 401) {

            const requestUrl =
                error.config?.url || '';

            /*
            |--------------------------------------------------------------------------
            | Don't cause redirect loops on login
            |--------------------------------------------------------------------------
            */

            const isLoginRequest =
                requestUrl.includes('/api/login');

            if (!isLoginRequest) {
                localStorage.removeItem('authToken');
                localStorage.removeItem('logId');
                localStorage.removeItem('username');
                localStorage.removeItem('userRole');
                localStorage.removeItem('section');
                localStorage.removeItem('userId');
                localStorage.removeItem('allowed_sections');

                if (router.currentRoute.value.path !== '/') {
                    await router.replace('/');
                }
            }
        }

        return Promise.reject(error);
    }
);

const app = createApp(App);

app.use(router);
app.mount("#app");