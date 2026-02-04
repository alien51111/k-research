# GCP Deployment Environment Variables Guide

This guide explains how to configure environment variables for deploying your Kapita Research website on Google Cloud Platform (GCP).

## Required Environment Variables

### Core Application Variables

**PAYLOAD_SECRET** (Required)

- Description: Secret key for Payload CMS initialization
- Required: Yes
- Example: `your-very-secure-random-string-here`
- Generate with: `openssl rand -base64 32`

**DATABASE_URI** (Required)

- Description: MongoDB connection string
- Required: Yes
- Example: `mongodb://username:password@host:port/database`
- For MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/database`

**NEXT_PUBLIC_SITE_URL** (Recommended)

- Description: Your site's public URL
- Required: No (defaults to https://research.kapita.iq)
- Example: `https://your-domain.com`

**NEXT_PUBLIC_API_URL** (Recommended)

- Description: Your API's public URL
- Required: No (defaults to https://research.kapita.iq/)
- Example: `https://your-domain.com/`

### Email Configuration (Optional)

**MAILERSEND_API_TOKEN**

- Description: MailerSend API token for email functionality
- Required: Only if using contact forms
- Get from: [MailerSend Dashboard](https://www.mailersend.com/)

**MAIL_FROM**

- Description: From email address for outgoing emails
- Required: Only if using email functionality
- Example: `noreply@your-domain.com`

**MAIL_TO**

- Description: Destination email address for contact form submissions
- Required: Only if using contact forms
- Example: `contact@your-domain.com`

### Google Cloud Storage (Optional)

If you want to use Google Cloud Storage for file uploads, configure these:

**GCS_BUCKET**

- Description: Google Cloud Storage bucket name
- Required: Only if using GCS storage
- Example: `your-bucket-name`

**GCS_PROJECT_ID**

- Description: Your GCP project ID
- Required: Only if using GCS storage
- Example: `your-project-id`

**GCS_PRIVATE_KEY_ID**

- Description: Service account private key ID
- Required: Only if using GCS storage

**GCS_PRIVATE_KEY**

- Description: Service account private key (Base64 encoded)
- Required: Only if using GCS storage

**GCS_CLIENT_EMAIL**

- Description: Service account email
- Required: Only if using GCS storage
- Example: `service-account@your-project.iam.gserviceaccount.com`

**GCS_CLIENT_ID**

- Description: Service account client ID
- Required: Only if using GCS storage

**GCS_UNIVERSE_DOMAIN**

- Description: Universe domain for GCS
- Required: Only if using GCS storage
- Default: `googleapis.com`

## Setting Environment Variables in GCP

### Method 1: Cloud Run (Recommended)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to Cloud Run
3. Select your service or create a new one
4. Click "Edit & Deploy New Revision"
5. Go to "Variables & Secrets" tab
6. Add your environment variables:

```bash
PAYLOAD_SECRET=your-secret-here
DATABASE_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_API_URL=https://your-domain.com/
```

### Method 2: Cloud Build (for build-time variables)

Create a `cloudbuild.yaml` file in your project root:

```yaml
steps:
  - name: "gcr.io/cloud-builders/docker"
    args: ["build", "-t", "gcr.io/$PROJECT_ID/your-app", "."]
    env:
      - "PAYLOAD_SECRET=${_PAYLOAD_SECRET}"
      - "DATABASE_URI=${_DATABASE_URI}"
      - "NEXT_PUBLIC_SITE_URL=${_NEXT_PUBLIC_SITE_URL}"
      - "NEXT_PUBLIC_API_URL=${_NEXT_PUBLIC_API_URL}"

substitutions:
  _PAYLOAD_SECRET: "your-secret-here"
  _DATABASE_URI: "your-database-uri"
  _NEXT_PUBLIC_SITE_URL: "https://your-domain.com"
  _NEXT_PUBLIC_API_URL: "https://your-domain.com/"
```

### Method 3: Environment File (local development)

Create a `.env.local` file in your project root:

```bash
# Core variables
PAYLOAD_SECRET=your-secret-here
DATABASE_URI=mongodb://localhost:27017/your-db

# Public URLs
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3000/

# Email (optional)
MAILERSEND_API_TOKEN=your-mailersend-token
MAIL_FROM=noreply@localhost
MAIL_TO=test@localhost

# GCS (optional)
GCS_BUCKET=your-bucket
GCS_PROJECT_ID=your-project
# ... other GCS variables
```

## Troubleshooting

### Build Failures

**Error: `PAYLOAD_SECRET is required`**

- Ensure `PAYLOAD_SECRET` is set in your build environment
- The sitemap generation now handles missing secrets gracefully during build

**Sass Deprecation Warnings**

- These are warnings from PayloadCMS dependencies
- They won't break your build but may appear in logs
- The build configuration suppresses these warnings

### Runtime Issues

**Database Connection Errors**

- Verify your `DATABASE_URI` is correct
- Ensure your database allows connections from GCP IP ranges
- Check if you need to whitelist specific IPs in MongoDB Atlas

**File Upload Issues**

- Verify all GCS environment variables are set correctly
- Ensure your service account has proper permissions
- Check bucket policies and CORS settings

## Security Best Practices

1. **Never commit environment variables to version control**
2. **Use Google Secret Manager for sensitive data**
3. **Rotate secrets regularly**
4. **Use least-privilege service accounts**
5. **Enable audit logging for environment variable access**

## Minimal Configuration for Basic Deployment

For a basic deployment without file uploads or email:

```bash
PAYLOAD_SECRET=your-very-secure-random-string
DATABASE_URI=mongodb+srv://user:pass@cluster.mongodb.net/database
```

This minimal configuration will allow your site to build and run successfully on GCP.
