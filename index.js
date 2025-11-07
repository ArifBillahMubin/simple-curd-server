const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;

//middleware
app.use(cors());
app.use(express.json());

//simpleDBUser
//36Cn75QSVP9lYPvq
const uri = "mongodb+srv://simpleDBUser:36Cn75QSVP9lYPvq@cluster0.m0fnk2l.mongodb.net/?appName=Cluster0";

app.get('/', (req, res) => {
    res.send('server is running...')
})

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        await client.connect();

        const usersDB = client.db('usersDB');
        const myCollection = usersDB.collection('users');

        app.get('/user', async (req, res) => {
            const cursor = myCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        })

        app.get('/user/:id', async (req, res) => {
            const id = req.params.id;
            console.log('need user with id', id);
            const query = { _id: new ObjectId(id) }
            const result = await myCollection.findOne(query)
            res.send(result)
        })

        app.post('/user', async (req, res) => {
            const newUser = req.body;
            console.log(newUser);
            const result = await myCollection.insertOne(newUser);
            res.send(result);
        })

        app.patch('/user/:id', async(req, res) => {
            const id = req.params.id;
            const updateUser = req.body;
            console.log('to update :',id,updateUser)
            const query = { _id: new ObjectId(id) };
            const update = { $set: { name: updateUser.name, email: updateUser.email } };
            const options = {};
            const result =await myCollection.updateOne(query,update,options);
            res.send(result);
        })

        app.delete('/user/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) };
            const result = await myCollection.deleteOne(query);
            res.send(result);
        })

        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {

    }
}

run().catch(console.dir);

app.listen(port, () => {
    console.log(`curd server running as port : ${port}`);
})

