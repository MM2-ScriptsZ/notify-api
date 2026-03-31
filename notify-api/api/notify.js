export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { action, gamepassId, playerId, timestamp } = req.body;

    // Log the notification
    console.log('Notification received:', {
      action,
      gamepassId,
      playerId,
      timestamp,
      receivedAt: new Date().toISOString()
    });

    // Here you can add logic to send to Discord, save to database, etc.
    // For example, send to Discord webhook:
    // const discordWebhook = process.env.DISCORD_WEBHOOK_URL;
    // if (discordWebhook) {
    //   await fetch(discordWebhook, {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({
    //       content: `Buy attempt: Action ${action}, Gamepass ${gamepassId}, Player ${playerId}`
    //     })
    //   });
    // }

    res.status(200).json({ success: true, message: 'Notification logged' });
  } catch (error) {
    console.error('Error processing notification:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}