import categoryController from "../controllers/categoryController.js";
import { Router } from "express";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const categoryRouter = Router()

categoryRouter.get("/getcategories" , categoryController.getAllCategories)
categoryRouter.post("/createcategory" , auth.authUser , admin.checkAdmin , categoryController.createCategories)
categoryRouter.patch("/updatecategory/:id" , auth.authUser , admin.checkAdmin , categoryController.updateCategory)
categoryRouter.delete("/deletecategory/:id" , auth.authUser , admin.checkAdmin , categoryController.deleteCategory)

export default categoryRouter
