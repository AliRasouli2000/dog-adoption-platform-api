const Dog = require("../models/Dog");

module.exports.dogs_post = async (req, res) => {
    const {name, description} = req.body;
    const owner = req.userId

    try {
        const dog = await Dog.create({name, description, owner});
        return res.status(201).json({message: "Dog registered succesfully"})
    } catch (err) {
        return res.status(400).json({error: err.message})
    }
}

module.exports.dogs_adopt_post = async (req, res) => {
    const id = req.params.id;
    const userId = req.userId
    const {message} = req.body

    try {
        const dog = await Dog.findById(id);
        if (dog) {
            if (dog.status !== "adopted" && dog.owner.toString() !== userId) {
                dog.status = "adopted";
                dog.adoptedBy = userId;
                dog.thankYouMessage = message;
                await dog.save();
                return res.status(200).json({message: "Thank you for adopting this dog!"})
            } else {
                return res.status(403).json({error: "Sorry, you can't adopt this dog"})
            }
        } else {
            return res.status(404).json({error: "Dog not found"})
        }
        
    } catch(err) {
        return res.status(500).json({error: err.message})
    }
}

module.exports.dogs_registered_get = async (req, res) => {
    try {
        const userId = req.userId;
        const status = req.query.status;
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const skip = (page - 1) * limit;
    
        if (status) {
            const dogs = await Dog.find({ status, owner: userId }).skip(skip).limit(limit);
            return res.status(200).json(dogs);
        } else {
            const dogs = await Dog.find({ owner: userId }).skip(skip).limit(limit);
            return res.status(200).json(dogs);
        }
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
}

module.exports.dogs_adopted_get = async (req, res) => {
    try {
        const userId = req.userId;
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const dogs = await Dog.find({ adoptedBy: userId }).skip(skip).limit(limit);
        return res.status(200).json(dogs);
    
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
}

module.exports.dogs_delete = async (req, res) => {
    try {
        const dogId = req.params.id
        const dog = await Dog.findById(dogId);

        if (dog) {
            if (dog.status !== "adopted") {
                await Dog.findByIdAndDelete(dogId);
                return res.status(200).json({message: "Dog deleted successfully"})
            } else {
                return res.status(403).json({error: "Dog has been adopted"})
            }
        } else {
            return res.status(404).json({error: "Dog not found"})
        }
    } catch(err) {
        return res.status(500).json({error: "Server error"})
    }
}