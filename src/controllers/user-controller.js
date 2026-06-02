const { StatusCodes } = require('http-status-codes');
const UserService = require('../services/user-service');
const { sendSuccessResponse, sendErrorResponse } = require('../utils');

const userService = new UserService();

const create = async (req, res) => {
    try {
        const response = await userService.create({
            email: req.body.email,
            password: req.body.password
        });
        return sendSuccessResponse(res, StatusCodes.CREATED, 'Successfully created a new user', response, []);
    } catch (error) {
        return sendErrorResponse(res, error);
    }
}

const signIn = async (req, res) => {
    try {
        const response = await userService.signIn(req.body.email, req.body.password);
        return sendSuccessResponse(res, StatusCodes.OK, 'Successfully signed in', response, []);
    } catch (error) {
        return sendErrorResponse(res, error);
    }
}

const isAuthenticated = async (req, res) => {
    try {
        const token = req.headers['x-access-token'];
        const response = await userService.isAuthenticated(token);
        return sendSuccessResponse(res, StatusCodes.OK, 'user is authenticated and token is valid', response, []);
    } catch (error) {
        return sendErrorResponse(res, error);
    }
}

const isAdmin = async (req, res) => {
    try {
        const response = await userService.isAdmin(req.body.id);
        return sendSuccessResponse(res, StatusCodes.OK, 'Successfully fetched whether user is admin or not', response, []);
    } catch (error) {
        return sendErrorResponse(res, error);
    }
}

const getUserById = async (req, res) => {
    try {
        const userId = req.params.id;
        const response = await userService.getUserById(userId);
        return sendSuccessResponse(res, StatusCodes.OK, 'Successfully fetched user', response, []);
    } catch (error) {
        return sendErrorResponse(res, error);
    }
}

module.exports = {
    create,
    signIn,
    isAuthenticated,
    isAdmin,
    getUserById
}