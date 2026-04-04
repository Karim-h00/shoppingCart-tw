import { useAppSelector, useAppDispatch } from "../context/store/hooks"
import { removeFromCart, updateQuantity, clearCart } from "../context/store/slices/cartSlice"

function Cart() {
  const cart = useAppSelector((state) => state.cart)
  const dispatch = useAppDispatch()

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4 dark:text-white">Shopping Cart</h2>
      {cart.items.length === 0 ? (
        <p className="dark:text-white">Your cart is empty</p>
      ) : (
        <>
          {cart.items.map((item) => (
            <div key={item.product.id} className="flex items-center justify-between p-4 border rounded mb-2">
              <div className="flex items-center gap-4">
                <img src={item.product.image} alt={item.product.title} className="w-20 h-20 object-contain" />
                <div>
                  <h3 className="font-semibold dark:text-white">{item.product.title}</h3>
                  <p className="text-gray-600">${item.product.price}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => dispatch(updateQuantity({ id: item.product.id, quantity: item.quantity - 1 }))}
                  className="px-3 py-1 bg-gray-300 rounded"
                >
                  -
                </button>
                <span className="dark:text-white">{item.quantity}</span>
                <button
                  onClick={() => dispatch(updateQuantity({ id: item.product.id, quantity: item.quantity + 1 }))}
                  className="px-3 py-1 bg-gray-300 rounded"
                >
                  +
                </button>
                <button
                  onClick={() => dispatch(removeFromCart(item.product.id))}
                  className="px-3 py-1 bg-red-500 text-white rounded ml-4"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="mt-4 p-4 border-t">
            <p className="text-xl font-bold dark:text-white">Total: ${cart.total.toFixed(2)}</p>
            <button
              onClick={() => dispatch(clearCart())}
              className="mt-2 px-4 py-2 bg-red-600 text-white rounded"
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart