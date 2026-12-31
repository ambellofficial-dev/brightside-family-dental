import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { bookAppointment } from "@/app/(booking)/book/actions";

const { rpc, insert } = vi.hoisted(() => ({ rpc: vi.fn(), insert: vi.fn() }));
vi.mock("@/lib/supabase/public", () => ({
  createPublicClient: () => ({ rpc, from: () => ({ insert }) }),
}));

const slot = "2027-01-05T16:00:00.000Z"; // Tue 10:00 AM in Austin

function book(changes: Record<string, string> = {}) {
  const form = new FormData();
  const fields = {
    name: "Ann Lee",
    email: "ann@example.com",
    phone: "(512) 555-0100",
    service: "kids",
    startsAt: slot,
    ...changes,
  };
  for (const [key, value] of Object.entries(fields)) form.set(key, value);
  return bookAppointment({ status: "idle" }, form);
}

beforeEach(() => {
  vi.useFakeTimers({ now: new Date("2027-01-04T15:00:00Z"), toFake: ["Date"] });
  vi.spyOn(console, "error").mockImplementation(() => {});
  rpc.mockReset().mockResolvedValue({ data: [], error: null });
  insert.mockReset().mockResolvedValue({ error: null });
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

it("books an open slot", async () => {
  expect(await book()).toMatchObject({
    status: "success",
    booking: { when: "Tue, Jan 5 at 10:00 AM" },
  });
  expect(insert).toHaveBeenCalledOnce();
});

it("refuses a slot that is already taken", async () => {
  rpc.mockResolvedValue({ data: [{ starts_at: "2027-01-05T16:00:00+00:00" }], error: null });
  expect((await book()).status).toBe("conflict");
  expect(insert).not.toHaveBeenCalled();
});

it("reports a conflict when someone else books at the same moment", async () => {
  insert.mockResolvedValue({ error: { code: "23505", message: "duplicate" } });
  expect((await book()).status).toBe("conflict");
});

it.each([
  ["in the past", "2027-01-04T14:00:00.000Z"],
  ["on a Sunday", "2027-01-10T16:00:00.000Z"],
  ["after closing", "2027-01-05T23:00:00.000Z"],
  ["beyond 14 days", "2027-01-19T16:00:00.000Z"],
])("refuses a time %s", async (_reason, startsAt) => {
  expect((await book({ startsAt })).status).toBe("conflict");
  expect(insert).not.toHaveBeenCalled();
});

it("points out invalid fields", async () => {
  expect(await book({ email: "nope", phone: "123" })).toMatchObject({
    status: "invalid",
    errors: { email: expect.any(String), phone: expect.any(String) },
  });
});

it("stops bots that fill in the hidden field", async () => {
  expect((await book({ leave_blank: "x" })).status).toBe("error");
  expect(insert).not.toHaveBeenCalled();
});

it("explains the submission limit", async () => {
  insert.mockResolvedValue({ error: { code: "PT429", message: "Too many requests" } });
  expect(await book()).toMatchObject({
    status: "error",
    message: expect.stringContaining("Too many requests"),
  });
});
