"use client"
import React, { useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { IDialog } from '@/type/type'
import img from "@/public/loginImg.jpg"
import Image from 'next/image'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Button } from '../ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useSignInMutation, useSignUpMutation } from '@/redux/authApi'
import { toast } from 'sonner'
const Login = ({ open, setOpen }: IDialog) => {
    const [signUp] = useSignUpMutation()
    const [signIn] = useSignInMutation()
    const [tab, setTab] = useState("signup");
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassWord] = useState("")

    const handleSubmitSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const res = await signUp({
                name,
                email,
                password,
            }).unwrap();

            if (res?.success) {
                toast.success(res.message);

                setName("");
                setEmail("");
                setPassWord("");
                setOpen(false)
            }

        } catch (error: any) {
            toast.error(error?.data?.message || "Something went wrong");
            console.log(error);
        }
    };
    const handleSubmitSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const res = await signIn({
                email,
                password,
            }).unwrap();

            if (res?.success) {
                toast.success(res.message);
                setName("");
                setEmail("");
                setPassWord("");
                setOpen(false)
            }

        } catch (error: any) {
            toast.error(error?.data?.message || "Something went wrong");
            console.log(error);
        }
    };

    return (
        <div>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className='md:min-w-3xl'>
                    <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-2">
                        <div className="relative h-100 hidden md:block">
                            <Image
                                fill
                                className='object-cover rounded-2xl'
                                src={img}
                                alt="img"
                            />
                        </div>
                        <div className="flex flex-col gap-3 p-2">
                            <Tabs defaultValue="signup" className="w-full" value={tab} onValueChange={setTab} >
                                <TabsContent value="signup" className='w-full'>
                                    <form onSubmit={handleSubmitSignUp}>
                                        <div className="flex flex-col gap-4">
                                            <h3 className='text-xl font-semibold text-violet-500'>Sign Up</h3>
                                            <div className="space-y-2">
                                                <Label>Name</Label>
                                                <Input
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    placeholder='Enter your name' />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Email</Label>
                                                <Input
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    placeholder='Enter your email' />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Password</Label>
                                                <Input
                                                    value={password}
                                                    onChange={(e) => setPassWord(e.target.value)}
                                                    placeholder='Enter your Password' />
                                            </div>
                                            <p className='text-sm'>already have a account ? <span onClick={() => setTab("signin")} className='cursor-pointer text-violet-500'>signIn</span></p>
                                            <Button type='submit' className='w-full'>Sign Up</Button>
                                        </div>
                                    </form>
                                </TabsContent>
                                <TabsContent value="signin">
                                    <form onSubmit={handleSubmitSignIn}>
                                        <div className="flex flex-col gap-4">
                                            <h3 className='text-xl font-semibold text-violet-500'>Sign In</h3>
                                            <div className="space-y-2">
                                                <Label>Email</Label>
                                                <Input
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    placeholder='Enter your email' />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Password</Label>
                                                <Input
                                                    value={password}
                                                    onChange={(e) => setPassWord(e.target.value)}
                                                    placeholder='Enter your Password' />
                                            </div>
                                            <p className='text-sm'>don't have a account ? <span onClick={() => setTab("signup")} className='cursor-pointer text-violet-500'>signup</span></p>
                                            <Button className='w-full'>Sign In</Button>
                                        </div>
                                    </form>
                                </TabsContent>
                            </Tabs>

                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div >
    )
}

export default Login