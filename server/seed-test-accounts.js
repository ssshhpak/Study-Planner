import { db, publicUser } from './database.js';
import { createPasswordRecord, createId } from './security.js';

const samples = [
  { email: 'student1@example.test', phone: '+77010000001', password: 'Student123!' },
  { email: 'student2@example.test', phone: '+77010000002', password: 'Student123!' },
];

for (const sample of samples) {
  const existing = db.prepare('SELECT * FROM users WHERE email = ?').get(sample.email);
  if (existing) {
    console.log('Already exists:', publicUser(existing));
    continue;
  }
  const { salt, hash } = createPasswordRecord(sample.password);
  const user = { id: createId(), email: sample.email, phone: sample.phone, password_salt: salt, password_hash: hash, created_at: new Date().toISOString() };
  db.prepare('INSERT INTO users (id,email,phone,password_salt,password_hash,created_at) VALUES (?,?,?,?,?,?)')
    .run(user.id, user.email, user.phone, user.password_salt, user.password_hash, user.created_at);
  console.log('Created test account:', publicUser(user));
}
console.log('Test password for both accounts: Student123!');
