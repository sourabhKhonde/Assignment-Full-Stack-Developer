class QueryBuilder {
  constructor(model) {
    this.model = model;
    this.query = {};
    this.sortOptions = {};
    this.populateOptions = [];
  }

  filter(filters) {
    Object.keys(filters).forEach((key) => {
      const value = filters[key];
      if (value !== undefined && value !== null && value !== '') {
        switch (key) {
          case 'type':
            this.query.type = value;
            break;
          case 'category':
            this.query.category = { $regex: value, $options: 'i' };
            break;
          case 'startDate':
            if (!this.query.date) this.query.date = {};
            this.query.date.$gte = new Date(value);
            break;
          case 'endDate':
            if (!this.query.date) this.query.date = {};
            const endDateObj = new Date(value);
            endDateObj.setHours(23, 59, 59, 999);
            this.query.date.$lte = endDateObj;
            break;
          default:
            this.query[key] = value;
        }
      }
    });
    return this;
  }

  sort(field, order = -1) {
    this.sortOptions[field] = order;
    return this;
  }

  populate(path, select) {
    const populateObj = { path };
    if (select) populateObj.select = select;
    this.populateOptions.push(populateObj);
    return this;
  }

  async execute() {
    let query = this.model.find(this.query);

    this.populateOptions.forEach((populate) => {
      query = query.populate(populate);
    });

    if (Object.keys(this.sortOptions).length > 0) {
      query = query.sort(this.sortOptions);
    }

    return await query;
  }

  async paginate(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    let query = this.model.find(this.query);

    this.populateOptions.forEach((populate) => {
      query = query.populate(populate);
    });

    if (Object.keys(this.sortOptions).length > 0) {
      query = query.sort(this.sortOptions);
    }

    const [data, total] = await Promise.all([
      query.skip(skip).limit(limit),
      this.model.countDocuments(this.query),
    ]);

    return {
      data,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }
}

module.exports = QueryBuilder;

