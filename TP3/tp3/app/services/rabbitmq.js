const amqp = require('amqplib');

let channel;
const QUEUE = 'commandes';

// Fonction de connexion au bus de messages
async function connectRabbitMQ() {
    try {
        // Connexion avec les identifiants admin:admin définis dans docker-compose
        const conn = await amqp.connect('amqp://admin:admin@rabbitmq');
        
        channel = await conn.createChannel();
        
        // S'assure que la file d'attente existe
        await channel.assertQueue(QUEUE, { 
            durable: true 
        });
        
        console.log('✅ RabbitMQ connecté');
    } catch (err) {
        console.error('❌ Erreur de connexion RabbitMQ:', err);
    }
}

// Fonction pour envoyer une commande dans la file
function publierCommande(commande) {
    if (!channel) {
        console.error('❌ Canal RabbitMQ non disponible');
        return;
    }
    
    const msg = JSON.stringify(commande);
    
    channel.sendToQueue(QUEUE, Buffer.from(msg), { 
        persistent: true 
    });
    
    console.log('📤 Message publié dans RabbitMQ');
}

module.exports = { connectRabbitMQ, publierCommande };