
// sempre e bom criar essa classe quando quiser criar Exceção dentro do controller requisicao
class AppError{

    message:string
    statusCode:number

    constructor(message:string, statusCode: number = 400){
        // pegando o status error e a messangen

        this.message = message
        this.statusCode = statusCode
    }

}
export {AppError}