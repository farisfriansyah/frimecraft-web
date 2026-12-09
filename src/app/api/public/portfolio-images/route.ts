import { getPortfolioImageResponse } from "@/lib/portfolio-image";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const filename = new URL(request.url).searchParams.get("filename");
  return getPortfolioImageResponse(filename || "");
}
