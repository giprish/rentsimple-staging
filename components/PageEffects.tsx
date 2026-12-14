"use client";

import { useEffect } from "react";

export default function PageEffects() {
  useEffect(() => {
    const estimate = document.querySelector("#estimate form");
    const estimateButton = estimate?.querySelector("button");
    const onEstimate = () => {
      const address = (estimate?.querySelector("input") as HTMLInputElement | null)?.value.trim();
      const beds = (estimate?.querySelector("select") as HTMLSelectElement | null)?.value ?? "3 beds";
      let result = estimate?.querySelector(".estimate-result");
      if (!result && estimate) {
        result = document.createElement("div");
        result.className = "estimate-result";
        estimate.appendChild(result);
      }
      if (result) {
        result.textContent = address
          ? `Thanks. A local manager will follow up on ${address} (${beds}) with a rental analysis.`
          : "Enter a property address to request your free rental analysis.";
      }
    };
    estimateButton?.addEventListener("click", onEstimate);

    const subscribe = document.querySelector("footer form");
    const subscribeButton = subscribe?.querySelector("button");
    const onSubscribe = () => {
      const email = (subscribe?.querySelector("input") as HTMLInputElement | null)?.value.trim();
      let result = subscribe?.querySelector(".estimate-result");
      if (!result && subscribe) {
        result = document.createElement("div");
        result.className = "estimate-result";
        (result as HTMLElement).style.color = "#fff";
        subscribe.appendChild(result);
      }
      if (result) {
        result.textContent = email && email.includes("@") ? "You’re on the list. Watch for monthly landlord tips." : "Enter a valid email address to subscribe.";
      }
    };
    subscribeButton?.addEventListener("click", onSubscribe);

    return () => {
      estimateButton?.removeEventListener("click", onEstimate);
      subscribeButton?.removeEventListener("click", onSubscribe);
    };
  }, []);

  return null;
}
