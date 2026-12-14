const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const cloud = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'cloud.json'), 'utf8'));
const ref = new URL(cloud.url).hostname.split('.')[0];

function secretKey() {
  const keys = JSON.parse(execSync(`supabase projects api-keys --project-ref ${ref} -o json`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString());
  const k = keys.find(x => x.name === 'service_role') || keys.find(x => x.type === 'secret');
  if (!k) throw new Error('No secret key found. Sign in with: supabase login');
  return k.api_key;
}

function ask(label) {
  return new Promise(done => {
    let text = '';
    process.stdout.write(label);
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.setEncoding('utf8');
    const onKey = ch => {
      if (ch === '\u0003') process.exit(1);
      if (ch === '\r' || ch === '\n') {
        process.stdin.setRawMode(false);
        process.stdin.pause();
        process.stdin.removeListener('data', onKey);
        process.stdout.write('\n');
        done(text);
        return;
      }
      if (ch === '\u0008' || ch === '\u007f') {
        if (text) {
          text = text.slice(0, -1);
          process.stdout.write('\b \b');
        }
        return;
      }
      text += ch;
      process.stdout.write('*');
    };
    process.stdin.on('data', onKey);
  });
}

async function admin(key, method, route, body) {
  const res = await fetch(`${cloud.url}/auth/v1/admin/${route}`, {
    method,
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.msg || data.message || data.error_description || `HTTP ${res.status}`);
  return data;
}

(async () => {
  console.log('Set the shared password for Tree of Christmas.');
  console.log('Use at least 8 characters. Everyone types this to get in.');
  const pass = await ask('New password: ');
  if (pass.length < 8) {
    console.log('That is shorter than 8 characters. Nothing was changed.');
    process.exit(1);
  }
  if ((await ask('Type it again: ')) !== pass) {
    console.log('The two passwords did not match. Nothing was changed.');
    process.exit(1);
  }
  const key = secretKey();
  const list = await admin(key, 'GET', 'users?per_page=1000');
  const user = (list.users || []).find(u => u.email === cloud.email);
  if (user) await admin(key, 'PUT', `users/${user.id}`, { password: pass });
  else await admin(key, 'POST', 'users', { email: cloud.email, password: pass, email_confirm: true });
  console.log('Done. The new password works now. Anyone already signed in stays signed in until they press Lock the app.');
})().catch(e => {
  console.log('Something went wrong: ' + e.message);
  process.exit(1);
});
