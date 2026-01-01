"use client";

import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import {store,persistor} from "../_store/store"
import { Loader2 } from "lucide-react";

export default function ReduxReducer({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <PersistGate loading={<Loader2 className="animate-spin" />} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}