import { NextResponse } from "next/server"; import { gallery } from "@/app/data/gallery"; export function GET() { return NextResponse.json({ items: gallery }); }
