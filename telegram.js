// KaamKlick Telegram bot: Netlify Function webhook (no dependencies, Node 18+)
const crypto = require('crypto');
const TOKEN = () => process.env.BOT_TOKEN;
const SECRET = () => crypto.createHash('sha256').update(String(process.env.BOT_TOKEN)).digest('hex');
const SITE = () => process.env.URL || 'https://kaamklick.netlify.app';

const tg = (method, body) =>
  fetch(`https://api.telegram.org/bot${TOKEN()}/${method}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  }).then((r) => r.json());

const esc = (s = '') => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const cb = (text, data) => ({ text, callback_data: data });
const url = (text, u) => ({ text, url: u });
const BACK = [cb('⬅️ Main menu', 'home')];

const SCAM =
  '\n\n⚠️ <b>Stay safe:</b> a real employer never asks for a registration fee, security deposit or training charges. If someone does, walk away.';

const screens = {
  home: (name) => ({
    text:
      `🚀 <b>Namaste${name ? ', ' + esc(name) : ''}! Welcome to KaamKlick.</b>\n\n` +
      'Your next career opportunity is just one klick away.\n' +
      'Find job openings, fresher roles, internships, work-from-home jobs, resume tips and interview preparation, all in one place.\n\n' +
      '🇮🇳 <i>Made for Indian job seekers.</i>\n<b>KaamKlick – Ek Klick, Naya Career!</b>\n\nChoose an option below 👇',
    kb: [
      [cb('💼 Discover Jobs', 'jobs'), cb('🎓 Fresher Jobs', 'fresher')],
      [cb('🧑‍💻 Internships', 'internships'), cb('🏠 Work From Home', 'wfh')],
      [cb('📄 Resume Tips', 'resume'), cb('🎯 Interview Prep', 'interview')],
      [url('🌐 Visit website', SITE())],
    ],
  }),

  jobs: () => ({
    text:
      '💼 <b>Discover Jobs</b>\n\nTrusted portals to search openings across India. Filter by city, experience and salary, and apply directly on the portal.\n\n' +
      '💡 <b>Tip:</b> set job alerts on 2–3 portals so new openings reach you first.' + SCAM,
    kb: [
      [url('Naukri', 'https://www.naukri.com'), url('LinkedIn Jobs', 'https://www.linkedin.com/jobs/')],
      [url('Indeed India', 'https://in.indeed.com'), url('foundit', 'https://www.foundit.in')],
      [url('apna', 'https://apna.co/jobs'), url('NCS (Govt.)', 'https://www.ncs.gov.in')],
      BACK,
    ],
  }),

  fresher: () => ({
    text:
      '🎓 <b>Fresher Jobs</b>\n\nStarting out? These platforms list entry-level roles, campus drives and walk-ins.\n\n' +
      '✅ Keep your resume to one page\n✅ Add projects, certifications and internships\n✅ Apply early. Fresher openings fill fast.' + SCAM,
    kb: [
      [url('FreshersWorld', 'https://www.freshersworld.com'), url('Unstop', 'https://unstop.com')],
      [url('Internshala Jobs', 'https://internshala.com/fresher-jobs'), url('LinkedIn', 'https://www.linkedin.com/jobs/')],
      BACK,
    ],
  }),

  internships: () => ({
    text:
      '🧑‍💻 <b>Internships</b>\n\nBuild real experience while you study or after graduation.\n\n' +
      '✅ Prefer internships with a clear project and a mentor\n✅ Ask for a certificate and a recommendation letter at the end\n✅ Many internships convert to full-time offers' + SCAM,
    kb: [
      [url('Internshala', 'https://internshala.com/internships'), url('AICTE Internship', 'https://internship.aicte-india.org')],
      [url('Unstop', 'https://unstop.com/internships'), url('LinkedIn', 'https://www.linkedin.com/jobs/internship-jobs/')],
      BACK,
    ],
  }),

  wfh: () => ({
    text:
      '🏠 <b>Work From Home</b>\n\nRemote and work-from-home openings in tech, content, support, sales and more.\n\n' +
      '✅ Check the company website and LinkedIn page before applying\n✅ Be wary of "earn from home" offers with no interview' + SCAM,
    kb: [
      [url('Internshala WFH', 'https://internshala.com/work-from-home-jobs'), url('Naukri WFH', 'https://www.naukri.com/work-from-home-jobs')],
      [url('Wellfound', 'https://wellfound.com/jobs'), url('LinkedIn Remote', 'https://www.linkedin.com/jobs/remote-jobs/')],
      BACK,
    ],
  }),

  resume: () => ({
    text:
      '📄 <b>Resume Tips</b>\n\n' +
      '1️⃣ <b>One page</b> for freshers, two at most with experience. Save as PDF.\n' +
      '2️⃣ <b>Header:</b> name, phone, professional email, LinkedIn or GitHub. Photo, date of birth and father’s name are not needed.\n' +
      '3️⃣ <b>Summary:</b> two lines on who you are and the role you want.\n' +
      '4️⃣ <b>Bullets:</b> action verb + what you did + result. "Built a billing sheet that cut manual work by 40%."\n' +
      '5️⃣ <b>Keywords:</b> mirror the skills in the job description so you pass ATS filters.\n' +
      '6️⃣ <b>Freshers:</b> lead with projects, internships and skills, then education with CGPA or %.\n' +
      '7️⃣ <b>File name:</b> <code>Name_Role.pdf</code>. Proofread twice.',
    kb: [[cb('🎯 Interview Prep', 'interview')], BACK],
  }),

  interview: () => ({
    text:
      '🎯 <b>Interview Prep</b>\n\nPick a topic:',
    kb: [
      [cb('🗣 Common questions', 'iv_questions'), cb('⭐ STAR method', 'iv_star')],
      [cb('✅ Day-before checklist', 'iv_checklist'), cb('💰 Salary talk', 'iv_salary')],
      BACK,
    ],
  }),

  iv_questions: () => ({
    text:
      '🗣 <b>Questions you will almost always get</b>\n\n' +
      '• Tell me about yourself. (60–90 seconds: background, skills, why this role)\n' +
      '• Why do you want to join our company?\n' +
      '• What are your strengths and one weakness you are working on?\n' +
      '• Describe a challenge you solved.\n' +
      '• Where do you see yourself in 3–5 years?\n' +
      '• Why should we hire you?\n' +
      '• Do you have any questions for us?\n\n' +
      'Always keep one or two good questions ready, such as the team’s goals or what success looks like in the first 90 days.',
    kb: [[cb('⬅️ Interview Prep', 'interview')], BACK],
  }),

  iv_star: () => ({
    text:
      '⭐ <b>The STAR method</b>\n\nUse it for "tell me about a time when…" questions.\n\n' +
      '<b>S</b>ituation: set the scene in one line\n<b>T</b>ask: what you were responsible for\n<b>A</b>ction: what <i>you</i> did, step by step\n<b>R</b>esult: the outcome, with numbers if possible\n\n' +
      'Keep each answer under two minutes.',
    kb: [[cb('⬅️ Interview Prep', 'interview')], BACK],
  }),

  iv_checklist: () => ({
    text:
      '✅ <b>Day-before checklist</b>\n\n' +
      '• Read the job description and the company’s website\n• Print or save 2 copies of your resume\n• Keep ID proof and certificates ready\n• Test your internet, camera and mic for online rounds\n• Plan your route and reach 15 minutes early\n• Sleep well. It helps more than last-minute cramming.',
    kb: [[cb('⬅️ Interview Prep', 'interview')], BACK],
  }),

  iv_salary: () => ({
    text:
      '💰 <b>Salary talk</b>\n\n' +
      '• Research the market range for the role and city first\n• Give a range, not a single number\n• Ask for the CTC breakdown: fixed, variable, bonus and benefits\n• Clarify the notice period, probation and joining date\n• Get the offer in writing before you resign from your current job',
    kb: [[cb('⬅️ Interview Prep', 'interview')], BACK],
  }),

  about: () => ({
    text:
      '<b>KaamKlick</b> helps Indian job seekers find openings, build better resumes and prepare for interviews.\n\n' +
      'We link you to trusted portals. Applications are always made on the employer’s or portal’s own site, and KaamKlick never charges any fee.',
    kb: [[url('🌐 Website', SITE()), url('🔒 Privacy', SITE() + '/privacy.html')], BACK],
  }),
};

const commands = {
  '/start': 'home', '/menu': 'home', '/help': 'home',
  '/jobs': 'jobs', '/fresher': 'fresher', '/internships': 'internships',
  '/wfh': 'wfh', '/resume': 'resume', '/interview': 'interview', '/about': 'about',
};

const render = (key, name) => {
  const s = (screens[key] || screens.home)(name);
  return { text: s.text, parse_mode: 'HTML', disable_web_page_preview: true, reply_markup: { inline_keyboard: s.kb } };
};

// ---- Force-join gate: users must be in the channel before using the bot ----
const CHANNEL = () => process.env.CHANNEL; // @username (public) or -100... id (private)
const channelLink = () =>
  process.env.CHANNEL_URL || `https://t.me/${String(CHANNEL() || '').replace('@', '')}`;

screens.gate = (name) => ({
  text:
    `🔒 <b>Almost there${name ? ', ' + esc(name) : ''}!</b>\n\n` +
    'To use KaamKlick, please join our channel first. It is free, and it is where we share the latest job updates.\n\n' +
    'After joining, tap <b>✅ I’ve joined</b>.',
  kb: [[url('📢 Join our channel', channelLink())], [cb('✅ I’ve joined', 'check')]],
});

async function isMember(userId) {
  if (!CHANNEL()) return true; // gate is off until CHANNEL is configured
  const r = await tg('getChatMember', { chat_id: CHANNEL(), user_id: userId });
  if (!r.ok) {
    console.error('getChatMember failed (is the bot an admin of the channel?)', r);
    return false;
  }
  const { status, is_member } = r.result;
  return ['member', 'administrator', 'creator'].includes(status) || (status === 'restricted' && is_member === true);
}

async function route(update) {
  if (update.callback_query) {
    const q = update.callback_query;
    const name = q.from && q.from.first_name;
    if (!q.message) return tg('answerCallbackQuery', { callback_query_id: q.id });
    const edit = (key) =>
      tg('editMessageText', { chat_id: q.message.chat.id, message_id: q.message.message_id, ...render(key, name) });

    if (!(await isMember(q.from.id))) {
      await tg('answerCallbackQuery', {
        callback_query_id: q.id,
        text: 'Please join the channel first, then tap “I’ve joined”.',
        show_alert: true,
      });
      return edit('gate');
    }
    await tg('answerCallbackQuery', { callback_query_id: q.id });
    return edit(q.data === 'check' ? 'home' : q.data);
  }

  const m = update.message;
  if (!m || !m.chat || !m.from) return;
  const name = m.from.first_name;
  if (!(await isMember(m.from.id))) {
    return tg('sendMessage', { chat_id: m.chat.id, ...render('gate', name) });
  }
  const word = ((m.text || '').trim().split(/[\s@]/)[0] || '').toLowerCase();
  return tg('sendMessage', { chat_id: m.chat.id, ...render(commands[word] || 'home', name) });
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 200, body: 'KaamKlick bot is running.' };
  if (event.headers['x-telegram-bot-api-secret-token'] !== SECRET())
    return { statusCode: 401, body: 'unauthorized' };
  try {
    await route(JSON.parse(event.body || '{}'));
  } catch (err) {
    console.error('bot error', err);
  }
  return { statusCode: 200, body: 'ok' }; // always 200 so Telegram does not retry
};
