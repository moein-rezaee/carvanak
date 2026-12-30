### Service authentication

1. Use the owner session to run the operation through the panel API.
2. In remote mode the panel signs two 30-second grants for this exact method, URL and body. It sends the service JWT in `Authorization: Bearer` and the IAM grant in `Carvanak-Delegation`.
3. There is no public token endpoint. The browser never receives these tokens. Local mode uses the session directly. There is no curl command to mint this JWT. Use the panel API with your local cookie jar or OIDC session. Never extract browser credentials.

### M2M · OAuth 2.0 Client Credentials

1. On the service host, POST to the configured `TokenURL` with HTTP Basic client authentication using `ClientID` and the secret from `SecretEnv`.
2. Send form fields `grant_type=client_credentials`, `scope=${IAM_SCOPE:?}` and `resource` set to the configured `IAMURL`.
3. Send `access_token` as a Bearer token and forward the panel grant in `Carvanak-Delegation`. Service credentials alone cannot act as the owner. Addresses ending in .invalid are examples.

#### Request a token with curl

Run only on the service host. Set IAM_SCOPE to the scope granted for the target module (for example iam.users). Use the trusted HTTPS issuer and a private NETRC file (0600) containing its machine name, client ID and secret. Set TOKEN_FILE to a new file in a private directory. Delete it after use. Do not log or paste it into Scalar.

```bash
umask 077
curl -q -fsS --output "${TOKEN_FILE:?}" --proto '=https' \
  --netrc-file "${NETRC:?}" \
  --data-urlencode 'grant_type=client_credentials' \
  --data-urlencode "scope=${IAM_SCOPE:?}" \
  --data-urlencode "resource=${IAMURL:?}" "${TOKEN_URL:?}"
```

Expected response: HTTP 200 with access_token and token_type. On invalid_client or invalid_scope check the service registration. This token is for IAM only. It cannot call the panel or replace the separate signed delegation. Never send it to the example domain.
