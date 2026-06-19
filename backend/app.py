import os

from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv

from database import db, DATABASE_URL
from models import Product, Customer, Order

load_dotenv()

app = Flask(__name__)

app.config[
    "SQLALCHEMY_DATABASE_URI"
] = DATABASE_URL

app.config[
    "SQLALCHEMY_TRACK_MODIFICATIONS"
] = False

db.init_app(app)

CORS(app)

from routes.products import products_bp
from routes.customers import customers_bp
from routes.orders import orders_bp

app.register_blueprint(products_bp)
app.register_blueprint(customers_bp)
app.register_blueprint(orders_bp)

with app.app_context():
    db.create_all()


@app.route("/")
def home():
    return {
        "message": "Inventory API Running"
    }

@app.route("/dashboard")
def dashboard():
    try:
        total_products = Product.query.count()
        total_customers = Customer.query.count()
        total_orders = Order.query.count()

        return {
            "total_products": total_products,
            "total_customers": total_customers,
            "total_orders": total_orders
        }
    except Exception as e:
        return {"error": str(e)}, 500
    
if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5001
    )