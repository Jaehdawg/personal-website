import type { NextApiRequest, NextApiResponse } from "next";
import handler from "@/pages/api/submit";

const mockAppend = jest.fn();
jest.mock("googleapis", () => ({
  google: {
    auth: { GoogleAuth: jest.fn() },
    sheets: () => ({ spreadsheets: { values: { append: mockAppend } } }),
  },
}));

const identity = {
  name: "=literal",
  email: "qa@example.com",
  message: "Test message",
};
async function submit(
  body: unknown,
  method = "POST",
  type = "application/json"
) {
  const response = {
    setHeader: jest.fn(),
    status: jest.fn().mockReturnThis(),
    json: jest.fn().mockReturnThis(),
  };
  await handler(
    { method, headers: { "content-type": type }, body } as NextApiRequest,
    response as unknown as NextApiResponse
  );
  return response;
}

beforeEach(() => {
  mockAppend
    .mockReset()
    .mockResolvedValue({ data: { updates: { updatedRows: 1 } } });
  Object.assign(process.env, {
    GOOGLE_CLIENT_EMAIL: "fixture@example.com",
    GOOGLE_PRIVATE_KEY: "fixture",
    GOOGLE_SHEET_ID: "fixture",
  });
});

test.each([
  [
    "speaking",
    { event: "Expo", date: "August", audience: "Founders" },
    "[Speaking inquiry]",
  ],
  [
    "founder",
    { company: "New product", tried: "Customer interviews" },
    "[Founder advice]",
  ],
  ["general", { phone: "5550100" }, "[General inquiry]"],
])(
  "appends %s without interpreting visitor input as formulas",
  async (kind, details, tag) => {
    const result = await submit({ ...identity, ...details, kind });
    expect(result.status).toHaveBeenCalledWith(201);
    expect(result.json).toHaveBeenCalledWith({ accepted: true });
    expect(mockAppend).toHaveBeenCalledWith(
      expect.objectContaining({ valueInputOption: "RAW", range: "A1:E1" })
    );
    const row = mockAppend.mock.calls[0][0].requestBody.values[0];
    expect(row[0]).toBe("=literal");
    expect(row[3]).toContain(tag);
    for (const value of Object.values(details))
      if (kind !== "general") expect(row[3]).toContain(value);
  }
);

test("rejects invalid requests and discards honeypot entries before writing", async () => {
  for (const body of [
    [],
    null,
    {},
    { ...identity, email: "bad" },
    { ...identity, kind: "invalid" },
    { ...identity, kind: "speaking" },
    { ...identity, kind: "founder", company: "a".repeat(401) },
  ]) {
    expect((await submit(body)).status).toHaveBeenCalledWith(400);
  }
  expect((await submit({}, "GET")).status).toHaveBeenCalledWith(405);
  expect((await submit({}, "POST", "text/plain")).status).toHaveBeenCalledWith(
    415
  );
  expect((await submit({ website: "filled" })).status).toHaveBeenCalledWith(
    201
  );
  expect(mockAppend).not.toHaveBeenCalled();
});

test("does not report success when Sheets does not acknowledge the append", async () => {
  const log = jest.spyOn(console, "error").mockImplementation(() => {});
  try {
    mockAppend.mockResolvedValue({ data: {} });
    expect((await submit(identity)).status).toHaveBeenCalledWith(503);
  } finally {
    log.mockRestore();
  }
});
