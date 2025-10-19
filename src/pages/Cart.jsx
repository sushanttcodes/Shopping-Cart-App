import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";

const Cart = () => {
  const { cart } = useSelector((state) => state);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    setTotalAmount(cart.reduce((acc, curr) => acc + curr.price, 0));
  }, [cart]);

  return (
    <div className="w-full min-h-screen bg-white flex flex-col items-center py-10 px-4 md:px-16">
      {cart.length > 0 ? (
        <div className="flex flex-col lg:flex-row justify-between w-full max-w-4xl gap-10">
          {/* LEFT SECTION */}
          <div className="flex flex-col w-full lg:w-2/3">
            {cart.map((item, index) => (
              <div key={item.id} className="border-b border-gray-300 py-6">
                <CartItem item={item} itemIndex={index} />
              </div>
            ))}
          </div>

          {/* RIGHT SECTION (SUMMARY) */}
          <div className="w-full lg:w-1/3 flex flex-col items-start lg:items-end">
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 w-full lg:w-80">
              {/* HEADER */}
              <h2 className="text-gray-700 font-semibold text-lg uppercase tracking-wide">
                Your Cart
              </h2>
              <h3 className="text-green-600 font-bold text-2xl mb-4">
                Summary
              </h3>
              {/* ITEMS COUNT */}
              <p className="text-gray-600 text-base mb-2">
                <span className="font-medium">Total Items:</span> {cart.length}
              </p>
              {/* --- SPACE / DIVIDER AREA --- */}
              <div className="h-16"></div>{" "}
              {/* this creates visible gap like in image */}
              {/* TOTAL + CHECKOUT */}
              <div className="border-t border-gray-200 pt-4 w-full">
                <p className="text-gray-800 font-semibold text-lg mb-3">
                  Total Amount:{" "}
                  <span className="text-gray-900">
                    ${totalAmount.toFixed(2)}
                  </span>
                </p>

                <button className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-all">
                  Checkout Now
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // EMPTY CART
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Cart Empty 😕
          </h1>
          <Link to="/">
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium">
              Shop Now
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
