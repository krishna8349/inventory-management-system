from flask import Blueprint, request, jsonify
from database import db
from models import Order, Product

products_bp = Blueprint(
    "products",
    __name__
)


@products_bp.route(
    "/products",
    methods=["POST"]
)
def create_product():

    data = request.json

    sku_exists = Product.query.filter_by(
        sku=data["sku"]
    ).first()

    if sku_exists:
        return jsonify({
            "success": False,
            "message": "A product with this SKU already exists. Please use a different SKU."
        }), 400

    product = Product(
        name=data["name"],
        sku=data["sku"],
        price=data["price"],
        quantity=data["quantity"]
    )

    db.session.add(product)
    db.session.commit()

    return jsonify(
        {"message": "Product created"}
    ), 201


@products_bp.route(
    "/products",
    methods=["GET"]
)
def get_products():

    products = Product.query.all()

    return jsonify([
        {
            "id": p.id,
            "name": p.name,
            "sku": p.sku,
            "price": p.price,
            "quantity": p.quantity
        }
        for p in products
    ])

@products_bp.route(
    "/products/<int:id>",
    methods=["GET"]
)
def get_product(id):

    product = Product.query.get(id)

    if not product:
        return jsonify(
            {"message": "Product not found"}
        ), 404

    return jsonify({
        "id": product.id,
        "name": product.name,
        "sku": product.sku,
        "price": product.price,
        "quantity": product.quantity
    })

@products_bp.route(
    "/products/<int:id>",
    methods=["PUT"]
)
def update_product(id):

    product = Product.query.get(id)

    if not product:
        return jsonify(
            {"message": "Product not found"}
        ), 404

    data = request.json

    product.name = data.get(
        "name",
        product.name
    )

    product.sku = data.get(
        "sku",
        product.sku
    )

    product.price = data.get(
        "price",
        product.price
    )

    product.quantity = data.get(
        "quantity",
        product.quantity
    )

    db.session.commit()

    return jsonify({
        "message": "Product updated successfully"
    })

@products_bp.route(
    "/products/<int:id>",
    methods=["DELETE"]
)
def delete_product(id):

    product = Product.query.get(id)

    if not product:
        return jsonify({
            "message": "Product not found"
        }), 404

    existing_order = Order.query.filter_by(
        product_id=id
    ).first()

    if existing_order:
        return jsonify({
            "message": "Cannot delete product because it is associated with existing orders."
        }), 400

    db.session.delete(product)
    db.session.commit()

    return jsonify({
        "message": "Product deleted successfully"
    }), 200