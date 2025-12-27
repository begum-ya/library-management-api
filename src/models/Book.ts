import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../config/db';
import { BorrowRecord } from './BorrowRecord';

export class Book extends Model {
    public id!: number;
    public name!: string;
    public avgRating!: number;    
    public ratingCount!: number;
    public readonly borrowRecords?: BorrowRecord[];
}

Book.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        name: { type: DataTypes.STRING, allowNull: false },
        ratingCount: { field: "rating_count", type: DataTypes.FLOAT, allowNull: true, defaultValue: 0  },
        avgRating: { field: "avg_rating", type: DataTypes.DECIMAL(3, 2), allowNull: true, defaultValue: 0 },
    },
    {
        sequelize,
        tableName: 'books',
    }
);

