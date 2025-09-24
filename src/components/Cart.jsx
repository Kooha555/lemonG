import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { FaTrashAlt } from "react-icons/fa";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    {
    id: 1,
    name: "balm",
    price: 120,
    desc:"This balm helps relieve muscle tension, headaches, insect bites, and mild skin irritation while leaving a calming scent that refreshes the mind.",
    img:"/images/balm.png",
    qty: 1,
    instock: true,
  },
  {
    id: 2,
    name: "inhaler",
    price: 150,
    desc:"A refreshing natural inhaler made from pure lemongrass essential oil, traditionally used in Thai herbal medicine.",
    img:"/images/inhaler.png",
    qty: 2,
    instock: true,
  },
  ])

  const updateQty = (id, change) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + change) }
          : item
      )
    )
  }

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#98f759] via-[#f3fc80] to-[#b0ff91] p-6 flex flex-col items-center">
      <div className="w-full max-w-6xl ">
        {/* Header */}
        <h1 className="text-3xl font-bold mb-8 text-center ">
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 ">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4  ">
            {cartItems.map((item) => (
              <Card key={item.id} className="flex items-center gap-6 p-4 shadow-md rounded-2xl bg-amber-300/50 border border-gray-200">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-28 h-28 object-cover rounded-xl"
                />
                <div className="flex-1 ">
                  <h2 className="font-semibold text-lg text-gray-800">{item.name}</h2>
                  <p className="text-gray-500">{item.price} THB</p>
                  <div className="flex items-center gap-2 mt-3 ">
                    <Button className=" bg-amber-800/50 hover:bg-amber-950/80"
                      variant="outline"
                      size="sm"
                      onClick={() => updateQty(item.id, -1)}
                    >
                      −
                    </Button>
                    <Input
                      value={item.qty}
                      readOnly
                      className="w-12 text-center"
                    />
                    <Button className=" bg-amber-800/50 hover:bg-amber-950/80"
                      variant="outline"
                      size="sm"
                      onClick={() => updateQty(item.id, 1)}
                    >
                      +
                    </Button>

                    <div
                    variant="ghost"
                    onClick={() => removeItem(item.id)}
                    className="text-amber-800/50 hover:text-amber-950/80  "
                  >
                    <FaTrashAlt size={23} />
                  </div>
                  </div>
                </div>
                
              </Card>
            ))}
          </div>

          {/* Summary */}
          <Card className="p-6 shadow-md rounded-2xl border border-gray-200 h-fit bg-amber-300/50">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-3 ">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span>{item.name} x {item.qty}</span>
                  <span>{item.price * item.qty} THB</span>
                </div>
              ))}
              <hr />
              <div className="flex justify-between font-bold text-lg ">
                <span>Total</span>
                <span>{total} THB</span>
              </div>
            </div>
            <Button className="w-full mt-6 bg-amber-800/50 hover:bg-amber-950/80 text-white rounded-xl py-6 text-lg">
              Proceed to Checkout
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
