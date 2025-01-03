import { sequelize } from '../config/db';
import { User } from './User';
import { Book } from './Book';
import { BorrowRecord } from './BorrowRecord';

// İlişkiler
User.hasMany(BorrowRecord, { foreignKey: 'userId', as: 'borrowRecords' });
Book.hasMany(BorrowRecord, { foreignKey: 'bookId', as: 'borrowRecords' });
BorrowRecord.belongsTo(User, { foreignKey: 'userId', as: 'user' });
BorrowRecord.belongsTo(Book, { foreignKey: 'bookId', as: 'book' });

// Modelleri Dışa Aktar
export { sequelize, User, Book, BorrowRecord };
