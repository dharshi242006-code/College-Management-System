import jwt from 'jsonwebtoken';
import User from '../schema/User.js';

export const protect = async (req, res, next) => {
    try {
        const header = req.headers.authorization || '';
        const token = header.startsWith('Bearer ') ? header.slice(7) : null;

        if (!token) {
            return res.status(401).json({ message: 'Not authorized, token missing' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(401).json({ message: 'User no longer exists' });
        }

        req.user = user;
        next();
    } catch (error) {
        const message = error.name === 'TokenExpiredError'
            ? 'Token expired, please login again'
            : 'Not authorized, invalid token';
        res.status(401).json({ message });
    }
};
