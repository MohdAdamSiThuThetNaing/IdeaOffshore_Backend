const {
  add_adminOnlineUsers,
  add_shopOnlineUsers,
  add_ownerOnlineUsers,
  remove_adminOnlineUsers,
  remove_shopOnlineUsers,
  remove_ownerOnlineUsers,
  getOnlineShopUser,
  getOnlineOwnerUser,
} = require("./controllers/OnlineUsersController");
const shopController = require("./controllers/ShopController");

module.exports = function socketFunctions(socket) {
  let interval;
  // admin new connector
  socket.on("admin_newConnector", (adminUserId) => {
    if (adminUserId) {
      add_adminOnlineUsers(adminUserId, socket.id);
    }
  });

  // shop new connector
  socket.on("shop_newConnector", (shopUserId) => {
    if (shopUserId) {
      add_shopOnlineUsers(shopUserId, socket.id);
    }
  });

  // owner new connector
  socket.on("owner_newConnector", (ownerUserId) => {
    if (ownerUserId) {
      add_ownerOnlineUsers(ownerUserId, socket.id);
    }
  });

  // remove online admin user
  socket.on("admin_disconnect", async (adminUserId) => {
    if (adminUserId) {
      remove_adminOnlineUsers(adminUserId);
    }
  });

  // remove online shop user
  socket.on("shop_disconnect", async (shopUserId) => {
    if (shopUserId) {
      remove_shopOnlineUsers(shopUserId);
    }
  });

  // remove online owner user
  socket.on("owner_disconnect", async (ownerUserId) => {
    if (ownerUserId) {
      remove_ownerOnlineUsers(ownerUserId);
    }
  });

  const adminBalance_emitter = async () => {
    const BalanceController = require("./controllers/BalanceController");
    const balance = await BalanceController.emit_balance();
    socket.broadcast.emit("balance_for_admin_emitter", balance);
    socket.emit("balance_for_admin_emitter", balance);
  };

  // total balance for admin
  socket.on("balance_for_admin", async function () {
    await adminBalance_emitter();
  });

  const shopBalance_emitter = async (receiver) => {
    if (receiver) {
      const today_balance =
        await shopController.getDailyTotal_Income_Outcome_ForShopForSocket(
          receiver.online_user_id
        );
      const total_balance = await shopController.getTotalBalanceForSocket(
        receiver.online_user_id
      );

      socket.broadcast.emit(
        "daily_Income_Outcome_and_balance_forShop_emitter",
        {
          ...today_balance,
          total_balance,
          target_shop_id: receiver.online_user_id,
        }
      );

      socket.emit("daily_Income_Outcome_and_balance_forShop_emitter", {
        ...today_balance,
        total_balance,
        target_shop_id: receiver.online_user_id,
      });
    }
  };

  // daily Income Outcome and balance forShop
  socket.on(
    "daily_Income_Outcome_and_balance_forShop",
    async function ({ shopId }) {
      if (shopId) {
        const receiver = await getOnlineShopUser(shopId);
        await shopBalance_emitter(receiver);
      }
    }
  );

  // shop to shop transfer
  socket.on(
    "shop_to_shop_transfer",
    async ({ sender_shop_id, receiver_shop_id }) => {
      if (sender_shop_id && receiver_shop_id) {
        const receiver = await getOnlineShopUser(receiver_shop_id);
        const sender = await getOnlineShopUser(sender_shop_id);

        // sender
        await shopBalance_emitter(sender);

        // receiver
        await shopBalance_emitter(receiver);

        // for admin
        await adminBalance_emitter();
      }
    }
  );

  // shop to shop approved from admin
  socket.on(
    "shop_to_shop_approved",
    async ({ receiver_shop_id, sender_shop_id }) => {
      const receiver = await getOnlineShopUser(receiver_shop_id);
      const sender = await getOnlineShopUser(sender_shop_id);

      if (receiver) {
        await shopBalance_emitter(receiver);
        socket.broadcast.emit("shop_to_shop_approved_emitter", {
          receiver_shop_id: receiver.online_user_id,
        });
        socket.to(receiver.socket_id).emit("shop_to_shop_approved_emitter", {   
          receiver_shop_id: receiver.online_user_id,
        });
      }

      if (sender) {
        await shopBalance_emitter(sender);
        socket.broadcast.emit("shop_to_shop_approved_emitter", {
          sender_shop_id: sender.online_user_id,
        });
        socket.to(sender.socket_id).emit("shop_to_shop_approved_emitter", {
          sender_shop_id: sender.online_user_id,
        });
      }
    }
  );

  // opening balance to shop
  socket.on("opening_balance", async ({ receiver_shop_id }) => {
    const receiver = await getOnlineShopUser(receiver_shop_id);

    if (receiver) {
      await shopBalance_emitter(receiver);

      // for admin
      await adminBalance_emitter();
    }
  });

  // reducing balance to shop
  socket.on("reducing_balance", async ({ receiver_shop_id }) => {
    const receiver = await getOnlineShopUser(receiver_shop_id);

    if (receiver) {
      await shopBalance_emitter(receiver);

      // for admin
      await adminBalance_emitter();
    }
  });

  // send msg to shops
  socket.on("mail_message", async function (shopIds) {
    if (shopIds.length) {
      await Promise.all(
        shopIds.map(async (receiver_shop_id) => {
          const receiver = await getOnlineShopUser(receiver_shop_id);

          if (receiver) {
            socket.broadcast.emit("mail_emit", {
              message: "这就是信息",
              receiver_shop_id: receiver.online_user_id,
            });
            socket.to(receiver.socket_id).emit("mail_emit", {
              message: "这就是信息",
              receiver_shop_id: receiver.online_user_id,
            });
          }
        })
      );
    }
  });

  // send msg to admin
  socket.on("mail_message_to_admin", async function (target_shop_id) {
    const targetShop = await getOnlineShopUser(target_shop_id);

    if (targetShop) {
      socket.broadcast.emit("mail_to_admin_emit", {
        message: "这就是信息",
        target_shop_id: targetShop.online_user_id,
      });
      socket.to(targetShop.socket_id).emit("mail_to_admin_emit", {
        message: "这就是信息",
        target_shop_id: targetShop.online_user_id,
      });
    }
  });

  /* -------------------------------------------- */
  // approved order to shop
  socket.on("shop_order_approved", async function (receiver_shop_id) {
    const receiver = await getOnlineShopUser(receiver_shop_id);
    if (receiver) {
      socket
        .to(receiver.socket_id)
        .emit("shoporder_approved_emit", receiver_shop_id);
      await shopBalance_emitter(receiver);

      // for admin
      await adminBalance_emitter();
    }
  });

  // approved order to owner
  socket.on("shop_order_approved_to_owner", async function (receiver_owner_id) {
    const receiver = await getOnlineOwnerUser(receiver_owner_id);
    if (receiver) {
      socket
        .to(receiver.socket_id)
        .emit("shoporder_approved_owner_emit", receiver_owner_id);

      // for admin
      await adminBalance_emitter();
    }
  });

  // approved order from owner to admin
  socket.on("shop_order_approved_to_admin", async function (target_shop_id) {
    if (target_shop_id) {
      socket.broadcast.emit("shoporder_approved_to_admin_emit", target_shop_id);
      socket.emit("shoporder_approved_to_admin_emit", target_shop_id);

      // for admin
      await adminBalance_emitter();
    }
  });

  /* -------------------------------------------- */
  // rejected order to shop
  socket.on("shop_order_rejected", async function (receiver_shop_id) {
    const receiver = await getOnlineShopUser(receiver_shop_id);
    if (receiver) {
      socket
        .to(receiver.socket_id)
        .emit("shoporder_rejected_emit", receiver_shop_id);
      await shopBalance_emitter(receiver);

      // for admin
      await adminBalance_emitter();
    }
  });

  // rejected order to owner
  socket.on("shop_order_rejected_to_owner", async function (receiver_owner_id) {
    const receiver = await getOnlineOwnerUser(receiver_owner_id);
    if (receiver) {
      socket
        .to(receiver.socket_id)
        .emit("shoporder_rejected_to_owner_emit", receiver_owner_id);

      // for admin
      await adminBalance_emitter();
    }
  });

  // rejected order from owner to admin
  socket.on("shop_order_rejected_to_admin", async function (target_shop_id) {
    if (target_shop_id) {
      socket.broadcast.emit("shoporder_rejected_to_admin_emit", target_shop_id);
      socket.emit("shoporder_rejected_to_admin_emit", target_shop_id);

      // for admin
      await adminBalance_emitter();
    }
  });

  /* -------------------------------------------- */

  // transfer update
  socket.on("shop_order_transfer_updated", async function (target_shop_id) {
    const targetShop = await getOnlineShopUser(target_shop_id);
    if (target_shop_id) {
      socket
        .to(targetShop.socket_id)
        .emit("shop_order_transfer_updated_emitter", targetShop.online_user_id);
    }
  });

  // receive update
  socket.on("shop_order_receive_updated", async function (target_shop_id) {
    const targetShop = await getOnlineShopUser(target_shop_id);

    if (target_shop_id) {
      socket
        .to(targetShop.socket_id)
        .emit("shop_order_receive_updated_emitter", targetShop.online_user_id);
    }
  });

  // shop order update to owner
  socket.on(
    "shop_order_updated_to_owner",
    async function ({ old_owner_id, new_owner_id }) {
      const oldOwner = await getOnlineOwnerUser(old_owner_id);
      const newOwner = await getOnlineOwnerUser(new_owner_id);

      if (oldOwner) {
        socket
          .to(oldOwner.socket_id)
          .emit("shop_order_updated_to_owner_emitter", oldOwner.online_user_id);
      }
      if (newOwner) {
        socket
          .to(newOwner.socket_id)
          .emit("shop_order_updated_to_owner_emitter", newOwner.online_user_id);
      }
    }
  );

  socket.on(
    "create_receive_shop_order",
    async function ({ sender_shop_id, receiver_owner_id }) {
      const sender_shop = await getOnlineShopUser(sender_shop_id);
      const receiver_owner = await getOnlineOwnerUser(receiver_owner_id);

      if (sender_shop) {
        socket
          .to(sender_shop.socket_id)
          .emit("create_receive_shop_order_to_admin_emit", {
            sender_shop_id: sender_shop.online_user_id,
          });
        await shopBalance_emitter(sender_shop);

        // for admin
        await adminBalance_emitter();
      }

      if (receiver_owner) {
        socket
          .to(receiver_owner.socket_id)
          .emit("create_receive_shop_order_to_owner_emit", {
            receiver_owner_id: receiver_owner.online_user_id,
          });

        // for admin
        await adminBalance_emitter();
      }
    }
  );

  socket.on("create_transfer_shop_order", async function ({ sender_shop_id }) {
    const senderShop = await getOnlineShopUser(sender_shop_id);

    if (senderShop) {
      socket.broadcast.emit("create_transfer_shop_order_emit", {
        sender_shop_id: senderShop.online_user_id,
      });
      socket.to(senderShop.socket_id).emit("create_transfer_shop_order_emit", {
        sender_shop_id: senderShop.online_user_id,
      });
      await shopBalance_emitter(senderShop);

      // for admin
      await adminBalance_emitter();
    }
  });

  // from shop
  socket.on(
    "delete_shop_order",
    async ({ sender_shop_id, receiver_owner_id }) => {
      const senderShop = await getOnlineShopUser(sender_shop_id);

      // if record is receive
      const receiverOwner = await getOnlineOwnerUser(receiver_owner_id);

      if (senderShop) {
        socket
          .to(senderShop.socket_id)
          .emit("delete_shop_order_to_admin_emit", {
            sender_shop_id: senderShop.online_user_id,
          });
        await shopBalance_emitter(senderShop);

        // for admin
        await adminBalance_emitter();
      }

      if (receiverOwner) {
        socket
          .to(receiverOwner.socket_id)
          .emit("delete_shop_order_to_owner_emit", {
            sender_shop_id: senderShop.online_user_id,
          });

        // for admin
        await adminBalance_emitter();
      }
    }
  );

  if (interval) {
    clearInterval(interval);
  }

  // interval = setInterval(() => getApiAndEmit(socket), 1000);

  socket.on("disconnect", () => {
    console.log("Client disconnected");
    clearInterval(interval);
  });
};
