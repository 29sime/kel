"use client";

import { useState } from "react";

// Define the expected props for the modal
interface CheckoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    productName: string;
    productPrice: number;
}

export default function CheckoutModal({ isOpen, onClose, productName, productPrice }: CheckoutModalProps) {
    const [isProcessing, setIsProcessing] = useState(false);

    if (!isOpen) return null;

    // This handles sending the checkout data to your Laravel API backend
    const handlePaymentSuccess = async (paymentDetails: any) => {
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Session expired. Please log in again.");
            return;
        }

        setIsProcessing(true);

        try {
            const response = await fetch("http://localhost:8000/api/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "Authorization": `Bearer ${token}` // Passes your Sanctum token securely
                },
                body: JSON.stringify({
                    product_name: productName,
                    price: productPrice,
                    payment_id: paymentDetails?.id || "COD", // "COD" or transaction ID
                    status: "paid"
                }),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                alert("Order placed successfully! It will now appear in your Admin Dashboard.");
                onClose(); // Close modal on success
            } else {
                alert(data.message || "Failed to sync order with the database.");
            }
        } catch (error) {
            console.error("Order processing error:", error);
            alert("An error occurred while saving your order.");
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white text-black p-8 rounded-[25px] shadow-2xl max-w-md w-full relative border border-gray-100">
                
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-black font-bold text-xl transition"
                >
                    &times;
                </button>

                <h2 className="text-2xl font-black text-center mb-1 uppercase tracking-wide">
                    Checkout Order
                </h2>
                <p className="text-center text-gray-500 text-xs mb-6">
                    Confirm your item details below
                </p>

                {/* Product Summary */}
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mb-6 space-y-2">
                    <p className="text-sm text-gray-600 font-medium">
                        Item: <span className="text-black font-bold">{productName}</span>
                    </p>
                    <p className="text-sm text-gray-600 font-medium">
                        Total Price: <span className="text-red-500 font-black">₱ {productPrice.toLocaleString()}</span>
                    </p>
                </div>

                {/* Checkout Trigger Actions */}
                <div className="space-y-3">
                    <button
                        onClick={() => handlePaymentSuccess({ id: "COD_" + Date.now() })}
                        disabled={isProcessing}
                        className="w-full bg-red-500 hover:bg-gray-800 disabled:bg-gray-400 text-white font-bold py-3 rounded-xl uppercase tracking-wider text-sm transition shadow-md"
                    >
                        {isProcessing ? "Processing..." : "Confirm Purchase (COD)"}
                    </button>
                    
                    <button
                        onClick={onClose}
                        className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2 rounded-xl text-xs uppercase tracking-wider transition"
                    >
                        Cancel
                    </button>
                </div>

            </div>
        </div>
    );
}