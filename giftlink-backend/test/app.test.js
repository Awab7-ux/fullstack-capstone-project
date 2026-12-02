const test = require("node:test");
const assert = require("node:assert/strict");

test("the Express app loads without connecting to MongoDB", () => {
  const app = require("../app");
  assert.equal(typeof app, "function");
  assert.equal(typeof app.listen, "function");
});
