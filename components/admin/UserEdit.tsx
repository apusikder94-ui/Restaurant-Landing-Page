"use client";

import React, { useEffect, useState } from "react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { IDialog } from "@/type/type";

import { useUpdateUserAdminMutation } from "@/redux/authApi";

const UserEdit = ({ open, setOpen, select }: IDialog) => {
    const [updateUserAdmin] = useUpdateUserAdminMutation();

    // form state
    const [form, setForm] = useState({
        name: "",
        email: "",
        role: "",
    });

    // fill form when select changes
    useEffect(() => {
        if (select) {
            setForm({
                name: select.name || "",
                email: select.email || "",
                role: select.role || "user",
            });
        }
    }, [select]);

    // input change
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    // submit
    const handleSubmit = async () => {
        try {
            const formData = new FormData();

            formData.append("name", form.name);
            formData.append("email", form.email);
            formData.append("role", form.role);

            await updateUserAdmin({
                id: select._id,
                formData,
            }).unwrap();

            setOpen(false);
        } catch (err) {
            console.log("Update error:", err);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="max-w-md">

                <DialogHeader>
                    <DialogTitle>Edit User</DialogTitle>
                    <DialogDescription>
                        Admin can update user information
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 mt-4">

                    {/* NAME */}
                    <div>
                        <Label>Name</Label>
                        <Input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                        />
                    </div>

                    {/* EMAIL */}
                    <div>
                        <Label>Email</Label>
                        <Input
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                        />
                    </div>

                    {/* ROLE */}
                    <div>
                        <Label>Role</Label>
                        <select
                            name="role"
                            value={form.role}
                            onChange={handleChange}
                            className="w-full border rounded-md p-2"
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    {/* BUTTONS */}
                    <div className="flex justify-end gap-2 pt-4">

                        <Button variant="outline" onClick={() => setOpen(false)}>
                            Cancel
                        </Button>

                        <Button onClick={handleSubmit}>
                            Save Changes
                        </Button>

                    </div>

                </div>

            </DialogContent>
        </Dialog>
    );
};

export default UserEdit;