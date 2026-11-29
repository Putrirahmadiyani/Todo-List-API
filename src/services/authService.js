const User = require("../models/User");
const AppError = require("../utils/AppError");
const generateToken = require("../utils/generateToken");

const register = async (userData) => {
    const { name, email, password } = userData;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new AppError("Email sudah terdaftar", 409);
    }

    const newUser = await User.create({
        name,
        email,
        password
    });

    const token = generateToken(newUser);

    return {
        user: {
            id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role
        },
        token
    };
};

const login = async (email, password) => {
    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.comparePassword(password))) {
        throw new AppError("Email atau password salah", 401);
    }

    if (user.archived) {
        throw new AppError("Akun tidak aktif", 403);
    }

    const token = generateToken(user);

    return {
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        },
        token
    };
};

module.exports = {
    register,
    login
};