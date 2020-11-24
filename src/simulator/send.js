
var amqp = require('amqplib/callback_api');
const { SSL_OP_EPHEMERAL_RSA } = require('constants');
var entries = [];
const { promisify } = require('util')
const sleep = promisify(setTimeout)

async function asyncForEach(array, callback) {
    for (let index = 0; index < array.length; index++) {
        await callback(array[index], index, array);
    }
}

function sendMessages(){
    amqp.connect('amqp://localhost', async function (error0, connection) {

        if (error0) {
            throw error0;
        }

        await asyncForEach (entries, async (element) => {
            await sleep(1000);
            connection.createChannel(async function(error1, channel) {
                if (error1) {
                    throw error1;
                }
                var queue = 'hello';
                var msg = 'Hello world';

                channel.assertQueue(queue, {
                    durable: false
                });

                channel.sendToQueue(queue, Buffer.from(JSON.stringify(element)));
                console.log(" [x] Sent %s", element);
            });

        });

        console.log('b')

        setTimeout(function() {
            connection.close();
            process.exit(0)
        }, 500);

    });
};
function sendMessage(msg){
    amqp.connect('amqp://localhost', async function (error0, connection) {

        if (error0) {
            throw error0;
        }
            connection.createChannel(async function(error1, channel) {
                if (error1) {
                    throw error1;
                }
                var queue = 'hello';

                channel.assertQueue(queue, {
                    durable: false
                });

                channel.sendToQueue(queue, Buffer.from(JSON.stringify(msg)));
                console.log(" [x] Sent %s", msg);
            });


        console.log('b')

        setTimeout(function() {
            connection.close();
            process.exit(0)
        }, 500);

    });
};


export {
  sendMessage
};