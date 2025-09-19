import express from 'express'

const PORT = 3000
const app = express();

app.use(express.json());

let users = [
    {id: 1, name: "Anna", email: "anna@gmail.com"},
    {id: 2, name: "Bea", email: "bea@gmail.com"},
    {id: 3, name: "Cecil", email: "cecil@gmail.com"},
    {id: 4, name: "Dia", email: "dia@gmail.com"}
];

app.get('/users', (req, res) => {   
    res.status(200).json(users)
});

app.get('/users/:id', (req, res) => {
    const id = +req.params.id
    const [user] = users.filter(user => user.id === id)
    if(!user){
        return res.status(404).json({message: "User not found"});
    }
    res.status(200).json(user)
});

app.post("/users", (req, res) =>{
    const {name, email} = req.body
    if (!name || !email) {
        return res.status(400).json({ message: "Invalid credentials"})
    }
    const id = users[users.length - 1]?.id + 1 || 1
    const user = {id, name, email}
    users.push(user)
    res.status(201).json(user)

    }
)

app.put('/users/:id', (req, res) => {
    const id = +req.params.id
    const user = users.find(user => user.id === id)
    if(!user){
        return res.status(404).json({message: "User not found"});
    }
    const {name, email} = req.body
    if (!name || !email) {
        return res.status(400).json({ message: "Invalid credentials"})
    }
    const index = users.indexOf(user)
    users[index] = { id, name, email};

    res.status(200).json(users[index])
})

app.delete("/users/:id", (req, res) => {
    const id = +req.params.id;
    users = users.filter((user) => user.id !== id)
    res.status(200).json( { message: "Deleted successfully! "})
})

app.listen(3000, ()=> {
        console.log(`Server runs on port http://localhost:${PORT}`)
    });