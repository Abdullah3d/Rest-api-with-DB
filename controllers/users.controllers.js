const { v4: uuidv4 } = require('uuid');
const User = require('../models/users.model');

// All users pabo
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

//Get kore ekta user pabo 
const getOneUser = async (req, res) => {
    try {
        const user = await User.findOne({ id: req.params.id })
        res.status(200).json(user);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

// Create new user
const createUser = async (req, res) => {
    try {
        const newUser = new User({
            id: uuidv4(),
            name: req.body.name,
            age: req.body.age,
        });
        await newUser.save();
        res.status(201).json({ newUser });
    } catch (error) {
        res.status(500).json(error.message);
    }
};

// Update new user
const updateUser = async (req, res) => {
    try {
        const user = await User.findOne({ id: req.params.id });
        user.name = req.body.name;
        user.age = Number(req.body.age);
        await user.save();
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json(error.message);
    }
};

// Delete new user
const deleteUser = async (req, res) => {
    try {
        await User.deleteOne({ id: req.params.id });
        res.status(200).json({ message: "User is deleted" })
    } catch (error) {
        res.status(500).json(error.message);
    }
};

module.exports = { getAllUsers, getOneUser, createUser, updateUser, deleteUser };