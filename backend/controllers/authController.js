const bcrypt = require('bcryptjs')
const User = require('../models/User')
const generateToken = require('../utils/generateToken')

async function registerUser(req, res) {
  try {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' })
    }

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    })

    generateToken(res, user._id)

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

async function loginUser(req, res) {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email }).select('+password')
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    const passwordMatches = await bcrypt.compare(password, user.password)
    if (!passwordMatches) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    generateToken(res, user._id)

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

function logoutUser(req, res) {
  res.cookie('jwt', '', {
    httpOnly: true,
    expires: new Date(0),
  })

  res.json({ message: 'Logged out successfully' })
}

function getMe(req, res) {
  res.json({
    _id: req.user._id,
    name: req.user.name,
    email: req.user.email,
  })
}

module.exports = { registerUser, loginUser, logoutUser, getMe }