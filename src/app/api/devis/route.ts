import { handleQuote } from "@/modules/contact";
export async function POST(request: Request) {
  return handleQuote(request);
}
