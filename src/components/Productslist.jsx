import {products} from "../data.js";
import { Card, CardDescription, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/button"




const Productslist = () => {


  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#98f759] via-[#f3fc80] to-[#b0ff91]">
      <div className="font-bold text-center text-3xl">our products</div>
      <div className="flex justify-center items-center pb-10">
      <div className="grid grid-cols-3 gap-6">
        {products.map((p) => (
         
        <Card className="w-80 bg-amber-400/40 shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-xl" key={p.id} >
          <img src = {p.img} alt={p.name} />
          <div className="p-4">
          <CardTitle>{p.name}</CardTitle>
          <CardDescription className="line-clamp-2">{p.desc}</CardDescription>
          </div>
         <div className="flex justify-between p-4">
          <p>{p.price} THB</p>
          <Button className="bg-amber-800/50 hover:bg-amber-950/80 hover:text-white shadow-md " variant="secondary">Add to cart</Button>
        
         </div>
          

        </Card>
        
        ))}
        </div>
         

       

      </div>



    </div>
  )
}

export default Productslist