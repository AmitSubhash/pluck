import { parseGoogleUrl } from "./parser";

interface TestCase {
  input: string;
  expected: {
    type?: string;
    id?: string;
    gid?: string;
    isPublished?: boolean;
  } | null;
}

const testCases: TestCase[] = [
  // ---- Standard Sheets ----
  {
    input:
      "https://docs.google.com/spreadsheets/d/1aCQLTEtwzhDttMva4VcFXv3sDRdEYTXD3VjI7fWF1dk/edit",
    expected: {
      type: "sheet",
      id: "1aCQLTEtwzhDttMva4VcFXv3sDRdEYTXD3VjI7fWF1dk",
      gid: undefined,
    },
  },
  {
    input:
      "https://docs.google.com/spreadsheets/d/1aCQLTEtwzhDttMva4VcFXv3sDRdEYTXD3VjI7fWF1dk/edit#gid=554830894",
    expected: {
      type: "sheet",
      id: "1aCQLTEtwzhDttMva4VcFXv3sDRdEYTXD3VjI7fWF1dk",
      gid: "554830894",
    },
  },
  {
    input:
      "https://docs.google.com/spreadsheets/d/1aCQLTEtwzhDttMva4VcFXv3sDRdEYTXD3VjI7fWF1dk/htmlview#gid=554830894",
    expected: {
      type: "sheet",
      id: "1aCQLTEtwzhDttMva4VcFXv3sDRdEYTXD3VjI7fWF1dk",
      gid: "554830894",
    },
  },
  {
    input:
      "https://docs.google.com/spreadsheets/d/1aCQLTEtwzhDttMva4VcFXv3sDRdEYTXD3VjI7fWF1dk/edit?usp=sharing",
    expected: {
      type: "sheet",
      id: "1aCQLTEtwzhDttMva4VcFXv3sDRdEYTXD3VjI7fWF1dk",
      gid: undefined,
    },
  },
  {
    input:
      "https://docs.google.com/spreadsheets/d/1aCQLTEtwzhDttMva4VcFXv3sDRdEYTXD3VjI7fWF1dk/copy",
    expected: {
      type: "sheet",
      id: "1aCQLTEtwzhDttMva4VcFXv3sDRdEYTXD3VjI7fWF1dk",
    },
  },
  {
    input:
      "https://docs.google.com/spreadsheets/d/1aCQLTEtwzhDttMva4VcFXv3sDRdEYTXD3VjI7fWF1dk",
    expected: {
      type: "sheet",
      id: "1aCQLTEtwzhDttMva4VcFXv3sDRdEYTXD3VjI7fWF1dk",
    },
  },

  // ---- Published Sheets ----
  {
    input:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vSomeLongId/pubhtml",
    expected: {
      type: "sheet_published",
      id: "2PACX-1vSomeLongId",
      isPublished: true,
    },
  },
  {
    input:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vSomeLongId/pub?output=csv",
    expected: {
      type: "sheet_published",
      id: "2PACX-1vSomeLongId",
      isPublished: true,
    },
  },

  // ---- Docs ----
  {
    input:
      "https://docs.google.com/document/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/edit",
    expected: { type: "doc", id: "1AbCdEfGhIjKlMnOpQrStUvWxYz" },
  },
  {
    input:
      "https://docs.google.com/document/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/preview",
    expected: { type: "doc", id: "1AbCdEfGhIjKlMnOpQrStUvWxYz" },
  },

  // ---- Slides ----
  {
    input: "https://docs.google.com/presentation/d/1SlideIdHere/edit",
    expected: { type: "slide", id: "1SlideIdHere" },
  },
  {
    input: "https://docs.google.com/presentation/d/1SlideIdHere/preview",
    expected: { type: "slide", id: "1SlideIdHere" },
  },

  // ---- Drawings ----
  {
    input: "https://docs.google.com/drawings/d/1DrawingIdHere/edit",
    expected: { type: "drawing", id: "1DrawingIdHere" },
  },

  // ---- Drive generic ----
  {
    input: "https://drive.google.com/file/d/1DriveFileId/view",
    expected: { type: "drive_file", id: "1DriveFileId" },
  },
  {
    input: "https://drive.google.com/file/d/1DriveFileId/view?usp=sharing",
    expected: { type: "drive_file", id: "1DriveFileId" },
  },
  {
    input: "https://drive.google.com/open?id=1DriveFileId",
    expected: { type: "drive_file", id: "1DriveFileId" },
  },

  // ---- Forms ----
  {
    input: "https://docs.google.com/forms/d/e/1FormIdHere/viewform",
    expected: { type: "form", id: "1FormIdHere" },
  },

  // ---- Invalid ----
  {
    input: "https://www.google.com/search?q=hello",
    expected: null,
  },
  {
    input: "https://docs.google.com/",
    expected: null,
  },
  {
    input: "not a url at all",
    expected: null,
  },
  {
    input: "",
    expected: null,
  },
];

function runTests() {
  let passed = 0;
  let failed = 0;

  for (const tc of testCases) {
    const result = parseGoogleUrl(tc.input);

    if (tc.expected === null) {
      if (result === null) {
        passed++;
        console.log(`PASS: null expected for "${tc.input.slice(0, 60)}"`);
      } else {
        failed++;
        console.error(
          `FAIL: expected null, got ${JSON.stringify(result)} for "${tc.input}"`
        );
      }
      continue;
    }

    if (result === null) {
      failed++;
      console.error(
        `FAIL: expected ${JSON.stringify(tc.expected)}, got null for "${tc.input}"`
      );
      continue;
    }

    const checks: string[] = [];
    if (tc.expected.type !== undefined && result.type !== tc.expected.type)
      checks.push(`type: got ${result.type}, want ${tc.expected.type}`);
    if (tc.expected.id !== undefined && result.id !== tc.expected.id)
      checks.push(`id: got ${result.id}, want ${tc.expected.id}`);
    if (tc.expected.gid !== undefined && result.gid !== tc.expected.gid)
      checks.push(`gid: got ${result.gid}, want ${tc.expected.gid}`);
    if (
      tc.expected.isPublished !== undefined &&
      result.isPublished !== tc.expected.isPublished
    )
      checks.push(
        `isPublished: got ${result.isPublished}, want ${tc.expected.isPublished}`
      );

    if (checks.length === 0) {
      passed++;
      console.log(`PASS: "${tc.input.slice(0, 60)}"`);
    } else {
      failed++;
      console.error(`FAIL: "${tc.input}" -> ${checks.join(", ")}`);
    }
  }

  console.log(`\n${passed} passed, ${failed} failed out of ${testCases.length} tests`);
  if (failed > 0) process.exit(1);
}

runTests();
