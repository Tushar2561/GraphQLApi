const DataLoader = require('dataloader');

module.exports = (CategoryModel) => new DataLoader(async (ids) => {
  // ids: array of category ids
  const docs = await CategoryModel.find({_id: {$in: ids}}).lean();
  const byId = new Map(docs.map(d => [String(d._id), d]));
  return ids.map(id => byId.get(String(id)) || null);
});
