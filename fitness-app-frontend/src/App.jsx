import { Box, Button } from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "react-oauth2-code-pkce";
import { useDispatch } from "react-redux";
import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router";
import { setCredentials } from "./store/authSlice";
import ActivityForm from "./components/ActivityForm";
import ActivityList from "./components/ActivityList";
import ActivityDetail from "./components/ActivityDetail";


import { useKeycloakAuth } from "./auth/useAuth";
import { registerUserIfNeeded } from "./utils/registerUser";


const ActivitiesPage = () => {
  return (
    <Box sx={{ p: 2, border: "1px dashed grey" }}>
      {/* <ActivityForm onActivitiesAdded={() => window.location.reload()} /> */}
      <ActivityForm onActivityAdded={() => window.location.reload()} />

      <ActivityList />
    </Box>
  );
};

function App() {
  // const { token, tokenData, login, logOut, isAuthenticated } =
  //   useContext(AuthContext);
  const { token, tokenData, isAuthenticated, login, logOut } =
    useKeycloakAuth();
  const dispatch = useDispatch();
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    if (token) {
      dispatch(setCredentials({ token, user: tokenData }));
      setAuthReady(true);
    }
  }, [token, tokenData, dispatch]);

  useEffect(() => {
    if (isAuthenticated && tokenData) {
      registerUserIfNeeded(tokenData, token);
    }
  }, [isAuthenticated, tokenData]);
  

  return (
    <Router>
      {!token ? (
        <Button
          variant="contained"
          color="#dc004e"
          onClick={() => {
            login();
          }}
        >
          Login
        </Button>
      ) : (
        // <div>
        //  <pre>{JSON.stringify(tokenData, null, 2)}</pre>
        // </div>

        <Box sx={{ p: 2, border: "1px dashed grey" }}>
          <Button
            variant="contained"
            color="secondary"
            onClick={() => {
              logOut(); 
            }}
          >
            Logout
          </Button>
          <Routes>
            <Route path="/activities" element={<ActivitiesPage />} />
            <Route path="/activities/:id" element={<ActivityDetail />} />

            <Route
              path="/"
              element={
                token ? (
                  <Navigate to="/activities" replace />
                ) : (
                  <div>Welcome! Please Login</div>
                )
              }
            />
          </Routes>
        </Box>
      )}
    </Router>
  );
}

export default App;
