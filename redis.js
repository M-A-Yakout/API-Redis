const redis = require('redis')
require('dotenv').config()


const client = redis.createClient({
    url: process.env.REDIS_API
})

client.on('error', (err) => {
    console.error('redis error :', err);
})


async function connectRedis() {
    if (!client.isOpen) {
        await client.connect();
    }

    console.log('the cache is connect')
}


module.exports = { client, connectRedis };