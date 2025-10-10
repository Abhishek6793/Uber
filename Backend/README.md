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

## `/users/login` Enpoint

### Description

Authenticates a user using their email and password, returning a JWT token upon successful login

### HTTP Method

`POST`

### Enpoint 

`/users/login`

### Request Body

The request body should be in JSON format an include the following fields:

- `email` (string):user's email address(must be a valid email).
- `password` (string):User's password(minimum 6 characters).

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
## `/users/profile` Endpoint

### Description 

Retrieves the profile information of the currently authenticated user.

### HTTP Method

`GET`

### Authentication

Requires a valid JWT token in the Authorization header.
`Authorization: Bearer <token>`

### Example Response

```json
- `user`  (object):
    - `fullname` (object).
      - `firstname` (string): User's first name(minimum 3 characters).
      - `lastname` (string): User's last name(minimum 3 characters).
    -`email` (string):User's email address(must be a valid email).
    
```

## `/users/logout` Enpoint

### Description

Logout the current user and blacklist the token provided in cookie or headers

### HTTP Method

`GET`

### Authentication

Require a valid JWT token in the Authentication header or cookie:







