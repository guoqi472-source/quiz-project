// backend/utils/validate.js

const validate = (schema, data) => {
  
  const result = schema.safeParse(data);

  if (result.success) {
    return {
      success: true,
      data: result.data,
    };
  }

  return {
    success: false,
    error: result.error.errors.map(e => e.message).join(", "),
  };
  
};

module.exports = validate;