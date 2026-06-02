const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const UserRepository = require('../repository/user-repository');
const { JWT_KEY } = require('../config/serverConfig');
const { buildAppError } = require('../utils/errorHandler');

class UserService {
    constructor() {
        this.userRepository = new UserRepository();
    }

    createToken(user) {
        try {
            const result = jwt.sign(user, JWT_KEY, { expiresIn: '1d' });
            return result;
        } catch (error) {
            throw buildAppError(error, { serviceName: 'UserService', controllerName: 'createToken' });
        }
    }

    verifyToken(token) {
        try {
            const response = jwt.verify(token, JWT_KEY);
            return response;
        } catch (error) {
            throw buildAppError(error, { serviceName: 'UserService', controllerName: 'verifyToken' });
        }
    }

    checkPassword(userInputPlainPassword, encryptedPassword) {
        try {
            return bcrypt.compareSync(userInputPlainPassword, encryptedPassword);
        } catch (error) {
            throw buildAppError(error, { serviceName: 'UserService', controllerName: 'checkPassword' });
        }
    }

    async create(data) {
        try {
            const user = await this.userRepository.create(data);
            return user;
        } catch (error) {
            throw buildAppError(error, { serviceName: 'UserService', controllerName: 'create' });
        }
    }

    async signIn(email, plainPassword) {
        try {
            const user = await this.userRepository.getByEmail(email);
            const passwordsMatch = this.checkPassword(plainPassword, user.password);

            if (!passwordsMatch) {
                throw buildAppError(new Error('Incorrect password'), { serviceName: 'UserService', controllerName: 'signIn' });
            }
            const newJWT = this.createToken({ email: user.email, id: user.id });
            return newJWT;
        } catch (error) {
            throw buildAppError(error, { serviceName: 'UserService', controllerName: 'signIn' });
        }
    }

    async isAuthenticated(token) {
        try {
            const response = this.verifyToken(token);
            if (!response) {
                throw buildAppError(new Error('Invalid token'), { serviceName: 'UserService', controllerName: 'isAuthenticated' });
            }
            const user = await this.userRepository.getById(response.id);
            if (!user) {
                throw buildAppError(new Error('No user with the corresponding token exists'), { serviceName: 'UserService', controllerName: 'isAuthenticated' });
            }
            return user.id;
        } catch (error) {
            throw buildAppError(error, { serviceName: 'UserService', controllerName: 'isAuthenticated' });
        }
    }

    async isAdmin(userId) {
        try {
            return this.userRepository.isAdmin(userId);
        } catch (error) {
            throw buildAppError(error, { serviceName: 'UserService', controllerName: 'isAdmin' });
        }
    }

    async getUserById(userId) {
        try {
            const user = await this.userRepository.getById(userId);
            if (!user) {
                throw buildAppError(new Error('User not found'), { serviceName: 'UserService', controllerName: 'getUserById' });
            }
            return user;
        } catch (error) {
            throw buildAppError(error, { serviceName: 'UserService', controllerName: 'getUserById' });
        }
    }
}

module.exports = UserService;