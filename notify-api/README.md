# Companion Notify API

This is a Vercel-compatible API for handling notifications from the LOKUS HUB companion script.

## Deployment to Vercel

1. Install Vercel CLI: `npm install -g vercel`
2. Login: `vercel login`
3. Deploy: `vercel` (in this directory)
4. Follow the prompts.

After deployment, Vercel will give you a URL like `https://your-project.vercel.app`.

Update the `apiUrl` in `api.js` (the local server) or in the companion script to point to `https://your-project.vercel.app/api/notify`.

## Environment Variables

You can add a Discord webhook URL as an environment variable in Vercel dashboard:
- `DISCORD_WEBHOOK_URL`: Your Discord webhook for notifications.

Uncomment the Discord code in `api/notify.js` to enable sending notifications to Discord.

## API Endpoint

- **URL**: `/api/notify`
- **Method**: POST
- **Body**: JSON with `action`, `gamepassId`, `playerId`, `timestamp`

Example response: `{ "success": true, "message": "Notification logged" }`