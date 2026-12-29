export default new class Admin{
    checkAdmin(req, res , next){
        if (req.user?.role !== "chief") {
            return res.status(403).json({message: "Доступ только для администратора"})
        }   
        next() 
    }
}