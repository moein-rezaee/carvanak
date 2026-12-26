package sqlite

const feedbackSchema = `
CREATE TABLE IF NOT EXISTS wishlist_items(id INTEGER PRIMARY KEY,subject TEXT NOT NULL,item TEXT NOT NULL,UNIQUE(subject,item));
CREATE TABLE IF NOT EXISTS reviews_entries(id INTEGER PRIMARY KEY,public_id TEXT NOT NULL UNIQUE,subject TEXT NOT NULL,item TEXT NOT NULL,stars INTEGER NOT NULL CHECK(stars BETWEEN 1 AND 5),body TEXT NOT NULL,state TEXT NOT NULL, UNIQUE(subject,item));
CREATE INDEX IF NOT EXISTS reviews_feed ON reviews_entries(item,state,id);
CREATE INDEX IF NOT EXISTS reviews_queue ON reviews_entries(state,id);
PRAGMA user_version=23;`

const wishlistSchema = `CREATE TABLE wishlist_items(id INTEGER PRIMARY KEY,subject TEXT NOT NULL,item TEXT NOT NULL,UNIQUE(subject,item));`
const reviewsSchema = `CREATE TABLE reviews_entries(id INTEGER PRIMARY KEY,public_id TEXT NOT NULL UNIQUE,subject TEXT NOT NULL,item TEXT NOT NULL,body TEXT NOT NULL,state TEXT NOT NULL, UNIQUE(subject,item));
CREATE INDEX reviews_feed ON reviews_entries(item,state,id);
CREATE INDEX reviews_queue ON reviews_entries(state,id);`
