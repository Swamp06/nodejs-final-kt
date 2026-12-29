import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    slug:{
        type: String,
        default: "",
        enum: ["Терапевт","Стоматолог","Хирург","Педиатр","Дерматолог",]
    }
},
{
    timestamps:true
})

export default mongoose.model("Category" , categorySchema)