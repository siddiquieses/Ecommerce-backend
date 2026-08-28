const user = require('../models/user');

const bcrypt = require('bcryptjs')
exports.register = async (request, response) => {
  try {
    const { name, email, password } = request.body;
    const userexist = await user.findOne({ email })

    if (userexist) {
      return response.status(400).json({ message: "user already exists" })
    }
    const hashpassword = await bcrypt.hash(password, 10)

    const User = await user.create({ name, email, password: hashpassword });
    response.status(201).json({ id: User._id, name: user.name, email: user.email })
  }
  catch (error) {
    response.status(500).json({ message: error.message })
  }
}

exports.loginuser = async (request, response) => {
  try {
    const { email, password } = request.body;
    const User = await user.findOne({ email })

    if (!User) return response.status(400).json({ message: "invalid credentials" })

    const ismatch = await bcrypt.compare(password, User.password)
    if (!ismatch) return response.status(400).json({ message: "password not match" })

    response.status(200).json({ message: "user login" })
  }
  catch (error) {
    response.status(500).json({ message: error.message })
  }
}