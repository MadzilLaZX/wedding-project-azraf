import { icsFile } from "@/lib/calendar";

// Static file at build time; opening it on iOS/macOS offers "Add to Calendar",
// and Outlook/Android calendar apps import it directly.
export const dynamic = "force-static";

export function GET() {
  return new Response(icsFile(), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="meraj-raisa-wedding-reception.ics"',
    },
  });
}
