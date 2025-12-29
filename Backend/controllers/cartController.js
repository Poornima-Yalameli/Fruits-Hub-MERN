const Cart = require("../models/cartSchema");
const Fruit = require("../models/fruitSchema");
const User = require("../models/userSchema");

module.exports.addToCart = async (req, res) => {
  //get the loggedin users ID from the token
  const userId = req.user.id;
  //get the fruitID and qty from req body
  const { fruitId, quantity } = req.body;
  console.log(
    `Request to add to cart received: fruitId = ${fruitId}, quantity = ${quantity}`
  );

  // Find the fruit to get the additional data like price and name
  const fruit = await Fruit.findById(fruitId);
  if (!fruit) {
    return res.status(404).json({ message: "Fruit not found" });
  }

  // Find the user to get their username
  const user = await User.findById(userId);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // Get the username from the user object
  const username = user.username;
  if (!username) {
    return res.status(400).json({ message: "Username not found" });
  }

  //check if the user already have cart
  let userCart = await Cart.findOne({ userId });
  //if the user doesn't have cart,create a new one
  if (!userCart) {
    userCart = new Cart({
      userId,
      username,
      items: [
        {
          fruitId,
          name: fruit.name,
          price: fruit.price,
          image: fruit.image.url,
          unit: fruit.unit,
          quantity,
        },
      ],
    });
    await userCart.save();

    return res
      .status(201)
      .json({ message: "cart created and item added", cart: userCart });
  }
  //if the user has a cart,check if the item already exists int he cart
  const existingItem = userCart.items.find(
    (item) => item.fruitId.toString() === fruitId
  );
  if (existingItem) {
    //item exists in the cart update qty
    existingItem.quantity += quantity;
  } else {
    //item does not exist in the cart add it
    userCart.items.push({
      fruitId,
      name: fruit.name,
      price: fruit.price,
      image: fruit.image.url,
      unit: fruit.unit,
      quantity,
    });
  }
  await userCart.save();
  res.status(200).json({
    message: "Item added/updated in cart",
    cart: userCart,
  });
};

//get users cart
module.exports.getCart = async (req, res) => {
  const userCart = await Cart.findOne({ userId: req.user.id });
  if (!userCart) {
    return res.status(404).json({ message: "Cart is empty" });
  }

  res.json(userCart);
};

//edit cart fruit qty
module.exports.editCartFruitQty = async (req, res) => {
  const { id } = req.params;
  const cart = await Cart.findOne({ "items._id": id }, { "items.$": 1 });
  res.json(cart.items[0]);
};

// update cart fruit qty
module.exports.updateCartFruitQty = async (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;
  const cart = await Cart.findOne({ "items._id": id });
  const item = cart.items.id(id);
  item.quantity = quantity;
  await cart.save();
  res.json(item);
};

module.exports.deleteCartItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const userId = req.user.id;

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const newItems = cart.items.filter(
      (item) => item._id.toString() !== itemId
    );

    if (newItems.length === cart.items.length) {
      return res.status(404).json({ message: "Item not found in cart" });
    }
    cart.items = newItems;
    await cart.save();
    res.json({ message: "item removed from cart", cart });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
