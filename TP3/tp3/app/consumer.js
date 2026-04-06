const amqp = require('amqplib');

async function demarrerConsommateur() {
    try {
        // Connexion au bus de messages
        const conn = await amqp.connect('amqp://admin:admin@rabbitmq');
        const channel = await conn.createChannel();
        const QUEUE = 'commandes';

        // S'assure que la file existe
        await channel.assertQueue(QUEUE, { 
            durable: true 
        });

        console.log('👂 Consommateur en attente de messages...');

        // Lecture des messages dans la file
        channel.consume(QUEUE, (msg) => {
            if (msg) {
                const commande = JSON.parse(msg.content.toString());

                console.log('-------------------------------------------');
                console.log('🔔 NOUVELLE COMMANDE REÇUE !');
                console.log('   Client   :', commande.client);
                console.log('   Produit  :', commande.produit);
                console.log('   ID       :', commande.id);
                console.log('📧 Email de confirmation envoyé (simulé)');
                console.log('-------------------------------------------');

                // Accuser réception du message (le supprime de la file)
                channel.ack(msg);
            }
        });
    } catch (err) {
        console.error('❌ Erreur du consommateur RabbitMQ:', err);
    }
}

// On attend 5 secondes pour laisser à RabbitMQ le temps de démarrer complètement
setTimeout(demarrerConsommateur, 5000);