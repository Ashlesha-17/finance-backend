const auth = (req, res, next) => {
  req.user = {
    id: "123",
    role: req.headers.role || "viewer"
  };

  next();
};

module.exports = auth;