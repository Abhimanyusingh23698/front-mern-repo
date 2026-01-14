import express from "express"
import cors from "cors"

const app = express();
app.use(cors());

app.get("/api/hello", (req, res) => {
    res.json({ message: "hello from backend" })
})
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`server is running at a ${PORT}`)
});