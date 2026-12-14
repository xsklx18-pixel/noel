import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { sendTrialEmails, isResendConfigured } from "@/lib/resend";
import { scheduleSlots } from "@/content/schedule";

const bodySchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  nativeLanguage: z.enum(["russian", "korean", "other"]),
  preferredSlot: z.string().trim().min(1).max(120),
  learnLanguage: z.enum(["english", "japanese", "korean", "chinese"]),
  messenger: z.string().trim().max(120).optional().or(z.literal("")),
  locale: z.enum(["en", "ru"]).default("en"),
});

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        code: "CONFIG_MISSING",
        message: "Supabase is not configured",
      },
      { status: 503 }
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", message: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION",
        message: "Invalid form data",
        issues: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const validSlotIds = new Set(scheduleSlots.map((s) => s.id));
  if (!validSlotIds.has(data.preferredSlot)) {
    return NextResponse.json(
      { ok: false, code: "INVALID_SLOT", message: "Unknown time slot" },
      { status: 400 }
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { ok: false, code: "CONFIG_MISSING", message: "Supabase is not configured" },
      { status: 503 }
    );
  }

  const { error } = await supabase.from("trial_bookings").insert({
    name: data.name,
    email: data.email.toLowerCase(),
    native_language: data.nativeLanguage,
    preferred_slot: data.preferredSlot,
    learn_language: data.learnLanguage,
    messenger: data.messenger || null,
    locale: data.locale,
  });

  if (error) {
    console.error("[trial_bookings]", error.message);
    return NextResponse.json(
      { ok: false, code: "DB_ERROR", message: "Could not save booking" },
      { status: 500 }
    );
  }

  const emailResult = await sendTrialEmails({
    name: data.name,
    email: data.email,
    nativeLanguage: data.nativeLanguage,
    preferredSlot: data.preferredSlot,
    learnLanguage: data.learnLanguage,
    messenger: data.messenger,
    locale: data.locale,
  });

  return NextResponse.json({
    ok: true,
    emailSent: emailResult.ok && !emailResult.skipped,
    emailSkipped: Boolean(emailResult.skipped) || !isResendConfigured(),
  });
}
