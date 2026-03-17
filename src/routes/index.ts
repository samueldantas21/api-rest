// esse arquivo e pra juntar as rotas

import { Router } from "express";



import { productsRoutes } from "./products-routes";

const routes = Router()

routes.use("/products", productsRoutes)

export {routes}