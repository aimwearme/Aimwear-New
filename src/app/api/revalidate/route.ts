import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const provided =
    request.headers.get("x-revalidate-secret") ||
    request.nextUrl.searchParams.get("secret");

  if (!secret || provided !== secret) {
    return NextResponse.json({ message: "Invalid revalidation secret" }, { status: 401 });
  }

  try {
    const body = (await request.json().catch(() => ({}))) as {
      path?: string;
      tag?: string;
    };

    if (body.tag) {
      revalidateTag(body.tag, "default");
    } else {
      revalidateTag("seo", "default");
    }

    if (body.path) {
      revalidatePath(body.path);
    }

    return NextResponse.json({ revalidated: true, now: Date.now() });
  } catch {
    return NextResponse.json({ message: "Revalidation error" }, { status: 500 });
  }
}
