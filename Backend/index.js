import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import {serve} from "inngest/express";
import userRoutes from "./routes/user.route.js";
import ticketRoutes from "./routes/ticket.route.js";
import {inngest} from "./inngest/client.js";
import {onUserSignup} from "./inngest/functions/on-signup.js";
import {onTicketCreated} from "./inngest/functions/on-ticket-create.js";

const app = express();

app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use("/api/auth", userRoutes);
app.use("/api/tickets", ticketRoutes);

app.use("/api/inngest", serve({
    client: inngest,
    functions: [onUserSignup, onTicketCreated]
}));

const PORT = process.env.PORT || 3000;

import connectToDB from "./db/db.js";
connectToDB();

app.listen(PORT , ()=>{
    console.log(`App is running on port ${PORT}`)
})

app.get('/', (req, res) =>{
    res.send("hello world");
});

