const Redis = require('ioredis');

// Création de l'instance de connexion
const redis = new Redis({ 
    host: 'redis', 
    port: 6379 
});

// Écoute de l'événement de connexion
redis.on('connect', () => {
    console.log('✅ Redis connecté');
});

// Gestion des erreurs éventuelles
redis.on('error', (err) => {
    console.error('❌ Erreur Redis:', err);
});

module.exports = redis;