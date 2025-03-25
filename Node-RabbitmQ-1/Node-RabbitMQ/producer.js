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

        const exchangeName = config.rabbitMQ.exchangeName
        await this.channel.assertExchange(exchangeName, 'direct');

        const messageObj = {
            logType: routingKey,
            message: message,
            dateTime: new Date(),
        }

        const isPublished = await this.channel.publish(
            exchangeName,
            routingKey,
            Buffer.from(JSON.stringify(messageObj))
        );

        if (isPublished) {
            console.log(`Message successfully sent: ${messageObj.message}`);
        } else {
            console.log('Failed to send message');
        }

        console.log(`The message ${routingKey} is sent to exchange ${exchangeName}`);

    }
}

module.exports = Producer;