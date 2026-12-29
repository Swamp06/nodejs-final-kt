import Category from "../models/Category.js"

export default new class CategorySchema{
    async createCategories(req,res){
        try {
            const {name , slug} = req.body

            if (!name) {
                return res.status(400).json({message:"Название категории обязательно"})
            }
            const twin = await Category.findOne({name})

            if (twin) {
                return res.status(400).json({message:"Такое название уже существует"})
            }

            const category = await Category.create({name , slug: slug || name.toLowerCase().replaceAll(" " , "-")})
            res.status(201).json(category)
        } catch (error) {
            res.status(500).json({message: "Ошибка при добавлении категории" + error})
        }
    }


    async getAllCategories(req,res){
        try {
            const category = await Category.find()
            res.status(200).json(category)
        } catch (error) {
            res.status(500).json({message: "Ошибка при получении категорий" + error})

        }
    }

    async updateCategory(req,res){
        try {
            const {name , slug} = req.body ?? {}
            const category = await Category.findByIdAndUpdate(req.params.id , {name , slug} , {returnDocument: "after" , runValidators: true})
            if (!category) return res.status(404).json({message: "Категория не найдена"})
            res.json(category)
        } catch (error) {
            res.status(400).json({message: "Ошибка при обновлении категории: " + error})
        }
    }

    async deleteCategory(req,res){
        try {
            const category = await Category.findByIdAndDelete(req.params.id)
            if (!category) return res.status(404).json({message: "Категория не найдена"})
            res.json(category)
        } catch (error) {
            res.status(400).json({message: "Ошибка при удалении категории: " + error})
        }
    }
}
