import { Order } from "../models/order.model.js";
import { Shop } from "../models/shop.model.js";
import { User } from "../models/user.model.js";

export const placeOrder = async (req, res) => {
  try {
    const { cartItems, modeOfPayment, deliveryAddress, totalAmount } = req.body;
    if (!cartItems || !modeOfPayment || !deliveryAddress || !totalAmount) {
      console.log("empty");
      return res.status(400).json({
        msg: "enter all the fields ",
      });
    }
    const groupItemsByShop = {};
    cartItems.forEach((item) => {
      const shopId = item.shop;
      if (groupItemsByShop[shopId]) {
        groupItemsByShop[shopId].push(item);
      } else {
        groupItemsByShop[shopId] = [item];
      }
    });

    const ShopOrder = await Promise.all(
      Object.keys(groupItemsByShop).map(async (shopid) => {
        const shop = await Shop.findById(shopid);
        let subtotal = 0;
        groupItemsByShop[shopid].map((item) => {
          subtotal = subtotal + item.price * item.quantity;
        });
        const shopOrderItems = groupItemsByShop[shopid].map((item) => {
          return {
            item: item.id,
            name: item.name,
            quantity: item.quantity,
            price: item.price,
          };
        });
        return {
          shop: shop._id,
          owner: shop.owner,
          subtotal: subtotal,
          shopOrderItems: shopOrderItems,
        };
      })
    );
    console.log(JSON.stringify(ShopOrder, null, 2));

    const createOrder = await Order.create({
      user: req.userid,
      paymentMethod: modeOfPayment,
      deliveryAddress: {
        text: deliveryAddress.address,
        latitude: deliveryAddress.lat,
        longitude: deliveryAddress.long,
      },
      totalAmount: totalAmount,
      shopOrder: ShopOrder,
    });
    await createOrder.populate("shopOrder.shopOrderItems.item");
    return res.status(200).json({
      msg: "order created succesfully",
      order: createOrder,
    });
  } catch (e) {
    console.log(`error from place order`, e.message);
    return res.status(400).json({
      msg: e.message,
    });
  }
};

export const getMyOrder = async (req, res) => {
  try {
    const user = await User.findById(req.userid);
    let orders;
    let filteredOrders;
    if (user.role == "user") {
      orders = await Order.find({
        user: req.userid,
      })
        .sort({ createdAt: -1 })
        .populate("shopOrder.shop")
        .populate("shopOrder.owner")
        .populate("shopOrder.shopOrderItems.item");
      console.log(`my order is triggered and `,orders);
      return res.status(200).json({
        orders: orders,
      });
    }
    if (user.role == "owner") {
      orders = await Order.find({
        "shopOrder.owner": req.userid,
      })
        .sort({ createdAt: -1 })
        .populate("user")
        .populate("shopOrder.shop")
        .populate("shopOrder.owner")
        .populate("shopOrder.shopOrderItems.item");
      console.log(`req.userid of my order owner`, req.userid);

      filteredOrders = orders.map((o) => {
        return {
          id: o._id,
          address: o.deliveryAddress,
          email: o.user.email,
          paymentMethod: o.paymentMethod,
          mobile: o.user.mobile,
          user: o.user.fullName,
          shopOrder: o.shopOrder.filter((i) => {
            return i.owner._id.toString() == req.userid.toString();
          }),
        };
      });
      res.status(200).json({
        orders: filteredOrders,
      });
    }
  } catch (e) {
    res.status(400).json({
      msg: e.message,
    });
    console.log(e.message);
  }
};
