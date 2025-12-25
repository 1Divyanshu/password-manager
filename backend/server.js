const express = require('express')
const dotenv  = require('dotenv')

const { MongoClient , ObjectId } = require('mongodb');
dotenv.config()

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

const dbName = process.env.DB_NAME ;
const app = express()
const port = 3000
const cors  = require('cors')
app.use(cors())
app.use(express.json())

async function start() {
    const url = process.env.MONGO_URI;
    const client = new MongoClient(url);
    client.connect()

    app.get('/', async(req, res) => {
        const db = client.db(dbName)
        const collection = db.collection('passwords')
        const findResult = await collection.find({}).toArray();
        res.json(findResult)
    })

    app.post('/', async(req, res) => {  
        const password = req.body
        const db = client.db(dbName)
        const collection = db.collection('passwords')
        const findResult = await collection.insertOne(password);
        res.send({success : true , result: findResult})
    })
    
    // Delete a password by id 
    app.delete('/', async(req, res) => {
        const password = req.body
        const db = client.db(dbName)
        const collection = db.collection('passwords')
        const findResult = await collection.deleteOne(password)
        res.send({success: true, result : findResult})
  });
    
    
    app.listen(port, () => {
        console.log(`Example app listening on port ${port}`)
    })
}
start();
