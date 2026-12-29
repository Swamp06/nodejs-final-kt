import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
    name:{
        type:String,
        required: true,
        trim: true
    },
    clinic:{
        type:String,
        required: true,
    },
    experience:{
        type: String,
        required: true
    },
    price:{
        type: Number,
        required:true
    },
    categoryId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },
    images:{
        type: [String],
        required:true
    },
    description:{
        type:String
    },
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: false
    }
}, {timestamps: true})

export default mongoose.model("doctor" , doctorSchema)
