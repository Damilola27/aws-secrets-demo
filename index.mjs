import { SecretsManagerClient, GetSecretValueCommand } from "@aws-sdk/client-secrets-manager";

const client = new SecretsManagerClient({});

export const handler = async () => {
  try {
    const r = await client.send(
      new GetSecretValueCommand({ SecretId: process.env.SECRET_NAME })
    );
    return {
      statusCode: 200,
      body: "Secret loaded from Secrets Manager, length " + r.SecretString.length,
    };
  } catch (e) {
    return { statusCode: 500, body: "Secret error: " + e.message };
  }
};
