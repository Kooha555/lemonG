import { useState } from "react"
import { Button } from "../components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"


 

const Login = () => {

   const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Login with:", { email, password })
  }

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#98f759] via-[#f3fc80] to-[#b0ff91]">
      <div className="flex items-center justify-center min-h-screen ">
      <Card className="w-full h-100 pt-15 max-w-md shadow-lg rounded-2xl bg-amber-300/50">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold ">
            Welcome Back
          </CardTitle>
          <p className="text-gray-500 text-sm">
            Login to continue using our lemongrass products
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4 ">
            <div>
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-xl"
                required
              />
            </div>
            <div>
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-xl "
                required
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-amber-800/50 hover:bg-amber-950/80 text-white rounded-xl"
            >
              Login
            </Button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-4">
            Don’t have an account?{" "}
            <a href="/register" className="text-amber-500 hover:underline">
              Sign up
            </a>
          </p>
        </CardContent>
      </Card>
    </div>

    </div>
  )
}

export default Login