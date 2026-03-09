import { InfisicalSDK } from "@infisical/sdk";

let client;

export async function getInfisicalClient() {
  if (client) return client

  client = new InfisicalSDK({
    siteUrl: "https://app.infisical.com"
  });

  await client.auth().universalAuth.login({
    clientId: process.env.INFISICAL_UNIVERSAL_AUTH_CLIENT_ID,
    clientSecret: process.env.INFISICAL_UNIVERSAL_AUTH_CLIENT_SECRET
  });

  return client;
}

export async function getSecretByName(secretName) {
  const infisical = await getInfisicalClient();

  const secret = await infisical.secrets().getSecret({
    projectId: process.env.INFISICAL_PROJECT_ID,
    environment: process.env.INFISICAL_ENV_SLUG || "dev",
    secretName,
    secretPath: "/backend"
  });

  return secret.secretValue;
}