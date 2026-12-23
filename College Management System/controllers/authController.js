import jwt from 'jsonwebtoken';
import User from '../schema/User.js';

const signToken = (id) =>
    jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '7d'
    });

const userResponse = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    profileImage: user.profileImage || ''
});

// POST /api/auth/register
export const register = async (req, res) => {
    try {
        const { name, email, password, profileImage = '' } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Name, email and password are required' });
        }

        const exists = await User.findOne({ email: email.toLowerCase().trim() });
        if (exists) {
            return res.status(409).json({ message: 'Email already registered' });
        }

        if (profileImage && !/^data:image\/(png|jpeg|jpg|webp);base64,/.test(profileImage)) {
            return res.status(400).json({ message: 'Please upload a PNG, JPG or WEBP image' });
        }
        if (profileImage.length > 5 * 1024 * 1024) {
            return res.status(413).json({ message: 'Profile image is too large. Please choose a smaller image (under 5 MB).' });
        }

        const user = await User.create({ name, email, password, profileImage });

        res.status(201).json({
            message: 'Registered Successfully',
            token: signToken(user._id),
            user: userResponse(user)
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// POST /api/auth/login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');

        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        res.status(200).json({
            message: 'Login Successful',
            token: signToken(user._id),
            user: userResponse(user)
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /api/auth/me
export const getMe = (req, res) => {
    res.status(200).json({ user: userResponse(req.user) });
};
