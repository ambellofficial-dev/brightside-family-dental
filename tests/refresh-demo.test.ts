import { afterEach, expect, it, vi } from "vitest";
import { GET } from "@/app/api/refresh-demo/route";
import { refreshDemoData } from "@/lib/demo-data";

vi.mock("@/lib/demo-data", () => ({ refreshDemoData: vi.fn(async () => 18) }));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

const call = (authorization?: string) =>
  GET(
    new Request("http://localhost/api/refresh-demo", {
      headers: authorization ? { authorization } : {},
    }),
  );

function configure() {
  vi.stubEnv("CRON_SECRET", "right");
  vi.stubEnv("SUPABASE_SECRET_KEY", "secret");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "http://localhost:1");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "public");
}

it("refuses callers without the secret", async () => {
  configure();
  expect((await call()).status).toBe(401);
  expect((await call("Bearer wrong")).status).toBe(401);
  vi.stubEnv("CRON_SECRET", "");
  expect((await call("Bearer ")).status).toBe(401);
  expect(refreshDemoData).not.toHaveBeenCalled();
});

it("refreshes the samples for the daily job", async () => {
  configure();
  const response = await call("Bearer right");
  expect(await response.json()).toEqual({ appointments: 18 });
});
