from flask import Blueprint, request, jsonify
from database import db
from models import Customer

customers_bp = Blueprint(
    "customers",
    __name__
)


@customers_bp.route(
    "/customers",
    methods=["POST"]
)
def create_customer():

    data = request.json

    exists = Customer.query.filter_by(
        email=data["email"]
    ).first()

    if exists:
        return jsonify(
            {
                "success": False,
                "message": "A customer with this email address already exists."
            }   
        ), 400

    customer = Customer(
        full_name=data["full_name"],
        email=data["email"],
        phone=data["phone"]
    )

    db.session.add(customer)
    db.session.commit()

    return jsonify(
        {"message": "Customer created"}
    ), 201


@customers_bp.route(
    "/customers",
    methods=["GET"]
)
def get_customers():

    customers = Customer.query.all()

    return jsonify([
        {
            "id": c.id,
            "name": c.full_name,
            "email": c.email,
            "phone": c.phone
        }
        for c in customers
    ])