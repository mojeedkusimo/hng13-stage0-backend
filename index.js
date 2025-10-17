import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
app.use(cors());

const PORT = 3030;

const fetchFunFact = async () => {

    try {

        const response = await axios.get(`https://catfact.ninja/fact`);
        return response.data.fact;
    } catch (e) {
        return "Could not fetch a fun fact at this time.";
    }
}


const email = "mkusimo90@gmail.com";
const name = "Mojeed Kusimo";
const stack = "NodeJS";


app.get('/me', async (req, res) => {

const fact = await fetchFunFact();
    try {

        res.status(200).json({
            status: "success",
            user: {
                email,
                name,
                stack
            },
            timestamp: new Date().toISOString(),
            fact: fact
        });

    } catch (e) {
        res.status(500).send({ error: "Could not fetch cat fact at this time." });
    }   
});

app.listen(PORT, () => {
    console.log(`server listening on port ${PORT}`);
});