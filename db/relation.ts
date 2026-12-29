import { defineRelations } from "drizzle-orm";
import * as schema from "./schema/export";

export const relations = defineRelations(schema, (r) => ({
  usersTable: {
    addresses: r.many.addressTable({
      from: r.usersTable.id,
      to: r.addressTable.user_id,
    }),
    reviews: r.many.productReviewTable({
      from: r.usersTable.id,
      to: r.productReviewTable.user_id,
    }),
    cart: r.one.cartTable({
      from: r.usersTable.id,
      to: r.cartTable.user_id,
    }),
    orders: r.many.orderTable({
      from: r.usersTable.id,
      to: r.orderTable.user_id,
    }),
  },

  addressTable: {
    user: r.one.usersTable({
      from: r.addressTable.user_id,
      to: r.usersTable.id,
      optional: false,
    }),
  },

  productTable: {
    reviews: r.many.productReviewTable({
      from: r.productTable.id,
      to: r.productReviewTable.product_id,
    }),
    returnOrders: r.many.returnOrderTable({
      from: r.productTable.id,
      to: r.returnOrderTable.product_id,
    }),
  },

  productReviewTable: {
    product: r.one.productTable({
      from: r.productReviewTable.product_id,
      to: r.productTable.id,
      optional: false,
    }),
    user: r.one.usersTable({
      from: r.productReviewTable.user_id,
      to: r.usersTable.id,
      optional: false,
    }),
  },

  cartTable: {
    user: r.one.usersTable({
      from: r.cartTable.user_id,
      to: r.usersTable.id,
      optional: false,
    }),
  },

  orderTable: {
    user: r.one.usersTable({
      from: r.orderTable.user_id,
      to: r.usersTable.id,
      optional: false,
    }),
    payments: r.many.paymentTable({
      from: r.orderTable.id,
      to: r.paymentTable.order_id,
    }),
    returnOrders: r.many.returnOrderTable({
      from: r.orderTable.id,
      to: r.returnOrderTable.order_id,
    }),
  },

  returnOrderTable: {
    order: r.one.orderTable({
      from: r.returnOrderTable.order_id,
      to: r.orderTable.id,
      optional: false,
    }),
    product: r.one.productTable({
      from: r.returnOrderTable.product_id,
      to: r.productTable.id,
      optional: false,
    }),
    refunds: r.many.paymentRefundTable({
      from: r.returnOrderTable.id,
      to: r.paymentRefundTable.return_order_id,
    }),
  },

  paymentTable: {
    order: r.one.orderTable({
      from: r.paymentTable.order_id,
      to: r.orderTable.id,
      optional: false,
    }),
    refunds: r.many.paymentRefundTable({
      from: r.paymentTable.id,
      to: r.paymentRefundTable.payment_id,
    }),
  },

  paymentRefundTable: {
    payment: r.one.paymentTable({
      from: r.paymentRefundTable.payment_id,
      to: r.paymentTable.id,
      optional: false,
    }),
    returnOrder: r.one.returnOrderTable({
      from: r.paymentRefundTable.return_order_id,
      to: r.returnOrderTable.id,
      optional: false,
    }),
  },
}));
