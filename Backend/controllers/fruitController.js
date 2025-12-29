const Fruit = require("../models/fruitSchema");
const Notification = require("../models/notificationSchema");

//to show all Fruits
module.exports.getAllFruits = async (req, res) => {
  const shopFruits = await Fruit.find({});
  res.json(shopFruits);
};

//adding new fruit--->new / create route
module.exports.addNewFruit = async (req, res) => {
  const addFruit = new Fruit(req.body.fruit);
  addFruit.image = { url: req.file.path };

  addFruit.discount = addFruit.discount || 0;
  addFruit.stockHistory = [
    {
      addedStock: addFruit.stockQuantity,

      date: new Date(),
    },
  ];
  console.log(addFruit);
  await addFruit.save();
  await Notification.create({
    message: `New fruit added:${addFruit.name}`,
    addedBy: "Admin",
  });
  res.json(addFruit);
};

//show particular fruit detail to user
module.exports.getFruitById = async (req, res) => {
  let { id } = req.params;
  const fruit = await Fruit.findById(id);
  res.json(fruit);
};

//edit each fruit detail
module.exports.editFruit = async (req, res) => {
  let { id } = req.params;
  const fruit = await Fruit.findById(id);
  console.log(fruit);
  res.json(fruit);
};

//update edited fruit
module.exports.updateFruit = async (req, res) => {
  if (!req.body.fruit) {
    throw new ExpressError(400, "Send a valid data for fruit");
  }
  let { id } = req.params;
  let fruit = await Fruit.findById(id);

  await Fruit.findByIdAndUpdate(id, { ...req.body.fruit });
  const updatedFruit = await Fruit.findByIdAndUpdate(id, {
    ...req.body.fruit,
  });

  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    fruit.image = { url, filename };
    await fruit.save();
  }
  await Notification.create({
    message: `Fruit updated:${updatedFruit.name}`,
    addedBy: "Admin",
  });
  console.log(req.body);
  res.json(updatedFruit);
};

//delete the fruit
module.exports.deleteFruit = async (req, res) => {
  const { id } = req.params;
  const deletedFruit = await Fruit.findByIdAndDelete(id);
  await Notification.create({
    message: `Fruit deleted:${deletedFruit.name}`,
    addedBy: "Admin",
  });
  res.json(deletedFruit);
};
