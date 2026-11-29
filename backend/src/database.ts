import initSqlJs, { Database } from 'sql.js';
import bcrypt from 'bcryptjs';
import path from 'path';
import fs from 'fs';

const DB_PATH = path.join(__dirname, '../../data/rgevents.db');
const dataDir = path.dirname(DB_PATH);

let db: Database;

function saveDb() {
  if (!db) return;
  const data = db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(data));
}

export async function initializeDatabase(): Promise<void> {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

  const SQL = await initSqlJs();

  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  // Auto-save every 10 seconds
  setInterval(saveDb, 10000);

  db.run(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      name TEXT NOT NULL DEFAULT 'Admin',
      createdAt TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT,
      coverImage TEXT,
      type TEXT NOT NULL DEFAULT 'traditional',
      sortOrder INTEGER DEFAULT 0,
      isActive INTEGER DEFAULT 1,
      createdAt TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS media (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      categoryId INTEGER NOT NULL,
      type TEXT NOT NULL,
      url TEXT NOT NULL,
      thumbnailUrl TEXT,
      title TEXT,
      caption TEXT,
      eventDate TEXT,
      uploadedAt TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customerName TEXT NOT NULL,
      mobileNumber TEXT NOT NULL,
      email TEXT,
      eventType TEXT NOT NULL,
      eventDate TEXT,
      eventLocation TEXT,
      expectedBudget TEXT,
      additionalRequirements TEXT,
      status TEXT DEFAULT 'new',
      createdAt TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customerName TEXT NOT NULL,
      feedback TEXT NOT NULL,
      rating INTEGER NOT NULL DEFAULT 5,
      photoUrl TEXT,
      isActive INTEGER DEFAULT 1,
      createdAt TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updatedAt TEXT DEFAULT (datetime('now'))
    );
  `);

  // Seed admin
  const adminRes = db.exec("SELECT id FROM admins WHERE email = 'admin@rgevents.com'");
  if (!adminRes.length || !adminRes[0].values.length) {
    const hashed = bcrypt.hashSync('RGEvents@2024', 10);
    db.run('INSERT INTO admins (email, password, name) VALUES (?, ?, ?)', ['admin@rgevents.com', hashed, 'RG Events Admin']);
  }

  // Seed categories
  const catRes = db.exec('SELECT COUNT(*) as c FROM categories');
  const catCount = catRes[0]?.values[0][0] as number;
  if (!catCount) {
    const categories = [
      ['Wedding Decoration', 'wedding', 'Elegant and timeless wedding decorations that transform your venue into a dream setting.', 'traditional', 1],
      ['Reception Decoration', 'reception', 'Stunning reception setups that create the perfect atmosphere for your celebration.', 'traditional', 2],
      ['Engagement Ceremony', 'engagement', 'Beautiful engagement ceremony decorations to mark your special beginning.', 'traditional', 3],
      ['Anniversary Celebrations', 'anniversary', 'Celebrate your milestones with beautiful anniversary decorations.', 'traditional', 4],
      ['Birthday Parties', 'birthday', 'Fun and vibrant birthday party setups for all ages.', 'traditional', 5],
      ['Haldi Ceremony', 'haldi', 'Vibrant and colorful Haldi ceremony decorations with traditional touch.', 'traditional', 6],
      ['Mehandi Ceremony', 'mehandi', 'Elegant Mehandi ceremony decorations with floral and traditional elements.', 'traditional', 7],
      ['Baby Shower', 'baby-shower', 'Adorable and heartwarming baby shower decorations for your little one.', 'traditional', 8],
      ['Naming Ceremony', 'naming-ceremony', 'Sacred and beautiful naming ceremony decorations with traditional elements.', 'traditional', 9],
      ['Housewarming Ceremony', 'housewarming', 'Auspicious and beautiful housewarming ceremony decorations.', 'traditional', 10],
      ['Fog Effects', 'fog-effects', 'Magical fog effects that create a dreamy atmosphere for your event.', 'effects', 11],
      ['Cold Pyro / Sparkle Effects', 'sparkle-effects', 'Spectacular cold pyro and sparkle effects for grand celebrations.', 'effects', 12],
      ['Bubble Effects', 'bubble-effects', 'Enchanting bubble effects that add a magical touch to any event.', 'effects', 13],
      ['Laser Light Shows', 'laser-shows', 'Breathtaking laser light shows that transform any venue into a visual masterpiece.', 'effects', 14],
      ['Smoke Effects', 'smoke-effects', 'Professional smoke effects for dramatic entrances and atmosphere creation.', 'effects', 15],
      ['Stage Lighting', 'stage-lighting', 'Professional stage lighting setups that make your event shine.', 'effects', 16],
      ['LED Decoration', 'led-decoration', 'Modern LED decoration setups that create stunning visual displays.', 'effects', 17],
      ['Grand Couple Entry', 'couple-entry', 'Spectacular grand couple entry arrangements with special effects.', 'effects', 18],
      ['Special Entry Effects', 'special-entry', 'Customized special entry effects for a memorable first impression.', 'effects', 19],
      ['Dance Floor Effects', 'dance-floor', 'Dynamic dance floor effects that keep the energy high all night long.', 'effects', 20],
    ];
    for (const c of categories) {
      db.run('INSERT INTO categories (name, slug, description, type, sortOrder) VALUES (?,?,?,?,?)', c);
    }
  }

  // Seed testimonials
  const testRes = db.exec('SELECT COUNT(*) as c FROM testimonials');
  const testCount = testRes[0]?.values[0][0] as number;
  if (!testCount) {
    const testimonials = [
      ['Priya & Rahul Sharma', 'RG Events made our wedding absolutely magical! The decorations were beyond our expectations. Every detail was perfect.', 5],
      ['Meera Patel', 'The fog effects for our reception were stunning! Everyone was amazed. RG Events team is incredibly professional.', 5],
      ['Anita & Suresh Kumar', 'Our anniversary celebration was perfect. The team understood our vision and executed it beautifully.', 5],
      ['Divya Krishnamurthy', 'The Mehandi ceremony decorations were gorgeous. Traditional yet modern touch. Highly recommend RG Events!', 5],
      ['Rajesh & Family', 'Baby shower decorations were adorable! Every guest loved it. Thank you RG Events for making it special.', 5],
      ['Sunita Verma', 'The laser light show was absolutely spectacular. Best event we have ever attended!', 5],
    ];
    for (const t of testimonials) {
      db.run('INSERT INTO testimonials (customerName, feedback, rating) VALUES (?,?,?)', t);
    }
  }

  // Seed settings
  const settRes = db.exec('SELECT COUNT(*) as c FROM site_settings');
  const settCount = settRes[0]?.values[0][0] as number;
  if (!settCount) {
    const settings = [
      ['phone', '+91 XXXXXXXXXX'],
      ['whatsapp', '+91 XXXXXXXXXX'],
      ['email', 'rgevents@gmail.com'],
      ['location', 'Your City, State, India'],
      ['instagram', 'https://instagram.com/rgevents'],
      ['maps_embed', ''],
    ];
    for (const [k, v] of settings) {
      db.run('INSERT INTO site_settings (key, value) VALUES (?,?)', [k, v]);
    }
  }

  saveDb();
  console.log('✅ Database initialized');
}

// Helper wrappers that mimic better-sqlite3's sync API
export function dbGet<T = any>(sql: string, params: any[] = []): T | undefined {
  const res = db.exec(sql, params);
  if (!res.length || !res[0].values.length) return undefined;
  const cols = res[0].columns;
  const row = res[0].values[0];
  const obj: any = {};
  for (let i = 0; i < cols.length; i++) obj[cols[i]] = row[i];
  return obj as T;
}

export function dbAll<T = any>(sql: string, params: any[] = []): T[] {
  const res = db.exec(sql, params);
  if (!res.length) return [];
  const cols = res[0].columns;
  return res[0].values.map(row => {
    const obj: any = {};
    for (let i = 0; i < cols.length; i++) obj[cols[i]] = row[i];
    return obj as T;
  });
}

export function dbRun(sql: string, params: any[] = []): { lastInsertRowid: number; changes: number } {
  db.run(sql, params);
  const idRes = db.exec('SELECT last_insert_rowid() as id');
  const changeRes = db.exec('SELECT changes() as c');
  const id = (idRes[0]?.values[0][0] as number) || 0;
  const changes = (changeRes[0]?.values[0][0] as number) || 0;
  saveDb();
  return { lastInsertRowid: id, changes };
}

export default { get: dbGet, all: dbAll, run: dbRun };
