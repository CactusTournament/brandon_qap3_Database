require('dotenv').config();
const { connectDb } = require('./src/db');
const Cd = require('./src/models/cd.model');

const sampleCds = [
  { title: 'Hybrid Theory', artist: 'Linkin Park', genre: 'Rock', year: 2000 },
  { title: 'Thriller', artist: 'Michael Jackson', genre: 'Pop', year: 1982 },
  { title: 'The Eminem Show', artist: 'Eminem', genre: 'Hip-Hop', year: 2002 },
  { title: 'Back in Black', artist: 'AC/DC', genre: 'Rock', year: 1980 },
  { title: '21', artist: 'Adele', genre: 'Soul', year: 2011 },
  { title: 'Fearless', artist: 'Taylor Swift', genre: 'Country', year: 2008 },
  { title: 'Nevermind', artist: 'Nirvana', genre: 'Grunge', year: 1991 },
  { title: 'Future Nostalgia', artist: 'Dua Lipa', genre: 'Pop', year: 2020 },
  { title: 'American Idiot', artist: 'Green Day', genre: 'Punk Rock', year: 2004 },
  { title: 'Good Kid, M.A.A.D City', artist: 'Kendrick Lamar', genre: 'Hip-Hop', year: 2012 }
];

(async function seed() {
  try {
    await connectDb();
    await Cd.deleteMany();
    await Cd.insertMany(sampleCds);
    console.log('Seeded sample CDs');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
