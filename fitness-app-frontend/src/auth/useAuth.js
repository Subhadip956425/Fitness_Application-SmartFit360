import { useAuth } from "react-oauth2-code-pkce";

export const useKeycloakAuth = () => {
  const { token, tokenData, isAuthenticated } = useAuth();
  return { token, tokenData, isAuthenticated };
};
