const User = require('../models/User');
const { Op } = require('sequelize');

class UserRepository {
  async findAll({ search, sortBy = 'createdAt', order = 'DESC' }) {
    const where = {};
    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
      ];
    }
    return User.findAll({
      where,
      order: [[sortBy, order.toUpperCase()]],
    });
  }

  async findById(id) {
    return User.findByPk(id);
  }

  async create(userData) {
    return User.create(userData);
  }

  async update(id, userData) {
    const user = await User.findByPk(id);
    if (!user) return null;
    return user.update(userData);
  }

  async delete(id, hardDelete = false) {
    const user = await User.findByPk(id);
    if (!user) return null;
    await user.destroy({ force: hardDelete });
    return true;
  }
}

module.exports = new UserRepository();
