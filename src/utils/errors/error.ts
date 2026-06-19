export interface AppError extends Error{

    success : boolean
    status : number
    message : string
}