const callbackbaseURL = process.env.BASE_URL || 'http://localhost:3006'; 
module.exports = {
    jwt: {
        secret: process.env.JWT_SECRET,
        expiresIn: '24h'
    },
    google: {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: `${callbackbaseURL}/auth/google/callback`
    },
    facebook: {
        clientID: process.env.FACEBOOK_APP_ID,
        clientSecret: process.env.FACEBOOK_APP_SECRET,
        callbackURL: `${callbackbaseURL}/auth/facebook/callback`,
        profileFields: ['id', 'emails', 'name', 'displayName'],
        scope: ['email', 'public_profile'], 
        termsURL: `${callbackbaseURL}/terms-of-service`,
        privacyURL: `${callbackbaseURL}/privacy-policy`
    }
};