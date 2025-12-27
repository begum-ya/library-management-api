'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('books', {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false,
            },
            name: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            avg_rating: { 
                type: Sequelize.DECIMAL(3, 2), 
                allowNull: true, 
                defaultValue: 0 
            },
            rating_count: { 
                type: Sequelize.INTEGER, 
                allowNull: true, 
                defaultValue: 0 
            },
            createdAt: {
                type: Sequelize.DATE,
                allowNull: false,
            },
            updatedAt: {
                type: Sequelize.DATE,
                allowNull: false,
            }
        });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('books');
    }
};
