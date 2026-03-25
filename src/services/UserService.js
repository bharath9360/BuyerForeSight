const userRepository = require('../repositories/UserRepository');
const AppError = require('../utils/AppError');

class UserService {
  async getUsers(query) {
    const validSortFields = ['name', 'email', 'role', 'createdAt', 'updatedAt'];
    let { search, sortBy = 'createdAt', order = 'DESC' } = query;
    
    if (sortBy && !validSortFields.includes(sortBy)) {
      throw new AppError(400, `Invalid sortBy field. Allowed fields: ${validSortFields.join(', ')}`);
    }
    if (order && !['ASC', 'DESC'].includes(order.toUpperCase())) {
      throw new AppError(400, 'Invalid order field. Allowed values: ASC, DESC');
    }

    return userRepository.findAll({ search, sortBy, order });
  }

  async getUserById(id) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new AppError(404, 'User not found');
    }
    return user;
  }

  async createUser(userData) {
    try {
      return await userRepository.create(userData);
    } catch (error) {
      if (error.name === 'SequelizeUniqueConstraintError') {
         throw new AppError(409, 'Email already in use');
      }
      throw error;
    }
  }

  async updateUser(id, userData) {
    try {
      const updatedUser = await userRepository.update(id, userData);
      if (!updatedUser) {
        throw new AppError(404, 'User not found');
      }
      return updatedUser;
    } catch (error) {
      if (error.name === 'SequelizeUniqueConstraintError') {
         throw new AppError(409, 'Email already in use');
      }
      throw error;
    }
  }

  async deleteUser(id, hardDelete) {
    const isDeleted = await userRepository.delete(id, hardDelete);
    if (!isDeleted) {
      throw new AppError(404, 'User not found');
    }
    return true;
  }
}

module.exports = new UserService();
