const amqp = require('amqplib');

// 1: Connect to the rabbitmq server
// 2: Create a new channel
// 3: Create the excange
// 4: Create the queue
// 5: Bind the queue to the exchange
// 6: Consume message from the queue

async function consumeMessages() {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    await channel.assertExchange('logExchange', 'direct');

    const q = await channel.assertQueue('WrningsAndErrorsQueue');

    await channel.bindQueue(q.queue, 'logExchange', 'Warning');
    await channel.bindQueue(q.queue, 'logExchange', 'Error');

    channel.consume(q.queue, (msg) => {
        const data = JSON.parse(msg.content);
        console.log(data);
        channel.ack(msg);
    });

}

consumeMessages();
