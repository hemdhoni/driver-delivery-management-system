const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
require("dotenv").config();

const User = require("./models/User");

mongoose.connect(process.env.MONGO_URI);

(async () => {

    const password = await bcrypt.hash("admin123", 10);

    await User.create({
        name: "Admin",
        email: "admin@test.com",
        password,
        role: "admin"
    });

    console.log("Admin Created");

    process.exit();

})();