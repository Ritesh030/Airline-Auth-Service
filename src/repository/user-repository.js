const { StatusCodes } = require('http-status-codes');
const { User, Role } = require('../models/index');
const { AppError, buildAppError } = require('../utils');

class UserRepository {

    async create(data) {
        try {
            const user = await User.create(data);
            return user;
        } catch (error) {
            console.error('[ERROR] Error creating user:', error.message);
            throw buildAppError(error, { serviceName: 'AuthService', controllerName: 'create' });
        }
    }

    async destroy(userId) {
        try {
            await User.destroy({
                where: {
                    id: userId
                }
            });
            return true;
        } catch (error) {
            console.error('[ERROR] Error deleting user:', error.message);
            throw buildAppError(error, { serviceName: 'AuthService', controllerName: 'destroy' });
        }
    }

    async getById(userId) {
        try {
            const user = await User.findByPk(userId, {
                attributes: ['email', 'id']
            });
            return user;
        } catch (error) {
            console.error('[ERROR] Error fetching user by id:', error.message);
            throw buildAppError(error, { serviceName: 'AuthService', controllerName: 'getById' });
        }
    }

    async getByEmail(userEmail) {
        try {
            const user = await User.findOne({
                where: {
                    email: userEmail
                }
            });
            return user;
        } catch (error) {
            console.error('[ERROR] Error fetching user by email:', error.message);
            throw buildAppError(error, { serviceName: 'AuthService', controllerName: 'getByEmail' });
        }
    }

    async isAdmin(userId) {
        try {
            const user = await User.findByPk(userId);
            const adminRole = await Role.findOne({
                where: {
                    name: 'ADMIN'
                }
            });

            // For many-to-many relationships Sequelize creates helper methods such as: getRoles(), addRole(role), addRoles(roles), removeRole(role), hasRole(role), hasRoles(roles), setRoles(roles)
            // Auto-generated(hasRole) by Sequelize becase of many-to-many association (User <-> Role) creats third table(UserRoles)
            return user.hasRole(adminRole); // runs this internally -- { SELECT * FROM UserRoles WHERE userId = 1 AND roleId = 1 }
        } catch (error) {
            console.error('[ERROR] Error checking admin role:', error.message);
            throw buildAppError(error, { serviceName: 'AuthService', controllerName: 'isAdmin' });
        }
    }
}

module.exports = UserRepository;