import { useRoutes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./contexts/AuthContext";
import { ApiLoadingProvider } from "./contexts/ApiLoadingContext";
import { ApiLoadingConnector } from "./components/ApiLoadingConnector";
import { GlobalLoadingIndicator } from "./components/GlobalLoadingIndicator";
import routes from "./routes";
import "./App.css";

function App() {
  const element = useRoutes(routes);

  return (
    <ApiLoadingProvider>
      <AuthProvider>
        <ApiLoadingConnector />
        <GlobalLoadingIndicator />
        
        <Toaster 
          position="top-right" 
          reverseOrder={false} 
          toastOptions={{
            duration: 4000,
          }}
        />
        
        {element}
      </AuthProvider>
    </ApiLoadingProvider>
  );
}

export default App;