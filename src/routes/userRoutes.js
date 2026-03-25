const express = require('express');
const userController = require('../controllers/UserController');
const validate = require('../middlewares/validate');
const { createUserSchema, updateUserSchema } = require('../schemas/userSchema');

const router = express.Router();

router.get('/', userController.getUsers);
router.get('/:id', userController.getUserById);
router.post('/', validate(createUserSchema), userController.createUser);
router.put('/:id', validate(updateUserSchema), userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
