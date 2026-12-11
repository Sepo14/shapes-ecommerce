"use server"

import { auth } from "@/auth"
import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export default async function DeleteProduct(id: string) {

    const session = await auth()

    if (session?.user.role === "CUSTUMER" || !session) {
        throw new Error("User unauthorized")
    }

    await prisma.product.delete({ where: { id } })

    revalidatePath("/admin/products")

}