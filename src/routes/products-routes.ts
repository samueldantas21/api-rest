import { Router } from "express";
import { myMiddleware } from "../middlewares/my-middleware"
import { ProductsController } from "../controllers/ProductsControllers"

const productsRoutes = Router()

const productsController = new ProductsController() 

// ta passando la pro metodo de index no ProductsController
productsRoutes.get("/", productsController.index)

// ta passando la pro metodo de create no ProductsController
productsRoutes.post("/", myMiddleware, productsController.create)

export { productsRoutes }