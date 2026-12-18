import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import { success } from "zod";

export async function GET(){
    try{
        await connectDB();

        return NextResponse.json({
            success: true,
            message: "MONGODB Berhasil terhubung",
        });
    }catch (error){
        console.error("MONGODB Error: ", error);
        
        return NextResponse.json({
            success:false,
            message: "Gagal terhubung ke MONGODB", 
        },
        {
            status: 500,
        }
    );
    }
}