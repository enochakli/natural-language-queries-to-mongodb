const csv = require("csvtojson");
const { getDatasetsCollection } = require("../config/mongoCollections");

const addDataset = async (userId, datasetName, csvFilePath) => {
  const datasets = await getDatasetsCollection();
  const jsonArray = await csv().fromFile(csvFilePath);

  const newDataset = {
    userId,
    datasetName,
    columns: Object.keys(jsonArray[0] || {}),
    rows: jsonArray,
    createdAt: new Date()
  };

  const insertInfo = await datasets.insertOne(newDataset);
  if (!insertInfo.acknowledged) throw new Error("Could not add dataset");

  return newDataset;
};

module.exports = { addDataset };
