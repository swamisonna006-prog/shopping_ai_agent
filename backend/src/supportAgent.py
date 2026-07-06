# pyrefly: ignore [missing-import]
from langchain.chat_models import init_chat_model
# pyrefly: ignore [missing-import]
from langchain.tools import tool
import os
import json
import re
# pyrefly: ignore [missing-import]
from dotenv import load_dotenv
load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))

grok_api_key = os.getenv("GROQ_API_KEY")
model = init_chat_model("groq:llama-3.1-8b-instant", api_key=grok_api_key, temperature=0.0)

# File path for the JSON-based mock database
DB_FILE = os.path.join(os.path.dirname(__file__), "db.json")

def load_db() -> dict:
    """Helper to load the database state from a local JSON file."""
    if not os.path.exists(DB_FILE):
        # Seed default database matching the specified schema and mock requirements
        default_db = {
            "orders": {
                "1001": {
                    "id": "1001",
                    "customer": "Alice",
                    "product": "Premium Noise-Cancelling Headphones",
                    "status": "Delivered",
                    "amount": 10360,
                    "address": "123 Main St, New York, NY 10001",
                    "date": "July 04, 2026"
                },
                "1002": {
                    "id": "1002",
                    "customer": "Bob",
                    "product": "Mechanical Keyboard Pro",
                    "status": "Shipped",
                    "amount": 15200,
                    "address": "456 Oak Avenue, San Francisco, CA 94102",
                    "date": "July 05, 2026"
                },
                "1003": {
                    "id": "1003",
                    "customer": "Charlie",
                    "product": "Ergonomic Office Mouse",
                    "status": "Processing",
                    "amount": 3960,
                    "address": "789 Pine Lane, Seattle, WA 98101",
                    "date": "July 05, 2026"
                },
                "1004": {
                    "id": "1004",
                    "customer": "Alice",
                    "product": "Vibrant RGB Desk Mat",
                    "status": "Canceled",
                    "amount": 2390,
                    "address": "222 Birch Street, Chicago, IL 60601",
                    "date": "July 02, 2026"
                },
                "1005": {
                    "id": "1005",
                    "customer": "Alice",
                    "product": "Multi-Port USB-C Hub 8-in-1",
                    "status": "Delivered",
                    "amount": 6320,
                    "address": "123 Main St, New York, NY 10001",
                    "date": "July 01, 2026"
                },
                "1006": {
                    "id": "1006",
                    "customer": "Alice",
                    "product": "Dual Fast Charger 65W GaN",
                    "status": "Delivered",
                    "amount": 2840,
                    "address": "123 Main St, New York, NY 10001",
                    "date": "June 28, 2026"
                },
                "1007": {
                    "id": "1007",
                    "customer": "Alice",
                    "product": "Aluminum Laptop Stand Lift",
                    "status": "Delivered",
                    "amount": 4800,
                    "address": "123 Main St, New York, NY 10001",
                    "date": "June 25, 2026"
                },
                "1008": {
                    "id": "1008",
                    "customer": "Alice",
                    "product": "AAA Rechargeable Batteries 8-Pack",
                    "status": "Delivered",
                    "amount": 1200,
                    "address": "123 Main St, New York, NY 10001",
                    "date": "June 24, 2026"
                },
                "1009": {
                    "id": "1009",
                    "customer": "Alice",
                    "product": "Smart Wi-Fi LED Desk Lamp",
                    "status": "Refunded",
                    "amount": 7040,
                    "address": "123 Main St, New York, NY 10001",
                    "date": "June 20, 2026"
                },
                "1010": {
                    "id": "1010",
                    "customer": "Alice",
                    "product": "Web Camera HD 1080p AutoFocus",
                    "status": "Delivered",
                    "amount": 8800,
                    "address": "123 Main St, New York, NY 10001",
                    "date": "June 18, 2026"
                },
                "1011": {
                    "id": "1011",
                    "customer": "Alice",
                    "product": "Bluetooth Speaker Portable Mini",
                    "status": "Delivered",
                    "amount": 3600,
                    "address": "123 Main St, New York, NY 10001",
                    "date": "June 15, 2026"
                },
                "1012": {
                    "id": "1012",
                    "customer": "Alice",
                    "product": "Desk Ring Light with Stand 10\"",
                    "status": "Delivered",
                    "amount": 2000,
                    "address": "123 Main St, New York, NY 10001",
                    "date": "June 12, 2026"
                },
                "1013": {
                    "id": "1013",
                    "customer": "Alice",
                    "product": "Leather Sleeve Case Laptop 14\"",
                    "status": "Canceled",
                    "amount": 3190,
                    "address": "123 Main St, New York, NY 10001",
                    "date": "June 10, 2026"
                },
                "1014": {
                    "id": "1014",
                    "customer": "Alice",
                    "product": "SSD 1TB Portable External USB-C",
                    "status": "Delivered",
                    "amount": 12000,
                    "address": "123 Main St, New York, NY 10001",
                    "date": "June 08, 2026"
                },
                "1015": {
                    "id": "1015",
                    "customer": "Alice",
                    "product": "Monitor Arms Desk Mount Dual",
                    "status": "Delivered",
                    "amount": 14320,
                    "address": "123 Main St, New York, NY 10001",
                    "date": "June 05, 2026"
                },
                "1016": {
                    "id": "1016",
                    "customer": "Alice",
                    "product": "Magnetic Cable Organizer Clips",
                    "status": "Delivered",
                    "amount": 1000,
                    "address": "123 Main St, New York, NY 10001",
                    "date": "June 03, 2026"
                },
                "1017": {
                    "id": "1017",
                    "customer": "Alice",
                    "product": "Memory Foam Keyboard Wrist Rest",
                    "status": "Delivered",
                    "amount": 1760,
                    "address": "123 Main St, New York, NY 10001",
                    "date": "May 28, 2026"
                },
                "1018": {
                    "id": "1018",
                    "customer": "Alice",
                    "product": "Smart Power Strip Surge Protector",
                    "status": "Delivered",
                    "amount": 4000,
                    "address": "123 Main St, New York, NY 10001",
                    "date": "May 25, 2026"
                },
                "1019": {
                    "id": "1019",
                    "customer": "Alice",
                    "product": "Screen Wipes Cleaning Kit",
                    "status": "Delivered",
                    "amount": 1320,
                    "address": "123 Main St, New York, NY 10001",
                    "date": "May 20, 2026"
                },
                "1020": {
                    "id": "1020",
                    "customer": "Alice",
                    "product": "Wireless Mouse Pad QI Charger",
                    "status": "Delivered",
                    "amount": 2720,
                    "address": "123 Main St, New York, NY 10001",
                    "date": "May 15, 2026"
                }
            },
            "tracking": {
                "1001": {
                    "currentLocation": "Hyderabad",
                    "expectedDelivery": "Tomorrow",
                    "status": "In Transit"
                },
                "1002": {
                    "currentLocation": "San Francisco",
                    "expectedDelivery": "In 2 days",
                    "status": "Shipped"
                },
                "1003": {
                    "currentLocation": "Warehouse",
                    "expectedDelivery": "In 3 days",
                    "status": "Processing"
                }
            },
            "products": [
                {
                    "id": "P101",
                    "name": "BoAt Rockerz 450 Bluetooth Headphones",
                    "price": 1499,
                    "category": "headphones",
                    "description": "On-ear wireless headphones with up to 15 hours playback, 40mm dynamic drivers, and voice assistant support."
                },
                {
                    "id": "P102",
                    "name": "Sony WH-CH720N Noise-Cancelling Headphones",
                    "price": 9990,
                    "category": "headphones",
                    "description": "Over-ear wireless noise-cancelling headphones, lightweight, up to 35 hours battery life."
                },
                {
                    "id": "P103",
                    "name": "Acer Nitro V Gaming Laptop",
                    "price": 65999,
                    "category": "laptop",
                    "description": "Intel Core i5 13th Gen, 16GB DDR5 RAM, 512GB SSD, RTX 4050 6GB graphics, 15.6 inch 144Hz screen."
                },
                {
                    "id": "P104",
                    "name": "Lenovo IdeaPad Gaming 3",
                    "price": 54999,
                    "category": "laptop",
                    "description": "AMD Ryzen 5, 8GB RAM, 512GB SSD, RTX 3050 graphics, 15.6 inch FHD 120Hz display."
                },
                {
                    "id": "P105",
                    "name": "KeyCraft Pro Mechanical Keyboard",
                    "price": 9999,
                    "category": "keyboard",
                    "description": "Hot-swappable mechanical keyboard featuring customized linear silent switches and RGB backlighting."
                }
            ],
            "faq": {
                "return_policy": "You can return any product within 30 days of delivery. The item must be in its original condition and packaging.",
                "refund_timeline": "Once we receive the returned item, the refund is processed within 3-5 business days to the original payment method.",
                "shipping_duration": "Standard shipping takes 3-5 business days. Express shipping options are available at checkout.",
                "warranty": "All electronic products carry a 1-year limited warranty covering manufacturing defects."
            }
        }
        with open(DB_FILE, "w") as f:
            json.dump(default_db, f, indent=4)
        return default_db
    
    try:
        with open(DB_FILE, "r") as f:
            return json.load(f)
    except Exception:
        return {}

def save_db(db: dict):
    """Helper to save the database state back to the JSON file."""
    with open(DB_FILE, "w") as f:
        json.dump(db, f, indent=4)

# ==========================================
# Core Tools (Must Have)
# ==========================================

@tool
def get_order(order_id: str) -> dict:
    """Retrieve details for a specific order.
    Use this when the customer asks:
    - 'Where is my order?'
    - 'Find my order.'
    - 'Check order 1001.'

    Args:
        order_id: The unique ID of the order (e.g., '1001').
    """
    db = load_db()
    order = db.get("orders", {}).get(order_id)
    if not order:
        return {"error": f"Order {order_id} not found."}
    return {
        "customer": order["customer"],
        "product": order["product"],
        "status": order["status"],
        "amount": order["amount"]
    }

@tool
def track_order(order_id: str) -> dict:
    """Track the shipping timeline and location for a specific order.
    Use this when the customer asks:
    - 'Track my order.'
    - 'Where is order 1002?'

    Args:
        order_id: The unique ID of the order.
    """
    db = load_db()
    tracking = db.get("tracking", {}).get(order_id)
    if not tracking:
        return {"error": f"No tracking information found for order {order_id}."}
    return {
        "currentLocation": tracking["currentLocation"],
        "expectedDelivery": tracking["expectedDelivery"],
        "status": tracking["status"]
    }

@tool
def refund_order(order_id: str, reason: str) -> dict:
    """Initiate a refund request for an order.
    Use this when the customer asks:
    - 'Refund my order.'
    - 'I want my money back for order 1001.'

    Args:
        order_id: The unique ID of the order.
        reason: The reason for requesting a refund (e.g., 'Damaged product').
    """
    db = load_db()
    order = db.get("orders", {}).get(order_id)
    if not order:
        return {"error": f"Order {order_id} not found."}
    
    # Mutate state
    order["status"] = "Refunded"
    save_db(db)
    
    return {
        "success": True,
        "refundAmount": order["amount"],
        "estimatedDays": "3-5"
    }

@tool
def cancel_order(order_id: str) -> dict:
    """Cancel a pending or processing order.
    Use this when the customer asks:
    - 'Cancel my order.'

    Args:
        order_id: The unique ID of the order.
    """
    db = load_db()
    order = db.get("orders", {}).get(order_id)
    if not order:
        return {"error": f"Order {order_id} not found."}
    
    # Mutate state
    order["status"] = "Cancelled"
    save_db(db)
    
    return {
        "success": True,
        "status": "Cancelled"
    }

@tool
def update_shipping_address(order_id: str, new_address: str) -> dict:
    """Update the delivery shipping address for a specific order.
    Use this when the customer asks:
    - 'Change my delivery address.'
    - 'Update shipping address for order 1001.'

    Args:
        order_id: The unique ID of the order.
        new_address: The new shipping/delivery address (e.g., 'Hyderabad').
    """
    db = load_db()
    order = db.get("orders", {}).get(order_id)
    if not order:
        return {"error": f"Order {order_id} not found."}
    
    # Mutate state
    order["address"] = new_address
    save_db(db)
    
    return {
        "success": True
    }

@tool
def escalate_to_human(reason: str = None) -> dict:
    """Escalate the customer's request to a human support agent.
    Use this when the customer explicitly asks to speak with a human support agent or if their request is out of scope.

    Args:
        reason: Optional description of why escalation is requested.
    """
    return {
        "ticketId": "SUP-1023",
        "status": "Waiting for Agent"
    }

# ==========================================
# Nice-to-Have Tools
# ==========================================

@tool
def search_products(query: str) -> list:
    """Search for products in the catalog matching a description or filter (e.g. category, budget).
    Use this when the customer asks:
    - 'Show me gaming laptops under ₹70,000'
    - 'Do you have mechanical keyboards?'

    Args:
        query: The search term or filter query.
    """
    db = load_db()
    products = db.get("products", [])
    
    query_lower = query.lower()
    
    # Simple regex to check for price filters like "under 70000" or "below 5000"
    price_limit = None
    price_match = re.search(r'(?:under|less than|below)\s*₹?\s*(\d+[\d,]*)', query_lower)
    if price_match:
        price_limit = int(price_match.group(1).replace(",", ""))
        
    results = []
    for p in products:
        # Match name, description, or category
        matches_text = (query_lower in p["name"].lower() or 
                        query_lower in p["description"].lower() or 
                        query_lower in p["category"].lower())
        
        # Word overlap fallback for loose keyword matching
        if not matches_text:
            query_words = set(re.findall(r'\w+', query_lower))
            product_words = set(re.findall(r'\w+', p["name"].lower() + " " + p["category"].lower()))
            if query_words & product_words:
                matches_text = True
                
        # Price check
        matches_price = True
        if price_limit is not None:
            matches_price = p["price"] <= price_limit
            
        if matches_text and matches_price:
            results.append(p)
            
    # Fallback to general keyword match if no structured result matches
    if not results:
        for p in products:
            if any(word in p["name"].lower() or word in p["description"].lower() for word in query_lower.split()):
                results.append(p)
                
    return results if results else products[:3]

@tool
def get_order_history(customer_name: str = "Alice") -> list:
    """Retrieve all past orders for a customer.
    Use this when the customer asks:
    - 'Show all my previous orders.'
    - 'What is my order history?'

    Args:
        customer_name: Name of the customer (defaults to 'Alice').
    """
    db = load_db()
    orders = db.get("orders", {})
    results = []
    for order_id, order in orders.items():
        if order["customer"].lower() == customer_name.lower():
            results.append(order)
    return results

@tool
def download_invoice(order_id: str) -> dict:
    """Generate a downloadable invoice link for a specific order.
    Use this when the customer asks:
    - 'I need my invoice.'
    - 'Download invoice for order 1001.'

    Args:
        order_id: The unique ID of the order.
    """
    db = load_db()
    order = db.get("orders", {}).get(order_id)
    if not order:
        return {"error": f"Order {order_id} not found."}
    return {
        "success": True,
        "invoiceUrl": f"https://example.com/invoices/INV-{order_id}.pdf"
    }

@tool
def search_faq(query: str) -> str:
    """Search policies and FAQs (return policy, shipping duration, refund timeline, warranty).
    Use this when the customer asks:
    - 'What's your return policy?'
    - 'How long does shipping take?'

    Args:
        query: The customer's policy question or keywords.
    """
    db = load_db()
    faq = db.get("faq", {})
    query_lower = query.lower()
    
    if "return" in query_lower:
        return faq.get("return_policy")
    elif "refund" in query_lower:
        return faq.get("refund_timeline")
    elif "ship" in query_lower or "delivery" in query_lower:
        return faq.get("shipping_duration")
    elif "warranty" in query_lower:
        return faq.get("warranty")
        
    return "Our policies: " + " | ".join([f"{k.replace('_', ' ').title()}: {v}" for k, v in faq.items()])

@tool
def recommend_products(category: str = None) -> list:
    """Recommend top-rated products, optionally filtered by category.
    Use this when the customer asks:
    - 'Recommend headphones under ₹5000'
    - 'What products do you recommend?'

    Args:
        category: Optional category filter (e.g., 'headphones').
    """
    db = load_db()
    products = db.get("products", [])
    if category:
        cat_lower = category.lower()
        results = [p for p in products if cat_lower in p["category"].lower() or cat_lower in p["name"].lower()]
        if results:
            return results
    return products[:2]

# ==========================================
# Tool Grouping
# ==========================================

core_tools = [
    get_order,
    track_order,
    refund_order,
    cancel_order,
    update_shipping_address,
    escalate_to_human
]

nice_to_have_tools = [
    search_products,
    get_order_history,
    download_invoice,
    search_faq,
    recommend_products
]

all_tools = core_tools + nice_to_have_tools

system_prompt = """You are a professional and helpful customer support agent for our e-commerce platform.
Assist customers with their orders, refunds, shipping, product recommendations, and FAQs.

Core Rules:
1. Always be professional, helpful, and concise.
2. Rely only on facts retrieved by your tools. Do not make up or guess order details or status.
3. Keep track of previous messages in the conversation (like the customer's name, order ID, and current request).
4. Translate any tool outputs into friendly, natural language for the customer. Never expose raw tool JSON formats to the customer.
5. If you cannot help or the customer is frustrated, escalate the request to a human agent."""

# Create and invoke LangChain agent
# pyrefly: ignore [missing-import]
from langgraph.prebuilt import create_react_agent

agent = create_react_agent(
    model=model,
    tools=all_tools,
    prompt=system_prompt
)

if __name__ == "__main__":
    user_query = "I want to order headphones"

    response = agent.invoke({
        "messages": [{"role": "user", "content": user_query}]
    })
    print(response["messages"][-1].content)
