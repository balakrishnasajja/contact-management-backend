const mongoose = require('mongoose');

const contactSchema = mongoose.Schema({

    user_id : {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User",
    },

    name: {
        type: String,
        required: [true, "Please add a name for contact"],
    },

    email : {
        type: String,
        required: [true, "Please add an email for contact"],
    },

    phone : {
        type: String,
        required: [true, "Please add a phone number for contact"],
    }

}, {
    timestamps: true,
});

module.exports = mongoose.model("Contact", contactSchema);