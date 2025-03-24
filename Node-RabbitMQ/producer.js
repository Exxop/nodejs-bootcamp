const amqp = require('amqplib');
const config = require('./config');

//step 1: Connect to the rabbitMQ server
//step 2: Create a new channel on the connection
//step 3: Create the exhange
//step 4: Publish the message to the exhcange with a routing key



class Producer {
    channel;

    async createChannel() {
        const connection = await amqp.connect(config.rabbitMQ.url);
        this.channel = await connection.createChannel();
    }

    async publishMessage(routingKey, message) {
        if (!this.channel) {
            await this.createChannel();
        }

        const exhangeName = config.rabbitMQ.exhangeName
        await this.channel.assertExchange(exhangeName, 'direct');

        await this.channel.publish(
            exhangeName,
            routingKey,
            Buffer.from(
                JSON.stringify({
                    logType: routingKey,
                    message: message,
                    dateTime: new Date(),
                })
            )
        );

        console.log(`The message ${message} is sent to exchange ${exhangeName}`);

    }
}

module.exports = Producer;