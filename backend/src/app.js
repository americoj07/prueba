import express from "express";
import cors from 'cors'
import { errorMiddleware } from "./middleware/errorMiddleware.js";

import textRouter from './routes/textRoutes.js';
import imageRouter from './routes/imageRoute.js';
import voiceRouter from './routes/voiceRoutes.js'


const app = express();

app.use(cors());
app.use(express.json());


app.use(express.urlencoded({ extended: true }));
app.use("/api", textRouter);
app.use("/api", imageRouter);
app.use("/api", voiceRouter);

app.use(errorMiddleware);

export default app;
