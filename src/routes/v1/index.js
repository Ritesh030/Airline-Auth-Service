const express = require('express');

const UserController = require('../../controllers/user-controller');
const { AuthRequestValidators } = require('../../middlewares/index');

const router = express.Router();

router.post(
    '/auth/signup',
    AuthRequestValidators.validateUserAuth,
    UserController.create
);
router.post(
    '/auth/signin',
    AuthRequestValidators.validateUserAuth,
    UserController.signIn
);

router.get(
    '/auth/isAuthenticated',
    UserController.isAuthenticated
);

router.get(
    '/auth/isAdmin',
    AuthRequestValidators.validateIsAdminRequest,
    UserController.isAdmin
);

router.get(
    '/auth/user/:id',
    UserController.getUserById
);

module.exports = router;