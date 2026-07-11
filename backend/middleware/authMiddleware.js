const jwt = require("jsonwebtoken");

const auth = (roles = []) => {
    return (req, res, next) => {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token missing"
            });
        }

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            if (roles.length && !roles.includes(decoded.role)) {
                return res.status(403).json({
                    success: false,
                    message: "Access denied"
                });
            }

            req.user = decoded;
            next();

        } catch (err) {
            res.status(401).json({
                success: false,
                message: "Invalid Token"
            });
        }
    };
};

module.exports = auth;