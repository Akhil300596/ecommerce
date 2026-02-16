const array = [];

exports.getProduct = (req, res, next) => {
  res.status(200).json("hello");
};

exports.getDetails = (req, res) => {
  res.status(200).json({ message: "succefully fetched", data: array });
};

exports.postDetails = (req, res) => {
  console.log(req.body);
  array.push(req.body);
  console.log(array);
  res.status(200).json({ message: "succefully submitted data" });
};
