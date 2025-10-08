# API Documentation

## POST /users/register

### Description
This endpoint registers a new user. It requires valid user data and returns a JSON object containing an authentication token and the created user object.

### Request Body
- `fullname`: Object containing:
  - `firstname` (string, required, minimum 3 characters)
  - `lastname` (string, optional, minimum 3 characters)
- `email`: Email string, required, valid email format.
- `password`: String, required, minimum 6 characters.

Example:
```json
{
  "fullname": {
    "firstname": "John",
    "lastname": "Doe"
  },
  "email": "john.doe@example.com",
  "password": "securePass123"
}
```

### Response

#### Success (201)
```json
- `user`  (object):
    - `fullname` (object).
      - `firstname` (string): User's first name(minimum 3 characters).
      - `lastname` (string): User's last name(minimum 3 characters).
    -`email` (string):User's email address(must be a valid email).
    - `password` (string): User's password (minimum 6 characters).
- `token`(string): JWT Token
```

#### Validation Error (400)
```json
{
  "errors": [
    // Array of validation error messages
  ]
}
```

### Additional Notes
- Password will not be included in the response.
- JWT token is generated using the user's `_id` and the secret from environment variables.
