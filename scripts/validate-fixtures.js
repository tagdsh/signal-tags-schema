/* eslint-disable no-console */
const fs = require("node:fs");
const path = require("node:path");
const Ajv = require("ajv");
const addFormats = require("ajv-formats");

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);

const pairs = [
  {
    schema: "schemas/v0.1/signal-tag.schema.json",
    fixture: "fixtures/v0.1/signal-tag.example.json"
  },
  {
    schema: "schemas/v0.1/trace-event.schema.json",
    fixture: "fixtures/v0.1/trace-event.example.json"
  },
  {
    schema: "schemas/v0.1/product-identifier.schema.json",
    fixture: "fixtures/v0.1/product-identifier.example.json"
  },
  {
    schema: "schemas/v0.1/lot.schema.json",
    fixture: "fixtures/v0.1/lot.example.json"
  }
];

const loadJson = (relativePath) => {
  const absolutePath = path.resolve(__dirname, "..", relativePath);
  return JSON.parse(fs.readFileSync(absolutePath, "utf8"));
};

let hasFailures = false;

for (const pair of pairs) {
  const schema = loadJson(pair.schema);
  const fixture = loadJson(pair.fixture);
  const validate = ajv.compile(schema);
  const valid = validate(fixture);

  if (valid) {
    console.log(`PASS ${pair.fixture}`);
  } else {
    hasFailures = true;
    console.error(`FAIL ${pair.fixture}`);
    console.error(ajv.errorsText(validate.errors, { separator: "\n" }));
  }
}

if (hasFailures) {
  process.exit(1);
}
