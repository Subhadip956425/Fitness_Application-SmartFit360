import React from "react";
import { AuthProvider } from "react-oauth2-code-pkce";
import { BrowserRouter } from "react-router";

const clientId = "<your-client-id>";
const authUrl =
  "http://localhost:8080/realms/<realm-name>/protocol/openid-connect/auth";
const tokenUrl =
  "http://localhost:8080/realms/<realm-name>/protocol/openid-connect/token";

export const AppAuthProvider = ({ children }) => {
  return (
    <AuthProvider
      authConfig={{
        clientId,
        authorizationEndpoint: authUrl,
        tokenEndpoint: tokenUrl,
        redirectUri: window.location.origin,
        scope: "openid profile email",
      }}
    >
      <BrowserRouter>{children}</BrowserRouter>
    </AuthProvider>
  );
};
