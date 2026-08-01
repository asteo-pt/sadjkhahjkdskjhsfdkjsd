import { NextResponse } from "next/server"; import { observations } from "@/app/data/observations"; export function GET() { return NextResponse.json({ items: observations }); }
