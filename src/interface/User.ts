export type RegisterInput={
    name: string,
    email:string,
    password: string,
    rePassword?:string
}

export type LoginInput={
    email:string,
    password: string,
}