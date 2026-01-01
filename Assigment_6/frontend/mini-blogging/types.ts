export type LoginForm = {
    username:string,
    password:string
}

export type RegisterForm = LoginForm & {
    name:string
}