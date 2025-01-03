import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../config/db';
import { BorrowRecord } from './BorrowRecord';

export class User extends Model {
    public id!: number;
    public name!: string;
    public readonly borrowRecords?: BorrowRecord[]; // BorrowRecord tipi tanımlandı
}

User.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        name: { type: DataTypes.STRING, allowNull: false },
    },
    {
        sequelize,
        tableName: 'users',
    }
);

