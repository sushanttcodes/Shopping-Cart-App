import { FcDeleteDatabase } from "react-icons/fc";
import { useDispatch } from "react-redux";
import { remove } from "../redux/Slices/CartSlice";
import { toast } from "react-hot-toast";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const removeFromCart = () => {
    dispatch(remove(item.id));
    toast.success("Item Removed");
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-6">
      {/* IMAGE */}
      <div className="w-36 h-36 flex-shrink-0">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-contain"
        />
      </div>

      {/* CONTENT */}
      <div className="flex flex-col flex-1 text-center sm:text-left">
        <h1 className="text-lg font-semibold text-gray-800 mb-1">
          {item.title.length > 50
            ? item.title.slice(0, 50) + "..."
            : item.title}
        </h1>
        <p className="text-gray-600 text-sm mb-2">
          {item.description.length > 100
            ? item.description.slice(0, 100) + "..."
            : item.description}
        </p>

        <div className="flex items-center justify-between mt-3">
          <p className="text-green-600 font-semibold text-lg">
            ${item.price.toFixed(2)}
          </p>
          <button
            onClick={removeFromCart}
            className="bg-red-50 hover:bg-red-100 text-red-500 p-2 rounded-full transition-all"
          >
            <FcDeleteDatabase size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
