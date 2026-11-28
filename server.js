const express = require('express');
const app = express()
const path = require('path');
require('dotenv').config()

app.use(express.json())

app.use(express.static(path.join(__dirname, 'public')))
const { client, connectRedis } = require('./redis');



app.get('/', (req, res) => {
    res.send(`it's work`)
})


async function searchWh(query) {
    await connectRedis()
    // console.log(data)

    //! this we used for set the wather for api for cashes for redis 
    const API = await client.get(`wather ${query}`)
    if (API) {
        const wather = JSON.parse(API)
        // console.log(wather.days)
        return wather
    } else {
        const res = await fetch(`${process.env.API_WATHER}/${encodeURIComponent(query)}?unitGroup=metric`)
        if (!res.ok) {
            throw new Error("there error in api")
        }
        const data = await res.json()
        await client.set(`wather ${query}`, JSON.stringify(data), { EX: 60 * 60 * 12 })

        return data;

    }
}


// searchWh('New York')

app.get('/api', async (req, res, next) => {
    try {
        const city = req.query.city
        const data = await searchWh(city)
        res.json(data)
    }
    catch (error) {
        next(error)
    }
})


app.listen(3000, () => {
    console.log('work in port 3000')
})
