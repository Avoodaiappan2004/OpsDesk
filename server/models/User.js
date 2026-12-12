
const mongoose = require("mongoose");
// const mongoose = require("mongoose");
const validator = require("validator");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            validate: {
                validator: (value) => validator.isEmail(value),
                message: "Please enter a valid email address"
            }
        },

        password: {
            type: String,
            required: true
        },
        role: {
            type: String,
            enum: ["admin", "employee"],
            default: "employee"
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
