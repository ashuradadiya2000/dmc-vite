import React, { Suspense, lazy } from "react";
import { BrowserRouter } from "react-router-dom";
import store from "./redux/store";
import { persistor } from "./redux/store";
import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";
import { Slide, ToastContainer } from "react-toastify";
import { GoogleOAuthProvider } from '@react-oauth/google';
import "react-toastify/dist/ReactToastify.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'remixicon/fonts/remixicon.css';
import '@splidejs/splide/dist/css/splide.min.css';
import 'react-phone-input-2/lib/style.css';
import "react-big-calendar/lib/css/react-big-calendar.css";
import "react-color-palette/css";
import "./components/datepicker/style.css"
import "./assets/css/style.scss";
import { QueryClient, QueryClientProvider } from "react-query";
import MainLoading from "./Layout/loading";
import { IconsProvider } from "./components/icons/icons";

const App = lazy(() => import('./App'));
const queryClient = new QueryClient();

function GlobleProvider() {
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <GoogleOAuthProvider clientId={import.meta.env.VITE_APP_GOOGLE_CLIENT_ID}>
        <BrowserRouter>
          <Suspense fallback={<MainLoading />}>
            <QueryClientProvider client={queryClient}>
              
              <App />
            </QueryClientProvider>
            <ToastContainer
              position="top-right"
              autoClose={2500}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="colored"
              transition={Slide}
              icon={({ type }) => {
                if (type === "success") return IconsProvider.SuccessToastIcons;
                if (type === "error") return IconsProvider.ErrorToastIcons;
                else return "ℹ️";
              }}
            />
          </Suspense>
        </BrowserRouter>
      </GoogleOAuthProvider>
    </PersistGate>
  </Provider>
}
export default GlobleProvider