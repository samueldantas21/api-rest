import { AppError } from "../utils/AppError";
import { Request,Response } from "express"
import { z } from "zod"


class ProductsController{


index(request:Request,response:Response) {

    const {page,limit} = request.query

    response.send(`pagina ${page} de ${limit} `)


}


create(request:Request,response:Response){
    const bodySchema = z.object({
        name: z.string({required_error:"name is required"})
        .trim()
        .min(6,{message:"Name must be 6 or more characters"}),

        price: z.number({required_error:"price is required"})
        .positive({message:"price must be positive"}),

    })

    const {name,price} = bodySchema.parse(request.body)





    // if( !name ) {
    //     throw new AppError("nome do produto e obrigatorio",400)
    // }

    // if(name.trim().length < 6){
    //     throw new AppError("nome do produto tem q ter pelo menos 6 caracteres")
    // }


    // if(!price ) {
    //     throw new AppError("preco do produto e obrigatorio",400)
    // }
    // if(price < 0){
    //     throw new AppError("preco do produto nao pode ser menor q zero")
    // }


    //throw new Error("erro de exemplo")
    //throw new AppError("erro ao tentar criar um produto!")

    response.status(201).json( {name,price,user_id:request.user_id} )

}


}
export {ProductsController}