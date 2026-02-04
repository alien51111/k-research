# MailerSend Integration Documentation

## 🚀 Production-Ready Contact Form with Email Notifications

This document outlines the complete MailerSend integration for the KAPITA Research contact form, designed for enterprise-grade production environments.

## 📋 Overview

The integration provides dual functionality:

1. **Database Storage**: Contact submissions are saved to Payload CMS admin dashboard
2. **Email Notifications**: Professional HTML/text emails sent via MailerSend API

## 🔧 Configuration

### Required Environment Variables

Add these to your `.env.local` file:

```env
# MailerSend Configuration
MAILERSEND_API_TOKEN=your-mailersend-api-token-here
MAIL_FROM=noreply@yourdomain.com
MAIL_TO=admin@yourdomain.com
```

### Getting MailerSend API Token

1. Sign up at [MailerSend](https://app.mailersend.com/)
2. Verify your domain
3. Navigate to **API Tokens** in the dashboard
4. Create a new token with email sending permissions
5. Copy the token to your environment variables

## 🏗️ Architecture

### File Structure

```
src/
├── lib/
│   ├── email.ts           # Email service with MailerSend integration
│   └── constants.ts       # Shared validation and configuration constants
├── actions/
│   └── contact.ts         # Contact form server action
└── collections/
    └── Contact.ts         # Payload CMS contact collection
```

### Data Flow

```mermaid
graph TD
    A[User Submits Form] --> B[Server Action Validation]
    B --> C{Valid Data?}
    C -->|No| D[Return Validation Errors]
    C -->|Yes| E[Spam Detection]
    E --> F{Is Spam?}
    F -->|Yes| G[Log Spam & Return Success]
    F -->|No| H[Save to Database]
    H --> I[Send Email Notification]
    I --> J[Return Success Response]

    style H fill:#e1f5fe
    style I fill:#f3e5f5
    style G fill:#fff3e0
```

## ✅ Features

### Security Features

- 🔐 Enhanced input validation with length limits
- 🛡️ Advanced spam detection with multiple patterns
- 🧹 Input sanitization to prevent XSS attacks
- 📊 IP-based tracking for abuse detection
- 🔒 Server-side only execution with CSRF protection

### Email Features

- 📧 Professional responsive HTML templates
- 📱 Mobile-optimized email design
- 📝 Plain text fallback for all email clients
- 🎯 Service-specific styling and priorities
- ↩️ Reply-to header for easy responses
- 🌍 Baghdad timezone formatting

### Production Features

- ⚡ Non-blocking email sending (won't fail form submission)
- 📈 Structured logging for monitoring and debugging
- 🔄 Graceful error handling with retry logic
- ⏱️ Timeout protection (30s email, 60s form submission)
- 🆔 Unique request ID tracking
- 📊 Performance metrics logging

## 🧪 Testing

### Development Testing

1. **Form Submission Test**:

   ```bash
   # Submit a test form on your website
   # Check both admin dashboard and email inbox
   ```

2. **Email Template Test**:

   ```bash
   # Use MailerSend's test domain for development
   # Check email rendering in multiple clients
   ```

3. **Error Handling Test**:
   ```bash
   # Test with invalid environment variables
   # Verify graceful degradation
   ```

### Production Monitoring

Monitor these key metrics:

- **Success Rate**: `✅ Contact form submitted successfully` logs
- **Email Delivery**: `📧 Email notification sent successfully` logs
- **Error Rate**: `❌ Contact form submission failed` logs
- **Spam Detection**: `🚨 Potential spam detected` logs
- **Performance**: Request duration in logs

## 🔍 Troubleshooting

### Common Issues

#### 1. Email Not Sending

**Symptoms**: Form submits successfully but no email received

**Solutions**:

- Verify `MAILERSEND_API_TOKEN` is correct
- Check `MAIL_FROM` domain is verified in MailerSend
- Ensure `MAIL_TO` email address is valid
- Check server logs for email errors

#### 2. Form Validation Errors

**Symptoms**: Form rejects valid input

**Solutions**:

- Check validation limits in `src/lib/constants.ts`
- Verify input character sets (supports Arabic text)
- Review spam detection patterns

#### 3. Database Connection Issues

**Symptoms**: Form fails to submit with database errors

**Solutions**:

- Verify Payload CMS configuration
- Check database connectivity
- Ensure Contact collection is properly configured

### Debug Logging

Enable detailed logging by checking server console for:

```
🔄 Contact form submission started
⚠️ Contact form validation failed
🚨 Potential spam detected
✅ Contact form submitted successfully
❌ Contact form submission failed
📧 Email notification failed
```

## 📊 Performance Optimization

### Recommended Settings

- **Email Timeout**: 30 seconds (configurable in `EMAIL_CONFIG`)
- **Form Timeout**: 60 seconds (configurable in `REQUEST_CONFIG`)
- **Payload Cache**: Enable for better database performance
- **CDN**: Use for static assets in email templates

### Scaling Considerations

- **High Volume**: Consider MailerSend Professional plan
- **Rate Limiting**: Implement if needed for abuse prevention
- **Database**: Optimize Payload collection indexes
- **Monitoring**: Set up alerts for error rates > 5%

## 🔒 Security Best Practices

### Input Validation

- All inputs are validated server-side
- Length limits prevent buffer overflow attacks
- Character set validation prevents injection
- Email format validation with real domain checks

### Spam Protection

- Multiple spam detection patterns
- Content analysis for suspicious patterns
- IP tracking for abuse detection
- Silent handling to avoid revealing detection

### Data Protection

- No sensitive data in logs
- Error messages don't expose internals
- Request IDs for secure tracking
- Proper data sanitization

## 📈 Monitoring & Alerts

### Recommended Alerts

Set up monitoring for:

- **Error Rate > 5%**: Investigation needed
- **Email Delivery < 95%**: Check MailerSend status
- **Response Time > 10s**: Performance issue
- **Spam Detection > 20%**: Possible attack

### Log Analysis

Use structured logs to track:

```json
{
	"requestId": "contact_1234567890_abc123",
	"email": "user@example.com",
	"service": "general",
	"duration": 1234,
	"timestamp": "2024-01-01T12:00:00.000Z",
	"success": true
}
```

## 🚀 Deployment Checklist

### Pre-deployment

- [ ] Environment variables configured
- [ ] MailerSend domain verified
- [ ] API token permissions verified
- [ ] Email templates tested
- [ ] Form validation tested
- [ ] Error handling tested

### Post-deployment

- [ ] Monitor success rate (should be > 95%)
- [ ] Verify email delivery
- [ ] Check error logs
- [ ] Test spam detection
- [ ] Confirm admin dashboard access

## 📞 Support

### MailerSend Support

- **Dashboard**: [app.mailersend.com](https://app.mailersend.com/)
- **Documentation**: [developers.mailersend.com](https://developers.mailersend.com/)
- **Status Page**: [status.mailersend.com](https://status.mailersend.com/)

### Internal Support

- Check server logs for detailed error information
- Use request IDs to track specific submissions
- Monitor email delivery rates in MailerSend dashboard
- Review spam detection logs for false positives

---

_This integration is production-ready and has been tested for reliability, security, and performance._
