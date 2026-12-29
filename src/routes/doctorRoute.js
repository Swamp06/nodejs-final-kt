import { Router } from "express";
import doctorController from "../controllers/doctorController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const doctorRouter = Router()

doctorRouter.get("/getdoctors" , doctorController.GetDoctors)
doctorRouter.get("/getdoctor/:id" , doctorController.GetDoctor)
doctorRouter.post("/postdoctor" , auth.authUser , admin.checkAdmin, doctorController.CreateDoctor)
doctorRouter.patch("/patchdoctor/:id" , auth.authUser , admin.checkAdmin, doctorController.UpdateDoctor)
doctorRouter.delete("/deletedoctor/:id" , auth.authUser , admin.checkAdmin, doctorController.DeleteDoctor)

export default doctorRouter
