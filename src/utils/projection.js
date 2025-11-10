// Basic projection helper that reads GraphQLResolveInfo to return selected fields.
// This is intentionally simple and supports shallow projections for top-level fields.
function buildProjection(info) {
  const fieldNode = info.fieldNodes && info.fieldNodes[0];
  if (!fieldNode || !fieldNode.selectionSet) return null;
  const proj = {};
  for (const sel of fieldNode.selectionSet.selections) {
    if (sel.kind === 'Field') {
      proj[sel.name.value] = 1;
    }
  }
  return proj;
}

module.exports = { buildProjection };
