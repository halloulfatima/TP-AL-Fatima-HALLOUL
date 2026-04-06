const mongoose = require('mongoose');

// Définition du schéma de la commande
const CommandeSchema = new mongoose.Schema({
    produit: { type: String, required: true },
    quantite: { type: Number, required: true },
    client: { type: String, required: true },
    statut: { type: String, default: 'en_attente' },
    date: { type: Date, default: Date.now }
});

const Commande = mongoose.model('Commande', CommandeSchema);

// Fonction de connexion à la base de données
async function connectMongo() {
    try {
        await mongoose.connect('mongodb://mongodb:27017/boutique');
        console.log('✅ MongoDB connecté');
    } catch (err) {
        console.error('❌ Erreur de connexion MongoDB:', err);
    }
}

module.exports = { connectMongo, Commande };