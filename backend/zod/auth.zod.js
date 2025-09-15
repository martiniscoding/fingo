import z from "zod"

export const signupZod = z.object({
    fullName : z.string().min(5, {message:"atleast 5 characters"}),
    email: z.string().email( {message:"invalid email"}),
    password:z.string().min(6, {message:"atleast 6 characters"}),
    mobile:z.string().min(10,{message:"atleast 10 characters"})
    
})