import { Model, DataTypes, BelongsToGetAssociationMixin } from 'sequelize';
import { sequelize } from '../config/db';
import { User } from './User';
import { Book } from './Book';

export class BorrowRecord extends Model {
    public id!: number;
    public userId!: number;
    public bookId!: number;
    public returned!: boolean;
    public borrowedAt!: Date;
    public returnedAt!: Date | null;
    public score?: number;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
    
    // İlişki metodları
    public readonly book?: Book;
    public getBook!: BelongsToGetAssociationMixin<Book>;
}

// Model Tanımlama
BorrowRecord.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        userId: { type: DataTypes.INTEGER, references: { model: User, key: 'id' } },
        bookId: { type: DataTypes.INTEGER, references: { model: Book, key: 'id' } },
        returned: { type: DataTypes.BOOLEAN, defaultValue: false },
        borrowedAt: {type: DataTypes.DATE,defaultValue: DataTypes.NOW},
        returnedAt: {type: DataTypes.DATE,allowNull: true},
        score: { type: DataTypes.INTEGER }
    },
    { sequelize, tableName: 'borrowrecords' }
);

