class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  async create(data) {
    try {
      const result = await this.model.create(data);
      return result;
    } catch (error) {
      throw error;
    }
  }

  async findById(id, options = {}) {
    try {
      const result = await this.model.findByPk(id, options);
      return result;
    } catch (error) {
      throw error;
    }
  }

  async findOne(options = {}) {
    try {
      const result = await this.model.findOne(options);
      return result;
    } catch (error) {
      throw error;
    }
  }

  async findAll(where = {}, options = {}) {
    try {
      const result = await this.model.findAll({ where, ...options });
      return result;
    } catch (error) {
      throw error;
    }
  }

  async update(id, data) {
    try {
      const instance = await this.model.findByPk(id);
      if (!instance) {
        return null;
      }
      const result = await instance.update(data);
      return result;
    } catch (error) {
      throw error;
    }
  }

  async delete(id) {
    try {
      const instance = await this.model.findByPk(id);
      if (!instance) {
        return false;
      }
      await instance.destroy();
      return true;
    } catch (error) {
      throw error;
    }
  }

  async count(where = {}) {
    try {
      const count = await this.model.count({ where });
      return count;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = BaseRepository;
