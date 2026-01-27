'use client';
import React, { useMemo } from 'react'
import { Card, CardHeader, CardBody, CardFooter, Avatar, Button } from "@heroui/react";
import { numberToBase64 } from '@/utils/base64Convert';
import { numberToHash8 } from '@/utils/hashConvert';
import { AiOutlineLike, AiFillLike, AiOutlineComment } from "react-icons/ai";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from "@heroui/modal";
import { useDisclosure } from '@heroui/modal';
import CommentSection from './Comment/CommentSection';
const PostCard = ({
  userId = -1,
  title = "titletitletitle",
  content = "contentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontentcontent",
}) => {
  const [isFollowed, setIsFollowed] = React.useState(false);
  const [isLiked, setIsLiked] = React.useState(false);

  const convertIdtoName = useMemo((
  ) => {
    return numberToHash8(userId);
  }, [userId]);

  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  return (
    <>
      <Card className="max-w-[340px]">
        <CardHeader className="justify-between">
          <div className="flex gap-5">
            <Avatar
              showFallback
              radius="full"
              size="md"
            />
            <div className="flex flex-col gap-1 items-start justify-center">
              <h4 className="text-small font-semibold leading-none text-default-600">{title}</h4>
              <h5 className="text-small tracking-tight text-default-400">@{convertIdtoName}</h5>
            </div>
          </div>
          <Button
            className={isFollowed ? "bg-transparent text-foreground border-default-200" : ""}
            color="primary"
            radius="full"
            size="sm"
            variant={isFollowed ? "bordered" : "flat"}
            onPress={() => setIsFollowed(!isFollowed)}
          >
            {isFollowed ? "Unfollow" : "Follow"}
          </Button>
        </CardHeader>
        <CardBody className="px-3 py-0 text-small text-default-400">
          <p>{content}</p>
        </CardBody>
        <CardFooter className="gap-4 ">
          <Button isIconOnly variant="light" className={` duration-500 ease-in-out transition-all ${isLiked ? " rotate-[720deg] " : ""}`} radius='full' onPress={() => setIsLiked(!isLiked)}>
            {isLiked ? <AiFillLike className="text-xl text-danger-500" /> : <AiOutlineLike className=' text-default-700 text-xl' />}
          </Button>
          <Button onPress={onOpen} radius='full' className='text-default-700' startContent={<AiOutlineComment className=' text-xl' />} variant="light">
            <span>Comment</span>
          </Button>
        </CardFooter>
      </Card>

      {/* Modal for comments */}
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">{title}</ModalHeader>
              <ModalBody>
                <CommentSection/>
              </ModalBody>
              <ModalFooter>
                <Button color="default" variant="light" onPress={onClose}>
                  Close
                </Button>

              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  )
}

export default PostCard
