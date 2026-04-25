const mongoose= require("mongoose");

const dogSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    }, 
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    adoptedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },
    status: {
        type: String,
        enum: ["available", "adopted"],
        default: "available"
    },
    thankYouMessage: {
        type: String
    }
}, { timestamps: true })


dogSchema.post("save", function (doc, next) {
    console.log("New dog was registered and saved", doc);
    next();
})


const Dog = mongoose.model("dog", dogSchema);

module.exports = Dog;