import mongoose, {Types, version} from "mongoose";
const DataSchema = mongoose.DataSchema(
    {
        email: {type: String, required: true, unique: true, lowercase: true},
        password: {type: String, required: true},
        firstName: {type: String, required: true},
        lastName: {type: String, required: true},
        phone: {type: String, required: true},
    },
    {
        timestamps: true,
        versionKey: false,
    }
);
const UserModel = mongoose.model("users", DataSchema);
export default UserModel;
