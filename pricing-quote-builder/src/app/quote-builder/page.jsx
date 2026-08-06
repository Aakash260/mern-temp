"use client";

import { useEffect, useState } from "react";

import { getProducts } from "../../services/productService";
import { getTiers } from "../../services/tierService";

import ProductSelector from "../../components/quoteBuilder/ProductSelector";
import TierSelector from "../../components/quoteBuilder/TierSelector";
import { getQuoteFeatures } from "../../services/quoteService";
import FeatureSelection from "../../components/quoteBuilder/FeatureSelection";
import SeatSelector from "../../components/quoteBuilder/SeatSelector";
import QuoteSummary from "../../components/quoteBuilder/QuoteSummary";
import { TERM_LENGTHS } from "../../utils/termLength";
export default function QuoteBuilderPage() {
  const [products, setProducts] = useState([]);
  const [tiers, setTiers] = useState([]);
const [quoteFeatures, setQuoteFeatures] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [selectedTier, setSelectedTier] = useState("");
const [selectedAddons, setSelectedAddons] = useState([]);
const [seats, setSeats] = useState(1);
const [termLength, setTermLength] = useState("monthly");
const selectedTierData = tiers.find(
    (tier) => tier._id === selectedTier
  );

  const basePrice = selectedTierData?.basePrice || 0;
 
  const addonCost = quoteFeatures
    .filter(feature =>
        selectedAddons.includes(feature.featureId._id)
    )
    .reduce((total, feature) => {

        if(feature.pricingModel==="Per Seat"){
            return total + feature.value * seats;
        }

        if(feature.pricingModel==="Fixed Monthly"){
            return total + feature.value;
        }

        if(feature.pricingModel==="% of Product Cost"){
            return total + (basePrice * feature.value)/100;
        }

        return total;

    },0);
     
   const selectedTerm = TERM_LENGTHS.find(
  (item) => item.value === termLength
);

const discountPercent = selectedTerm?.discount || 0;

const subTotal = basePrice + addonCost;

const discountAmount =
  (subTotal * discountPercent) / 100;

const total = subTotal - discountAmount;
  async function loadProducts() {
    const res = await getProducts();
    setProducts(res.data);
  }

  async function loadTiers(productId) {
    const res = await getTiers(productId);
    setTiers(res.data);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    if (selectedProduct) {
      loadTiers(selectedProduct);
      setSelectedTier("");
    } else {
      setTiers([]);
    }
  }, [selectedProduct]);

  async function loadQuoteFeatures(tierId) {
  const res = await getQuoteFeatures(tierId);

  setQuoteFeatures(res.data);
}

useEffect(() => {
  if (selectedTier) {
    loadQuoteFeatures(selectedTier);
  } else {
    setQuoteFeatures([]);
  }
}, [selectedTier]);

 return (
  <div className="max-w-7xl mx-auto p-8">
    <h1 className="text-3xl font-bold mb-8">
      Quote Builder
    </h1>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

      {/* Left Side */}
      <div className="lg:col-span-2 bg-white rounded-xl shadow border p-6">

        <h2 className="text-xl font-semibold mb-6">
          Configuration
        </h2>

        <ProductSelector
          products={products}
          selectedProduct={selectedProduct}
          setSelectedProduct={setSelectedProduct}
        />

        <TierSelector
          tiers={tiers}
          selectedTier={selectedTier}
          setSelectedTier={setSelectedTier}
        />

        <SeatSelector
          seats={seats}
          setSeats={setSeats}
        />

        <div className="mt-6">
          <label className="block mb-2 font-semibold">
            Term Length
          </label>

          <select
            value={termLength}
            onChange={(e) => setTermLength(e.target.value)}
            className="border rounded-lg p-2 w-full"
          >
            {TERM_LENGTHS.map((item) => (
              <option
                key={item.value}
                value={item.value}
              >
                {item.label} ({item.discount}%)
              </option>
            ))}
          </select>
        </div>

        <FeatureSelection
          quoteFeatures={quoteFeatures}
          selectedAddons={selectedAddons}
          setSelectedAddons={setSelectedAddons}
        />

      </div>

      {/* Right Side */}

      <QuoteSummary
        selectedProduct={
          products.find(
            p => p._id === selectedProduct
          )?.name
        }
        selectedTier={
          selectedTierData?.tier
        }
        seats={seats}
        termLength={termLength}
        basePrice={basePrice}
        addonCost={addonCost}
        discountAmount={discountAmount}
        total={total}
      />

    </div>
  </div>
);
}