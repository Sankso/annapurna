"use client";

import { useState } from "react";

export default function OrderTracker() {
  const [orderId, setOrderId] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleTrack(e) {
    e.preventDefault();
    if (!orderId.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      // Calls the Next.js API route, which proxies to FastAPI
      const res = await fetch(`/api/track?orderId=${orderId}`);
      const data = await res.json();

      if (res.ok) {
        setResult({ type: "success", status: data.status, id: data.order_id });
      } else {
        setResult({ type: "error", message: data.error || "Order not found" });
      }
    } catch {
      setResult({ type: "error", message: "Could not reach the server" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="glass-card">
      <h2 className="section-title">
        <span className="icon">📦</span> Track Your Order
      </h2>

      <form className="tracker-form" onSubmit={handleTrack}>
        <input
          id="order-id-input"
          className="tracker-input"
          type="number"
          placeholder="Enter your Order ID"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          min="1"
        />
        <button
          id="track-btn"
          className="tracker-btn"
          type="submit"
          disabled={loading}
        >
          {loading ? "Tracking…" : "Track"}
        </button>
      </form>

      {result && (
        <div className={`status-result ${result.type}`}>
          {result.type === "success" ? (
            <>
              <div className="label">Order #{result.id} Status</div>
              <div className="value">{result.status}</div>
            </>
          ) : (
            <>
              <div className="label">Error</div>
              <div className="value">{result.message}</div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
