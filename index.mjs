const API_KEY = "dummy-password-123";

export const handler = async () => ({
  statusCode: 200,
  headers: { "Content-Type": "text/plain" },
  body: "Key length: " + API_KEY.length,
});
