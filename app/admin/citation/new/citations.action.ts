"use server";

import { prisma } from "@/src/lib/prisma";
import { redirect } from "next/navigation";

export async function citationsAction (citation: {
    text: string,
    author: string,
}){
    try{
        await prisma.user.create({
            data: {
                text: citation.text,
                autor: citation.author,
            }
        });
        
    } catch{
        return {
            error: "Failed to create citation"
        }
    }

    redirect("/admin");
}

export async function deleteCitation (id: number){
    try{
        await prisma.user.delete({
            where: {
                id: id
            }
        });
        
    } catch{
        return {
            error: "Failed to delete citation"
        }
    }

    return {
        message: "Citation deleted successfully"
    }
}

export async function modifyCitation (id: number, ciation:{
    text: string,
    author: string,
}){
    try{
        await prisma.user.update({
            where: {
                id: id
            },
            data: {
                text: ciation.text,
                autor: ciation.author,
            }
        });
        
    } catch{
        return {
            error: "Failed to modify citation"
        }
    }


    redirect("/admin");
}
