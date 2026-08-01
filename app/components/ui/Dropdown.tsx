import type { SelectHTMLAttributes } from "react"; export function Dropdown(props: SelectHTMLAttributes<HTMLSelectElement>) { return <select {...props} className="rounded-lg border px-3 py-2" />; }
