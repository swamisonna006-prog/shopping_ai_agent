from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import sys
import os
import json

from supportAgent import agent, all_tools
from langchain_core.messages import HumanMessage, AIMessage, ToolMessage

app = FastAPI(title="Shopping Agent API Backend")

# Enable CORS so the React frontend running on localhost can communicate with the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the exact frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatMessage(BaseModel):
    sender: str  # 'user' or 'ai'
    text: str

class ChatRequest(BaseModel):
    message: str
    history: List[ChatMessage]

# Data mapping helpers to convert backend DB entities into full frontend TS structures
def map_order_to_frontend(order):
    if not order or "error" in order:
        return None
    return {
        "id": order.get("id", "1001"),
        "date": order.get("date", "July 04, 2026"),
        "status": order.get("status", "Delivered"),
        "amount": order.get("amount", 2999),
        "items": order.get("product", "Wireless Headphones"),
        "image": "headphones" if "headphone" in order.get("product", "").lower() else "keyboard" if "keyboard" in order.get("product", "").lower() else "mouse",
        "address": order.get("address", "123 Main St, New York, NY 10001"),
        "paymentMethod": "Visa ending in 4242"
    }

def map_tracking_to_frontend(tracking):
    if not tracking or "error" in tracking:
        return None
    return {
        "orderId": tracking.get("orderId", "1001"),
        "carrier": "FedEx",
        "trackingNumber": "FDX-99882211",
        "estDelivery": tracking.get("expectedDelivery", "Tomorrow"),
        "steps": [
            { "label": "Order Placed", "date": "July 04, 10:21 AM", "status": "completed" },
            { "label": "Shipped", "date": "July 04, 02:40 PM", "status": "completed" },
            { "label": tracking.get("status", "In Transit"), "date": tracking.get("currentLocation", "Hyderabad"), "status": "current" },
            { "label": "Delivered", "date": "--", "status": "upcoming" }
        ]
    }

def map_refund_to_frontend(refund, order_id="1001"):
    if not refund or "error" in refund:
        return None
    return {
        "orderId": order_id,
        "amount": refund.get("refundAmount", 2999),
        "status": "Completed",
        "dateRefunded": "July 05, 2026",
        "payment": "Visa ending in 4242"
    }

def map_product_to_frontend(product):
    if not product or "error" in product:
        return None
    return {
        "id": product.get("id", "P101"),
        "name": product.get("name", "Product"),
        "price": product.get("price", 1499),
        "description": product.get("description", ""),
        "rating": 4.7,
        "reviews": 128,
        "image": product.get("category", "headphones")
    }

@app.get("/api/orders")
async def get_orders_endpoint():
    try:
        from supportAgent import load_db
        db = load_db()
        orders_dict = db.get("orders", {})
        # Map each order in db.json to the structure expected by the frontend
        orders_list = []
        # Sort by key (order_id) to maintain consistent order in UI
        for o_id in sorted(orders_dict.keys(), key=lambda x: int(x) if x.isdigit() else 0):
            order = orders_dict[o_id]
            mapped = map_order_to_frontend(order)
            if mapped:
                orders_list.append(mapped)
        return {"orders": orders_list}
    except Exception as e:
        print("Error processing orders endpoint:", e)
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/chat")
async def chat_endpoint(payload: ChatRequest):
    try:
        # 1. Reconstruct message history from the payload
        messages_list = []
        for h in payload.history:
            if h.sender == "user":
                messages_list.append(HumanMessage(content=h.text))
            else:
                messages_list.append(AIMessage(content=h.text))
        
        # Append the new user query
        messages_list.append(HumanMessage(content=payload.message))
        
        # 2. Invoke the LangGraph agent
        response = agent.invoke({"messages": messages_list})
        
        # 3. Extract the final text response
        reply_text = response["messages"][-1].content
        
        # 4. Check the execution chain for any executed tools to return inline cards
        card_type = None
        card_data = None
        
        for msg in reversed(response["messages"]):
            if msg.type == "human":
                break
                
            if msg.type == "tool":
                tool_name = msg.name
                try:
                    tool_result = json.loads(msg.content)
                except Exception:
                    tool_result = msg.content
                
                # Extract orderId from tool result if present, otherwise default
                order_id = "1001"
                if isinstance(tool_result, dict):
                    order_id = tool_result.get("orderId", tool_result.get("id", "1001"))
                
                # Perform mapping
                if tool_name == "get_order":
                    card_type = "order-details"
                    card_data = map_order_to_frontend(tool_result)
                elif tool_name == "track_order":
                    card_type = "tracking"
                    if isinstance(tool_result, dict) and "orderId" not in tool_result:
                        tool_result["orderId"] = order_id
                    card_data = map_tracking_to_frontend(tool_result)
                elif tool_name == "refund_order":
                    card_type = "refund-status"
                    card_data = map_refund_to_frontend(tool_result, order_id=order_id)
                elif tool_name in ["recommend_products", "search_products"]:
                    card_type = "product-info"
                    if isinstance(tool_result, list) and len(tool_result) > 0:
                        card_data = map_product_to_frontend(tool_result[0])
                    elif isinstance(tool_result, dict):
                        card_data = map_product_to_frontend(tool_result)
                
                if card_type and card_data:
                    break
                    
        return {
            "text": reply_text,
            "cardType": card_type,
            "cardData": card_data
        }
        
    except Exception as e:
        print("Error processing chat endpoint:", e)
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("server:app", host="0.0.0.0", port=8000, reload=True)
