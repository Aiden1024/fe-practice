'use client';
import React from "react";
import {
    Avatar,
    Card,
    CardBody,
    CardFooter,
    CardHeader,
    Popover,
    PopoverTrigger,
    PopoverContent,
    Button,
    User,
} from "@heroui/react";
import { Tooltip } from "@heroui/react";
import { RxPerson, RxCross1 } from "react-icons/rx";
import { useRouter } from "next/navigation";
export const UserTwitterCard = () => {
    const router = useRouter();

    function handleLogout() {
        router.push("/auth");
    }

    return (
        <Card className="max-w-[300px] border-none bg-transparent" shadow="none">
            <CardHeader className="justify-between flex gap-16">
                <div className="flex gap-3">
                    <div className="flex flex-col items-start justify-center">
                        <h4 className="text-small font-semibold leading-none text-default-600">User Name</h4>
                        <h5 className="text-small tracking-tight text-default-500">@username</h5>
                    </div>
                </div>
                <Tooltip content="Log Out" placement="top" closeDelay={0} >
                    <Button isIconOnly color="danger" radius="full" variant="light" onPress={handleLogout}>
                        <RxCross1 className=" text-xl" />
                    </Button>
                </Tooltip>
            </CardHeader>
        </Card>
    );
};
const UserPopover = () => {

    return (
        <Popover showArrow placement="bottom-end" offset={10}>
            <PopoverTrigger>
                <Avatar
                    color="primary"
                    className="  bg-primary-300"
                    radius="full"
                    size="sm"
                    showFallback
                    fallback={
                        <RxPerson size={18} />
                    }

                />
            </PopoverTrigger>
            <PopoverContent className="p-1">
                <UserTwitterCard />
            </PopoverContent>
        </Popover>
    )
}

export default UserPopover
