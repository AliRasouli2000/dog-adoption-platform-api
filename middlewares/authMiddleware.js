const jwt = require("jsonwebtoken");
const Dog = require("../models/Dog")

const requireAuth = (req, res, next) => {
    const token = req.cookies.jwt;

    if (token) {
        jwt.verify(token, process.env.JWT_SECRET, (err, decodedToken) => {
            if (err) {
                return res.status(401).json({error: "Unauthorized"})
            } else {
                req.userId = decodedToken.id;
                next();
            }
        } )
    } else {
        return res.status(401).json({error: "Unauthorized"})
    }
}

const isDogOwner = async (req, res, next) => {
    try {
        const dogId = req.params.id;
        const dog = await Dog.findById(dogId);
  
        if (dog) {
            if (dog.owner.toString() === req.userId) {
                return next();
            } else {
                return res.status(403).json({ error: "Forbidden" });
            }
        } else {
            return res.status(404).json({ error: "Dog not found" });
        }
  
    } catch (err) {
        return res.status(500).json({ error: "Server error" });
    }
  };


module.exports = {requireAuth, isDogOwner};