const { get } = require("lodash");

module.exports = function getPaginationData(query) {
  const pageSize = get(query, "pageSize");
  const page = get(query, "page");

  const offset = Number(page) * Number(pageSize);
  const limit = Number(pageSize);

  return {
    offset,
    limit,
    isPagination: !Number.isNaN(offset) && !Number.isNaN(limit),
  };
};
