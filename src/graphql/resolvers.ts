
import { IResolvers } from "@graphql-tools/utils"
import { createUser, validateUser } from "../collections/users"
import { signToken } from "../auth"
import { ObjectId } from "mongodb"
import { getDB } from "../db/mongo"
import { User } from "../types"




export const resolvers:IResolvers={
    Query:{
        me: async (_, __, {user}) => {
            if(!user) return null;
            return {
                _id: user._id.toString(),
                ...user
            }
        }, 
    },
   
    User:{
    

       },
    
    Mutation:{
        register: async(_,{email,password})=>{
           const idDeClienteCreado =  await createUser(email,password)   
           return signToken(idDeClienteCreado);
        },
        login: async(_,{email,password})=>{
            const user = await validateUser(email,password);
            if(!user) throw new Error("Bad credentials");
            return signToken(user._id.toString());
            
        },

    }
}