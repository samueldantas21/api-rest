// aqui e o server o local do server

import express, {Request, Response, NextFunction} from "express"
import { ZodError } from "zod"

import { routes } from "./routes/index"
import { AppError } from "./utils/AppError"

const PORT = 3333 

const app = express()

// tem q dizer qvai utilizar o json ou alguma outra pra funcnionar
app.use(express.json())

app.use( routes )



// aqui e o tratamento de erro da aplicacao
app.use((error:any, request:Request, response:Response, next:NextFunction) => {
    if(error instanceof AppError){
        return response.status(error.statusCode).json({message:error.message})
    }

    if(error instanceof ZodError ) {//se de erro olha isso
        return response
            .status(400)
            .json({message:"validation errror! ", issus:error.format() })
    }



    response.status(500).json({message: error.message})
})



app.listen(PORT,() => console.log(`server is runningat ${PORT}`))