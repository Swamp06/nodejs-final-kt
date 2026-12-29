import fileService from "../services/fileService.js";
import Doctor from "../models/Doctor.js";

export default new class ServiceController{
    async CreateDoctor(req, res) {
        try {
            const imagesPath = [];
            if (req.files && req.files.images) {
            
            const files = Array.isArray(req.files.images) ? req.files.images : [req.files.images]
                for (const file of files) {
                
                let checkFile = await fileService.saveFile(file);
                
                imagesPath.push(checkFile);
                
            }
        }

            const {name, clinic, experience, price, categoryId, images, description, userId} = req.body
            const doctors = await Doctor.create({name, clinic, experience, price, categoryId, images: imagesPath, description, userId})
            res.status(201).json(doctors)
        } catch (err) {
            res.status(400).json({message: "Ошибка при добавлении доктора: " + err})
        }
    }

    async GetDoctors(req , res){
        try {
            const {
                name,
                clinic,
                experience,
                categoryId,
                userId,
                priceFrom,
                priceTo
            } = req.query;

            const filter = {};

            if (name) {
                filter.name = { $regex: name, $options: "i" };
            }
            if (clinic) {
                filter.clinic = { $regex: clinic, $options: "i" };
            }
            if (experience) {
                filter.experience = { $regex: experience, $options: "i" };
            }
            if (categoryId) {
                filter.categoryId = categoryId;
            }
            if (userId) {
                filter.userId = userId;
            }
            if (priceFrom || priceTo) {
                filter.price = {};
                if (priceFrom) filter.price.$gte = Number(priceFrom);
                if (priceTo) filter.price.$lte = Number(priceTo);
            }

            const doctors = await Doctor.find(filter);
            res.status(200).json(doctors);
        } catch (err) {
            res.status(400).json({message: "Ошибка при получении докторов: " + err})
        }
    }

    async GetDoctor(req , res){
        try {
            const {id} = req.params
            const doctor = await Doctor.findById(id)
        
            res.status(200).json(doctor)
        } catch (err) {
            res.status(400).json({message: "Ошибка при получении доктора: " + err})
        }
    }

    async UpdateDoctor(req,res){
        try {
            const {id} = req.params
            const {name, clinic, experience, price, categoryId, description, userId} = req.body
            const doctor = await Doctor.findByIdAndUpdate(id , {name, clinic, experience, price, categoryId, description, userId})
            
            res.status(200).json(doctor)
        } catch (err) {
            res.status(400).json({message: "Ошибка при обновлении доктора: " + err})
        }
    }

    async DeleteDoctor(req,res){
        try {
            const {id} = req.params

            const doctor = await Doctor.findByIdAndDelete(id)
            res.status(200).json(doctor)
        } catch (err) {
            res.status(400).json({message: "Ошибка при удалении доктора: " + err})
        }
    }
}
