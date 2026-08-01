import { NextResponse } from "next/server"; import { activities } from "@/app/data/activities"; export function GET() { return NextResponse.json({ items: activities }); }
