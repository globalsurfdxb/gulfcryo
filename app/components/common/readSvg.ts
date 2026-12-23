import { readFileSync } from "node:fs";
import path from "node:path";

// server only: an SVG from /public as markup, for inlining when CSS needs to restyle its strokes
const readSvg = (publicPath: string) => readFileSync(path.join(process.cwd(), "public", publicPath), "utf8");

export default readSvg;
