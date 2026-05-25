import 'dotenv/config';
import { createClient } from 'redis';

const subscriber = createClient({
    url: process.env.REDIS_URL,
    socket: {
        tls: true
    }
});

subscriber.on('error', (err) => {
    console.log('Error Redis:', err);
});

async function startSubscriber() {

    await subscriber.connect();

    console.log('Suscriptor escuchando canal...');

    await subscriber.subscribe('studysync:notificaciones', (message) => {

        console.log('\nNotificación recibida:');
        console.log(message);

    });

}

startSubscriber();