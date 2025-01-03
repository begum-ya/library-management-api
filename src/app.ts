import express from 'express';
import userRoutes from './routes/users';
import bookRoutes from './routes/books';
import borrowRoutes from './routes/borrows';
import env from './config/env';
import { sequelize } from './models'; // models/index.ts otomatik olarak algılanır
import { errorHandler } from './middleware/errorHandler';
import { notFoundHandler } from './middleware/notFound';

// Sequelize Bağlantısı
sequelize
    .authenticate()
    .then(() => console.log('✅ Database connected successfully'))
    .catch((err) => {
        console.error('❌ Unable to connect to the database:', err);
        process.exit(1); // Bağlantı başarısızsa sunucuyu kapat
    });

const app = express();

// Middleware'ler
app.use(express.json());

// Rotalar
app.use('/users', userRoutes);
app.use('/books', bookRoutes);
app.use('/', borrowRoutes);

// Global hata ve 404 middleware'leri
app.use(notFoundHandler);
app.use(errorHandler);

// Sunucuyu Başlat
sequelize.sync({ force: false }) // Tabloları yeniden oluşturma
    .then(() => {
        app.listen(env.PORT, () => {
            console.log(`🚀 Server running on http://localhost:${env.PORT}`);
        });
    })
    .catch((err) => {
        console.error('❌ Sequelize sync failed:', err);
    });
