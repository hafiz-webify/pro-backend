const adminAuth = (req, res, next) => {
  // TEMP: allow all requests
  next();
};

module.exports = adminAuth;
