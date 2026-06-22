// Authentication Configuration
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const db = require('./db');

// Configure Google OAuth Strategy
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      // Check if user exists with this Google ID
      db.get(
        'SELECT * FROM users WHERE google_id = ?',
        [profile.id],
        (err, user) => {
          if (err) {
            return done(err, null);
          }

          if (user) {
            // User exists, return user
            return done(null, user);
          } else {
            // Create new user
            const email = profile.emails[0].value;
            const name = profile.displayName;
            const profileImage = profile.photos[0]?.value || null;

            db.run(
              `INSERT INTO users (name, email, google_id, profile_image, is_verified) 
               VALUES (?, ?, ?, ?, 1)`,
              [name, email, profile.id, profileImage],
              function(err) {
                if (err) {
                  return done(err, null);
                }

                // Get the newly created user
                db.get(
                  'SELECT * FROM users WHERE id = ?',
                  [this.lastID],
                  (err, newUser) => {
                    if (err) {
                      return done(err, null);
                    }
                    return done(null, newUser);
                  }
                );
              }
            );
          }
        }
      );
    } catch (error) {
      return done(error, null);
    }
  }
));

// Serialize user
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize user
passport.deserializeUser((id, done) => {
  db.get('SELECT * FROM users WHERE id = ?', [id], (err, user) => {
    done(err, user);
  });
});

module.exports = passport;
