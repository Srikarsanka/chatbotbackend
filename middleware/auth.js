const jwt = require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()
const encrypt_key = process.env.encrypt_key;

const auth = async (req, res, next) => {
      try {
            const token = req.cookies.token;
            if (token) {
                  const decoded = jwt.verify(token, encrypt_key);
                  req.user = decoded.user; // { id, email } from login token
                  next(); // ✅ token is valid, move to the route handler
            } else {
                  res.status(401).json({ message: "No token, authorization denied" });
            }
      } catch (err) {
            console.log("Internal server error", err);
            res.status(401).json({ message: "Token is not valid" });
      }
}

module.exports = auth;