# AWS Secrets Demo

A small AWS Lambda function (Node.js) served through a public Function URL.
The API key is stored in AWS Secrets Manager and read at runtime using the
function's IAM execution role. No secret is stored in this repository.

- Compute: AWS Lambda + Function URL (eu-north-1)
- Secret store: AWS Secrets Manager (`api-key`)
- Access: IAM execution role with `secretsmanager:GetSecretValue`
