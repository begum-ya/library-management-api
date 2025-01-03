import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../config/db';
import { BorrowRecord } from './BorrowRecord';

export class Book extends Model {
    public id!: number;
    public name!: string;
    public readonly borrowRecords?: BorrowRecord[];
}

Book.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        name: { type: DataTypes.STRING, allowNull: false },
    },
    {
        sequelize,
        tableName: 'books',
    }
);

