# Architecture

```text
React (Vite, port 5173)
   | fetch + Bearer JWT
   v
Express REST API (port 5000)
   |-- auth routes -> auth controller -> User model
   |-- task routes -> task controller -> Task model
   |-- AI route -> AI controller -> AI service -> mock or Groq
   |
   v
MongoDB
```

The browser stores the JWT in localStorage for this starter implementation. The server hashes passwords, signs tokens, verifies authentication, and scopes task operations to the authenticated user. For a production deployment, consider secure httpOnly cookies, CSRF protections, stronger schema-level allowlists for update payloads, automated tests, structured logging, and stricter deployment CORS settings.
