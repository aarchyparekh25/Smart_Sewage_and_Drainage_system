## Environment Variables

Create a `.env` file in `backend/` with:

```
MONGODB_URI=mongodb://localhost:27017/sewage
JWT_SECRET=replace-with-strong-secret

# SMTP settings for alert emails
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=apikey_or_username
SMTP_PASS=secret_password
SMTP_FROM="Sewage Monitor <alerts@example.com>"
```

These are used by `utils/mailer.js` and the sensor alert logic in `controller/sensor.Controller.js`.


