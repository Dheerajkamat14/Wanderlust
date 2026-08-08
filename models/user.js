const mongoose = require("mongoose");

const schema = mongoose.Schema;
const model = mongoose.model;

const passportLocalMongoose =
    require("passport-local-mongoose").default;

const userSchema = new schema({
    email: {
        type: String,
        required: true
    }
});

userSchema.plugin(passportLocalMongoose);

module.exports = model("User", userSchema);