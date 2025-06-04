require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 3000;

// middlewar 
app.use(cors());
app.use(express.json());

// Connect database

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.hzwvase.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        // await client.connect();

        // collections
        const groupsCollection= client.db('groupDB').collection('groups');

        // get the all group data from database
        app.get('/groups', async(req,res)=>{
            const result = await groupsCollection.find().toArray();
            res.send(result)
        })
        // get featured group data
        app.get('/features-group',async(req, res)=>{
            const result = await groupsCollection.find().limit(6).toArray();
            res.send(result)
        })
        
        // get single group data from database
        app.get('/groups/:id', async(req, res)=>{
            const id = req.params.id;
            const query = {_id: new ObjectId(id)};
            const result = await groupsCollection.findOne(query);
            res.send(result)
        })

        // save groupdata to database
        app.post('/groups', async(req,res)=>{
            const newGroup = req.body;
            const result = await groupsCollection.insertOne(newGroup);
            res.send(result)
        })
        // Update data in database
        app.put('/groups/:id', async(req,res)=>{
            const id = req.params.id;
            const filter = {_id: new ObjectId(id)};
            const options = {upsert: true};
            const updatedGroup= req.body;
            const updatedDoc = {
                $set: updatedGroup
            }
            const result = await groupsCollection.updateOne(filter,updatedDoc,options)
            res.send(result)
        })
        // Delete method to delete data from database
        app.delete('/groups/:id',async(req,res)=>{
            const id = req.params.id;
            const query = {_id: new ObjectId(id)};
            const result = await groupsCollection.deleteOne(query);
            res.send(result);
        })
        // Send a ping to confirm a successful connection
        // await client.db("admin").command({ ping: 1 });
        // console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);


// test code
// app.get('/', (req, res) => {
//     res.send('server is running');
// })
// app.listen(port, () => {
//     console.log('port is running on', port)
// })