import User from '../models/user.model.js'
import jwt from 'jsonwebtoken'
import { expressjwt } from "express-jwt";
import config from './../../config/config.js'
import errorController from './error.controller.js'  // Make sure path is correct

const signin = async (req, res) => { 
  try {
    let user = await User.findOne({ email: req.body.email }) 
    if (!user) {
      return res.status(401).json({ error: "User not found" }) 
    }
    if (!user.authenticate(req.body.password)) {
      return res.status(401).json({ error: "Email and password don't match." })
    }
    const token = jwt.sign(
      { _id: user._id, role: user.role },   // include role in token
      config.jwtSecret, 
      { expiresIn: '1h' }
    ) 
    
    res.cookie('t', token, { httpOnly: true, maxAge: 3600000 }) // 1 hour cookie

    return res.json({
      token, 
      user: {
        _id: user._id, 
        name: user.name,
        email: user.email,
        role: user.role   // include role in returned user info
      }
    })
  } catch (err) {
    errorController.getErrorMessage(err.message)
    return res.status(401).json({ error: "Could not sign in" }) 
  }
}

const signout = (req, res) => { 
  res.clearCookie("t")
  return res.status(200).json({ message: "Signed out" }) 
}

const requireSignin = expressjwt({ 
  secret: config.jwtSecret, 
  algorithms: ["HS256"],
  userProperty: 'auth'
})

const hasAuthorization = (req, res, next) => { 
  const authorized = req.profile && req.auth && (req.profile._id.toString() === req.auth._id)
  if (!authorized) {
    return res.status(403).json({ error: "User is not authorized" }) 
  }
  next()
}

// Middleware to check if user is admin
const isAdmin = (req, res, next) => {
  if (req.auth && req.auth.role === 'admin') {
    next()
  } else {
    return res.status(403).json({ error: 'Admin resource. Access denied.' })
  }
}

export default { signin, signout, requireSignin, hasAuthorization, isAdmin }
