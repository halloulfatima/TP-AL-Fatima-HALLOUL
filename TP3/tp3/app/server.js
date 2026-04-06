const express = require('express');
const { connectMongo } = require('./services/mongodb');
const { connectRabbitMQ } = require('./services/rabbitmq');
const commandesRoutes = require('./routes/commandes');

const app = express();
const PORT = process.env.PORT || 3001;
const INSTANCE = process.env.INSTANCE || 'Instance-?';

// Middleware pour lire le JSON dans les requêtes POST
app.use(express.json());

// Routes principales
app.use('/commandes', commandesRoutes);

// Route santé (pour vérifier si l'instance fonctionne bien)
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        instance: INSTANCE 
    });
});

// Démarrage 
async function start() { 
  await connectMongo(); 
  await connectRabbitMQ(); 
  app.listen(PORT, () => { 
    console.log(`🚀 ${INSTANCE} lancée sur le port ${PORT}`); 
  }); 
} 

start();