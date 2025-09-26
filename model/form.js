const mongoose = require('mongoose');
const ashFormSchema = mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true }
}, { timestamps: true })
const AshForm = mongoose.model("AshForm", ashFormSchema)
module.exports = AshForm;