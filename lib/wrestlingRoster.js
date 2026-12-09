// BRHS Panther Wrestling 2026-27 roster — source: official roster spreadsheet
// from Head Coach Kyle Murphy, received by Tom 2026-12-09 (Media Day).
//
// PRIVACY (minors): only published-roster fields live here — first name, last
// name, grade, team (Boys/Girls program) and level. Middle names from the
// coach's sheet are intentionally dropped. Do NOT add injuries, birthdates,
// home towns, contact info, or the coach's projected lineup / wrestle-off
// weights: this file ships to the browser, so anything in it is public even if
// the page doesn't render it. tests/wrestlingRoster.test.mjs enforces this.
//
// Names follow the coach's roster tab (not the lineup tabs, which use
// nicknames and a few alternate spellings). Level is the coach's own label.

export const ROSTER_SOURCE = 'Coach Kyle Murphy';
export const ROSTER_AS_OF = '2026-12-09';

export const LEVELS = ['Varsity', 'JV/Varsity', 'JV'];
export const TEAMS = ['Boys', 'Girls'];
export const GRADE_ORDER = ['Senior', 'Junior', 'Sophomore', 'Freshman'];

export const WRESTLERS_2026_27 = [
  { first: 'Antony', last: 'Alvarez Revolorio', grade: 'Sophomore', team: 'Boys', level: 'JV' },
  { first: 'Jacob', last: 'Aragon', grade: 'Sophomore', team: 'Boys', level: 'JV/Varsity' },
  { first: 'Santiago', last: 'Arias Zamora', grade: 'Freshman', team: 'Boys', level: 'JV' },
  { first: 'Abraham', last: 'Astorga', grade: 'Junior', team: 'Boys', level: 'JV' },
  { first: 'Delvin', last: 'Avila', grade: 'Senior', team: 'Boys', level: 'JV' },
  { first: 'Eli', last: 'Barnwell', grade: 'Senior', team: 'Boys', level: 'Varsity' },
  { first: 'Darien', last: 'Barragan', grade: 'Sophomore', team: 'Boys', level: 'JV' },
  { first: 'Jacob', last: 'Bogdan', grade: 'Junior', team: 'Boys', level: 'Varsity' },
  { first: 'Isabel', last: 'Bolanos', grade: 'Freshman', team: 'Girls', level: 'JV/Varsity' },
  { first: 'Sheyla', last: 'Bolvito Garcia', grade: 'Senior', team: 'Girls', level: 'JV/Varsity' },
  { first: 'Christopher', last: 'Brown', grade: 'Senior', team: 'Boys', level: 'JV/Varsity' },
  { first: 'Jackson', last: 'Brown', grade: 'Senior', team: 'Boys', level: 'JV/Varsity' },
  { first: 'Jocelyn', last: 'Camacho-Orellana', grade: 'Sophomore', team: 'Girls', level: 'JV/Varsity' },
  { first: 'Reid', last: 'Chartowich', grade: 'Freshman', team: 'Boys', level: 'Varsity' },
  { first: 'Elias', last: 'Chinchilla Rosales', grade: 'Freshman', team: 'Boys', level: 'JV' },
  { first: 'Maseone', last: 'Christian', grade: 'Sophomore', team: 'Boys', level: 'JV' },
  { first: 'Lucas', last: 'Churpakovich', grade: 'Sophomore', team: 'Boys', level: 'Varsity' },
  { first: 'Payton', last: 'DiFelice', grade: 'Sophomore', team: 'Boys', level: 'Varsity' },
  { first: 'Alexis', last: 'Diaz Marroquin', grade: 'Freshman', team: 'Boys', level: 'JV' },
  { first: 'Matthew', last: 'Eradze', grade: 'Junior', team: 'Boys', level: 'JV' },
  { first: 'Journie', last: 'Ford', grade: 'Sophomore', team: 'Girls', level: 'JV/Varsity' },
  { first: 'Diego', last: 'Gallegos', grade: 'Sophomore', team: 'Boys', level: 'JV/Varsity' },
  { first: 'Michael', last: 'Garcia', grade: 'Senior', team: 'Boys', level: 'Varsity' },
  { first: 'Amor', last: 'Gonzalez', grade: 'Freshman', team: 'Girls', level: 'JV/Varsity' },
  { first: 'Anthony', last: 'Gonzalez', grade: 'Freshman', team: 'Boys', level: 'JV' },
  { first: 'Isabella', last: 'Gonzalez', grade: 'Junior', team: 'Girls', level: 'JV/Varsity' },
  { first: 'Wyatt', last: 'Grapes', grade: 'Senior', team: 'Boys', level: 'JV' },
  { first: 'Leo', last: 'Grasso', grade: 'Freshman', team: 'Boys', level: 'JV/Varsity' },
  { first: 'Gabriel', last: 'Henao Collao', grade: 'Sophomore', team: 'Boys', level: 'JV' },
  { first: 'Paul', last: 'Henrich-Ruiz', grade: 'Sophomore', team: 'Boys', level: 'JV' },
  { first: 'Douglas', last: 'Hesse', grade: 'Junior', team: 'Boys', level: 'Varsity' },
  { first: 'Surkaar', last: 'Hickmond', grade: 'Freshman', team: 'Boys', level: 'JV' },
  { first: 'Jamie', last: 'Jaggi', grade: 'Freshman', team: 'Boys', level: 'JV' },
  { first: 'Dhroov', last: 'Jaiswal', grade: 'Sophomore', team: 'Boys', level: 'JV/Varsity' },
  { first: 'Joshua', last: 'James', grade: 'Sophomore', team: 'Boys', level: 'JV/Varsity' },
  { first: 'Hunter', last: 'Karp', grade: 'Sophomore', team: 'Boys', level: 'Varsity' },
  { first: 'Matthew', last: 'Kaulius', grade: 'Sophomore', team: 'Boys', level: 'JV' },
  { first: 'Michael', last: 'Kearins', grade: 'Junior', team: 'Boys', level: 'JV' },
  { first: 'Madison', last: 'Kelly', grade: 'Sophomore', team: 'Girls', level: 'JV/Varsity' },
  { first: 'Dominic', last: 'Khoury', grade: 'Junior', team: 'Boys', level: 'JV' },
  { first: 'Elek', last: 'Kozlowski', grade: 'Sophomore', team: 'Boys', level: 'JV' },
  { first: 'Rhys', last: 'Kozubal', grade: 'Senior', team: 'Boys', level: 'Varsity' },
  { first: 'Ryhan', last: 'Kozubal', grade: 'Senior', team: 'Boys', level: 'Varsity' },
  { first: 'Jeremy', last: 'Lakins', grade: 'Junior', team: 'Boys', level: 'JV' },
  { first: 'Riley', last: 'Leonard', grade: 'Sophomore', team: 'Girls', level: 'JV/Varsity' },
  { first: 'Trent', last: 'Levash', grade: 'Senior', team: 'Boys', level: 'Varsity' },
  { first: 'Bramayha', last: 'Linares Rivera', grade: 'Junior', team: 'Girls', level: 'JV' },
  { first: 'Brian', last: 'Mahovetz', grade: 'Junior', team: 'Boys', level: 'JV' },
  { first: 'Antonio', last: 'Marsigliano', grade: 'Senior', team: 'Boys', level: 'JV/Varsity' },
  { first: 'Brennan', last: 'Maxwell', grade: 'Freshman', team: 'Boys', level: 'JV/Varsity' },
  { first: 'Ryan', last: 'Mayo', grade: 'Freshman', team: 'Boys', level: 'Varsity' },
  { first: 'Matthew', last: 'McCann', grade: 'Senior', team: 'Boys', level: 'Varsity' },
  { first: 'Mikael', last: 'Mir', grade: 'Junior', team: 'Boys', level: 'JV' },
  { first: 'Ahmed', last: 'Moustafa', grade: 'Freshman', team: 'Boys', level: 'JV' },
  { first: 'Nolan', last: 'Moy', grade: 'Freshman', team: 'Boys', level: 'JV' },
  { first: 'Christopher', last: 'Murillo Alvarez', grade: 'Sophomore', team: 'Boys', level: 'JV' },
  { first: 'Isabella', last: 'Obando Guzman', grade: 'Freshman', team: 'Girls', level: 'JV/Varsity' },
  { first: 'Henry', last: 'Pan', grade: 'Freshman', team: 'Boys', level: 'JV' },
  { first: 'Conner', last: 'Paschall', grade: 'Sophomore', team: 'Boys', level: 'JV' },
  { first: 'Adam', last: 'Pear', grade: 'Sophomore', team: 'Boys', level: 'JV' },
  { first: 'Marcus', last: 'Puorro', grade: 'Junior', team: 'Boys', level: 'Varsity' },
  { first: 'Danila', last: 'Quevedo', grade: 'Freshman', team: 'Girls', level: 'JV/Varsity' },
  { first: 'Joseph', last: 'Salazar Allende', grade: 'Freshman', team: 'Boys', level: 'JV' },
  { first: 'Benjamin', last: 'Simons', grade: 'Junior', team: 'Boys', level: 'JV/Varsity' },
  { first: 'Brianna', last: 'Soriano', grade: 'Sophomore', team: 'Girls', level: 'JV/Varsity' },
  { first: 'William', last: 'Suozzo', grade: 'Sophomore', team: 'Boys', level: 'JV/Varsity' },
  { first: 'Alex', last: 'Swider', grade: 'Senior', team: 'Boys', level: 'JV/Varsity' },
  { first: 'Lucas', last: 'Toro', grade: 'Freshman', team: 'Boys', level: 'JV/Varsity' },
  { first: 'Nelsiir', last: 'Valentin', grade: 'Sophomore', team: 'Boys', level: 'JV' },
  { first: 'Marcus', last: 'VanNess', grade: 'Junior', team: 'Boys', level: 'JV' },
  { first: 'Carmine', last: 'Vella', grade: 'Senior', team: 'Boys', level: 'Varsity' },
  { first: 'Kyle', last: 'Welsh', grade: 'Freshman', team: 'Boys', level: 'JV' },
  { first: 'Thomas', last: 'Wodarski', grade: 'Sophomore', team: 'Boys', level: 'JV/Varsity' },
];

// Team statisticians (coach's sheet lists them as "Stat").
export const STATISTICIANS_2026_27 = [
  { first: 'Olivia', last: 'Abrantes', grade: 'Freshman' },
  { first: 'Adrianna', last: 'Hoppe', grade: 'Senior' },
  { first: 'Olivia', last: 'Natale', grade: 'Junior' },
  { first: 'London', last: 'Smalls', grade: 'Senior' },
];

// Media Day portraits (Dec 8-9, 2026). Files: /photos/wrestling-media-day/{slug}.jpg
// where slug = slugifyPlayerName('First Last') from lib/players.js
// (e.g. 'trent-levash'). Add a slug here the same session you drop its file in;
// that name on the roster becomes clickable and opens the portrait. Manual list
// (not a filesystem check) because the hub is a client page — same pattern as
// football's PORTRAIT_NUMBERS. See SITE-CHEATSHEET.md.
export const PORTRAIT_SLUGS = new Set([]);
