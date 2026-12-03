// One-time setup: open  https://YOUR-SITE.netlify.app/.netlify/functions/setup
const crypto = require('crypto');
const tg = (method, body) =>
  fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/${method}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  }).then((r) => r.json());

exports.handler = async (event) => {
  const { BOT_TOKEN, URL } = process.env;
  if (!BOT_TOKEN) return { statusCode: 500, body: 'Add BOT_TOKEN in Netlify environment variables, then redeploy.' };
  const WEBHOOK_SECRET = crypto.createHash('sha256').update(String(BOT_TOKEN)).digest('hex');

  const webhook = await tg('setWebhook', {
    url: `${URL}/.netlify/functions/telegram`,
    secret_token: WEBHOOK_SECRET,
    allowed_updates: ['message', 'callback_query'],
    drop_pending_updates: true,
  });
  const commands = await tg('setMyCommands', {
    commands: [
      { command: 'start', description: 'Open the main menu' },
      { command: 'jobs', description: 'Discover job openings' },
      { command: 'fresher', description: 'Fresher jobs' },
      { command: 'internships', description: 'Internships' },
      { command: 'wfh', description: 'Work-from-home jobs' },
      { command: 'resume', description: 'Resume tips' },
      { command: 'interview', description: 'Interview preparation' },
      { command: 'about', description: 'About KaamKlick' },
    ],
  });
  const me = await tg('getMe', {});
  let channelCheck = 'CHANNEL not set: force-join is OFF';
  if (process.env.CHANNEL && me.result) {
    const r = await tg('getChatMember', { chat_id: process.env.CHANNEL, user_id: me.result.id });
    channelCheck = r.ok
      ? (['administrator', 'creator'].includes(r.result.status)
          ? 'OK: bot is an admin of the channel, force-join is ON'
          : 'Bot is in the channel but is NOT an admin. Make it an admin.')
      : 'FAILED: ' + r.description + ' (check CHANNEL value and add the bot as channel admin)';
  }
  return {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ bot: me.result && me.result.username, webhook, commands, channelCheck }, null, 2),
  };
};
