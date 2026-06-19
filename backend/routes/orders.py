from flask import Blueprint, request, jsonify
from database import db
from models import Product, Customer, Order

orders_bp = Blueprint(
    "orders",
    __name__
)


@orders_bp.route(
    "/orders",
    methods=["POST"]
)
def create_order():

    data = request.json

    customer = Customer.query.get(
        data["customer_id"]
    )

    product = Product.query.get(
        data["product_id"]
    )

    if not customer:
        return jsonify(
            {
                "success": False,
                "message": "Customer not found. Please select a valid customer."
            }
        ), 404

    if not product:
        return jsonify(
            {
                "success": False,
                "message": "Product not found. Please select a valid product."
            }
        ), 404

    order_quantity = int(data["quantity"])

    if product.quantity < order_quantity:
        return jsonify({
                "success": False,
                "message": f"Only {product.quantity} item(s) available in stock."
            }   
        ), 400

    total = product.price * order_quantity

    product.quantity -= order_quantity

    order = Order(
        customer_id=customer.id,
        product_id=product.id,
        quantity=order_quantity,
        total_amount=total
    )

    db.session.add(order)
    db.session.commit()

    return jsonify(
        {
            "message": "Order created",
            "total_amount": total
        }
    ), 201


@orders_bp.route(
    "/orders",
    methods=["GET"]
)
def get_orders():

    orders = Order.query.all()

    return jsonify([
        {
            "id": o.id,
            "customer_id": o.customer_id,
            "product_id": o.product_id,
            "quantity": o.quantity,
            "total_amount": o.total_amount
        }
        for o in orders
    ])

@orders_bp.route(
    "/orders/<int:id>",
    methods=["GET"]
)
def get_order(id):

    order = Order.query.get(id)

    if not order:
        return jsonify({
            "message": "Order not found"
        }), 404

    return jsonify({
        "id": order.id,
        "customer_id": order.customer_id,
        "product_id": order.product_id,
        "quantity": order.quantity,
        "total_amount": order.total_amount
    })

@orders_bp.route(
    "/orders/<int:id>",
    methods=["DELETE"]
)
def delete_order(id):

    order = Order.query.get(id)

    if not order:
        return jsonify({
            "message": "Order not found"
        }), 404

    db.session.delete(order)
    db.session.commit()

    return jsonify({
        "message": "Order deleted successfully"
    }), 200