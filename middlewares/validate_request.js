const validateRequest = (schema) => async (req, res, next) => {
  try {
    await schema.validate(
      {
        body: req.body,
        query: req.query,
        params: req.params,
      },
      { strict: true }
    );

    return next();
  } catch (e) {
    return res.status(200).send({
      success: false,
      errors: e.errors,
    });
  }
};

module.exports = validateRequest;
