const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.status(200).json({
        message: "My Homepage"
    })
})

app.get('/heartbeat', (req, res) => {
    res.status(200).json({
        message: "System is up and running"
    })
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})