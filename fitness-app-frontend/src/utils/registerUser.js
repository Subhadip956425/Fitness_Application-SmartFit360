export const registerUserIfNeeded = async (tokenData, accessToken) => {
  const payload = {
    keycloakId: tokenData.sub,
    email: tokenData.email,
    password: "keycloak", // placeholder
    firstName: tokenData.given_name || "",
    lastName: tokenData.family_name || "",
  };

  try {
    const response = await fetch("http://localhost:8080/api/users/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) throw new Error("User registration failed");

    const user = await response.json();
    console.log("✅ Registered:", user);
    localStorage.setItem("userId", user.id);
  } catch (err) {
    console.error("❌ Registration error:", err);
  }
};
