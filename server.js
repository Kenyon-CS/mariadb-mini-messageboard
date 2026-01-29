import express from 'express';
import 'dotenv/config';
import { query } from './db.js';

const app = express();
app.use(express.urlencoded({ extended: false }));

const port = process.env.PORT;
if (!port) {
  throw new Error('PORT not set. Create .env (cp .env.example .env) and set PORT=41xx');
}

app.get('/', async (req, res) => {
  const users = await query('SELECT id, name FROM users ORDER BY name');
  const selected = Number(req.query.user_id || 0);

  res.send(`
    <h1>Mini Messageboard</h1>
    <p><b>No login:</b> select who you are, then view/post messages.</p>

    <form method="GET" action="/messages">
      <label for="user_id"><b>Who are you?</b></label>
      <select name="user_id" id="user_id" required>
        <option value="" ${selected ? '' : 'selected'} disabled>Select a user...</option>
        ${users.map(u => `<option value="${u.id}" ${u.id === selected ? 'selected' : ''}>${u.name}</option>`).join('')}
      </select>
      <button type="submit">Continue</button>
    </form>

    <hr/>
    <p>Tip: If you refresh and lose your selection, just pick yourself again.</p>
  `);
});

app.get('/messages', async (req, res) => {
  const userId = Number(req.query.user_id || 0);
  if (!userId) return res.redirect('/');

  const users = await query('SELECT id, name FROM users ORDER BY name');
  const meRows = await query('SELECT id, name FROM users WHERE id=?', [userId]);
  const me = meRows[0];
  if (!me) return res.redirect('/');

  const posts = await query(`
    SELECT users.name, posts.content, posts.created_at
    FROM posts
    JOIN users ON posts.user_id = users.id
    ORDER BY posts.created_at DESC, posts.id DESC
    LIMIT 50
  `);

  res.send(`
    <h1>Mini Messageboard</h1>

    <form method="GET" action="/messages">
      <label for="user_id"><b>Posting as:</b></label>
      <select name="user_id" id="user_id">
        ${users.map(u => `<option value="${u.id}" ${u.id === userId ? 'selected' : ''}>${u.name}</option>`).join('')}
      </select>
      <button type="submit">Switch user</button>
      <a href="/">Back</a>
    </form>

    <h2>Post a message</h2>
    <form method="POST" action="/messages">
      <input type="hidden" name="user_id" value="${userId}">
      <textarea name="content" rows="3" cols="60" maxlength="500" required
        placeholder="Write a short message (max 500 chars)"></textarea><br/>
      <button type="submit">Post</button>
    </form>

    <hr/>
    <h2>Recent messages</h2>
    <ul>
      ${posts.map(p => `
        <li>
          <b>${escapeHtml(p.name)}</b>:
          ${escapeHtml(p.content)}
          <small>(${formatTime(p.created_at)})</small>
        </li>
      `).join('')}
    </ul>
  `);
});

app.post('/messages', async (req, res) => {
  const userId = Number(req.body.user_id || 0);
  const content = String(req.body.content || '').trim();
  if (!userId || !content) return res.redirect('/');

  if (content.length > 500) {
    return res.status(400).send('Message too long (max 500 chars).');
  }

  await query('INSERT INTO posts (user_id, content) VALUES (?, ?)', [userId, content]);
  res.redirect(`/messages?user_id=${userId}`);
});

function escapeHtml(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function formatTime(ts) {
  try {
    const d = (ts instanceof Date) ? ts : new Date(ts);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleString();
  } catch {
    return '';
  }
}

app.listen(Number(port), () => {
  console.log(`Server running on port ${port}`);
});
