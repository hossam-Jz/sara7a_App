# sara7a_App

A REST API for sending anonymous messages, built with Express 5, MongoDB (Mongoose) and Redis.

It covers a full auth flow (signup with email OTP, email confirmation, login, Google sign-in, forget/reset password, logout, logout that revokes the token in Redis, refresh token) and a message inbox with pagination.

## Requirements

- Node.js 20 or newer
- MongoDB running locally or a connection string
- Redis running locally or a connection string
- A Gmail account with an app password, used to send the OTP emails
- A Google OAuth client ID, only needed for `/api/auth/social-login`

## Setup

```bash
git clone https://github.com/hossam-Jz/sara7a_App.git
cd sara7a_App
npm install
cp .env.example src/config/dev.env   # then fill in the values
npm start
```

`npm start` runs the server; `npm run dev` runs it with `node --watch` so it restarts when you change a file. It listens on `http://localhost:PORT` (3000 by default).

`.env.example` lists every variable the app reads. The real file lives at `src/config/dev.env` and is git-ignored, never commit it.

## Endpoints

### Auth - `/api/auth`

| Method | Path | Body | Notes |
| --- | --- | --- | --- |
| POST | `/signup` | userName, email, password, phone, gender | sends an OTP to the email |
| PATCH | `/confirmEmail` | email, otp | confirms the account |
| POST | `/login` | email, password | returns `accessToken` and `refreshToken` |
| POST | `/refresh-token` | - | send the refresh token in the header, returns a new pair |
| POST | `/social-login` | idToken | Google sign-in |
| PATCH | `/forgetPassword` | email | sends a reset OTP |
| PATCH | `/resetPassword` | email, otp, newPassword, confirmPassword | |
| POST | `/logout` | `flag`: `logout` or `logoutFromAllDevices`, anything else is a 400 |
| POST | `/logout-with-redis` | - | revokes the access token in Redis |

### Users - `/api/user`

| Method | Path | Notes |
| --- | --- | --- |
| POST | `/profile` | my profile |
| PATCH | `/upload-file` | profile picture, field name `attachment` |
| PATCH | `/upload-video` | up to 5 videos, field name `attachment` |
| PATCH | `/upload-cover-images` | up to 5 images, field name `attachment` |
| PATCH | `/update-Password` | oldPassword, newPassword |
| PATCH | `/:userId?/freeze-account` | freeze my account, or any account if admin |
| PATCH | `/:userId?/restore-account` | restore a frozen account |
| DELETE | `/:userId/delete-account` | admin only |

### Messages - `/api/message`

| Method | Path | Notes |
| --- | --- | --- |
| POST | `/send-message/:receiverId` | body: content. Needs a token; the sender is taken from it |
| GET | `/?page=1&limit=10` | my inbox, paginated |
| PATCH | `/:messageId/read` | toggle read |
| PATCH | `/:messageId/favorite` | toggle favourite |

## Response shapes

Success: `{ "message": "Done", "data": { ... } }`. The auth endpoints are the exception and return their payload at the top level, as they always have.

Errors: `{ "message": "...", "stack": "...", "extra": ... }` with the status set by the exception: 400 bad request, 401 unauthorized, 403 forbidden, 404 not found, 409 conflict, 429 rate limited, 500 anything unhandled.

The inbox answers with the messages plus `pagination: { currentPage, totalPages, totalMessages }`.

## What changed in the last cleanup pass

These are breaking, so a saved Postman request or a client needs updating:

- `DELETE /api/user/:userId/dard-Dlete-account` is now `DELETE /api/user/:userId/delete-account`.
- `POST /api/auth/logout-With-Redis` is now `POST /api/auth/logout-with-redis`.
- `PATCH /api/message/:messageId/favotite` is now `PATCH /api/message/:messageId/favorite`.
- `PATCH /api/user/:userId/resotre-account` is now `PATCH /api/user/:userId/restore-account`.
- `POST /api/message/send-message/:receiverId` now requires an access token, takes the sender from that token, and stores it as `senderId`. **Messages created before this change have no sender**, so they come back without one; they are still readable.
- `POST /api/auth/logout` needs a valid `flag`; an unknown one is a 400 instead of a 200 that did nothing.
- The inbox default page size is 10 instead of 2.

## Auth header

Protected routes expect the token in the `Authorization` header as `USER <token>` or `ADMIN <token>` for admin tokens. The prefix picks which secret is used to verify the signature.

### Refresh flow

1. `POST /api/auth/login` returns `{ accessToken, refreshToken }`.
2. When the access token expires, call `POST /api/auth/refresh-token` with `Authorization: USER <refreshToken>`.
3. The endpoint verifies the refresh token, rejects it if its `jti` is revoked, revokes the token it just used so it cannot be replayed, and returns a new `{ accessToken, refreshToken }`.

## Project structure

```
index.js                 entry point
app.controller.js        express app: middleware, routers, error handler
src/config/              env loading
src/DB/                  mongo connection, redis connection, repository helpers
src/DB/Models/           mongoose models
src/Modules/             auth, users, messages (controller + service + validation per module)
src/Middlewares/         authentication, authorization, validation, rate limit
src/Utils/               token, hashing, encryption, email, multer, responses
src/uploads/             uploaded files (git-ignored)
```
