import express from 'express';
import userRoutes from './routes/users';
import bookRoutes from './routes/books';
import borrowRoutes from './routes/borrows';
import env from './config/env';
import { sequelize } from './models';
import { errorHandler } from './middleware/errorHandler';
import { notFoundHandler } from './middleware/notFound';
import helmet from "helmet";
import morgan from "morgan";

sequelize
    .authenticate()
    .then(() => console.log('Database connected successfully'))
    .catch((err) => {
        console.error('Unable to connect to the database:', err);
        process.exit(1); 
    });

const app = express();

app.use(helmet());
app.use(express.json({ limit: "1mb" }));

app.use('/users', userRoutes);
app.use('/books', bookRoutes);
app.use('/', borrowRoutes);


app.use(notFoundHandler);
app.use(errorHandler);

sequelize.sync({ force: false }) 
    .then(() => {
        app.listen(env.PORT, () => {
            console.log(`Server running on http://localhost:${env.PORT}`);
        });
    })
    .catch((err) => {
        console.error('Sequelize sync failed:', err);
    });
