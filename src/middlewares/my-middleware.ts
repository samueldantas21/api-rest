
import {Request, Response, NextFunction} from "express"

export function myMiddleware(
    request:Request,
    response:Response,
    next:NextFunction
){

    request.user_id = "123456"
    
    console.log("passou ")

    // usar o next pra chamar a proxima requisicao
    return next()
}