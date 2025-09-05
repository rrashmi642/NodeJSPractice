import { Model, Schema } from "mongoose";

const userSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, lowercase: true, required: true, unique: true },
    phone:{type: String, required: true, unique: true},
    password: { type: String, required: true, minLength: [3,'3 chars'], maxLength: [10,'10 chars'] },
    createdAt: { type: Date, default: Date.now }
});



const User = Model("User", userSchema);
export default User;
