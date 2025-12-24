/* 
    Check duplication with another records
*/
exports.isDuplicate = (result, id) => {
  return result && Number(result.id) !== Number(id);
};
