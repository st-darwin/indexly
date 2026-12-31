import { z } from "zod";


// requirements for the inputs 

export const signUpSchema = z.object({
  fullName: z.string().min(3).max(100),
  email: z.string().email(),
  universityId : z.coerce.number(),
  universityCard : z.string().nonempty("Univerity card is required"),
  password: z.string().min(8),
});

export const signInSchema = z.object({
    email:z.string().email(),
    password:z.string().min(8)
})