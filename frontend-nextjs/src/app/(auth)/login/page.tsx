import { AppWindowIcon, CodeIcon, LogIn } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center">
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Tabs defaultValue="Login">
        <TabsList>
          <TabsTrigger value="Login">Login</TabsTrigger>
          <TabsTrigger value="SignUp">SignUp</TabsTrigger>
        </TabsList>
        <TabsContent value="Login">
          <Card>
            <CardHeader>
              <CardTitle>Login</CardTitle>
              <CardDescription>
                Enter your email and password here. Click on 'login' when you&apos;re
                done.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                <div className="grid gap-3">
                <Label htmlFor="tabs-demo-name">Email</Label>
                <Input id="tabs-demo-name" placeholder="Enter your email..."/>
              </div>
              <div className="grid gap-3">
                <Label htmlFor="tabs-demo-username">Password</Label>
                <Input id="tabs-demo-username" placeholder="Enter the password..." />
              </div>   
            </CardContent>
            <CardFooter>
              <Button className="cursor-pointer">Login <LogIn/></Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="SignUp">
          <Card>
            <CardHeader>
              <CardTitle>SignUp</CardTitle>
              <CardDescription>
                Enter your details here. Click on 'Create account' to create a new account.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                <div className="grid gap-3">
                <Label htmlFor="tabs-demo-username">Username</Label>
                <Input id="tabs-demo-username" placeholder="Enter a username..." />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="tabs-demo-name">Email</Label>
                <Input id="tabs-demo-name" placeholder="Enter your email..."/>
              </div>
              <div className="grid gap-3">
                <Label htmlFor="tabs-demo-current">Password</Label>
                <Input id="tabs-demo-current" type="password" placeholder="Enter a password..."/>
              </div>
              <div className="grid gap-3">
                <Label htmlFor="tabs-demo-new">Confirm password</Label>
                <Input id="tabs-demo-new" type="password" placeholder="Confirm password..."/>
              </div>
            </CardContent>
            <CardFooter>
              <Button>Create account</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
    </div>
  )
}
