import React from 'react'
import { Input } from '@heroui/input'
import { Kbd } from '@heroui/kbd'
import { CiSearch } from "react-icons/ci";
const SearchInput = () => {
  return (
        <Input
      aria-label="Search"
      classNames={{
        inputWrapper: "bg-default-100 max-w-sm",
        input: "text-sm",
      }}
      endContent={
        <Kbd className="hidden lg:inline-block" keys={["command"]}>
          K
        </Kbd>
      }
      labelPlacement="outside"
      placeholder="Search..."
      startContent={
        <CiSearch className="text-base text-default-400 pointer-events-none flex-shrink-0" />
      }
      type="search"
    />
  )
}

export default SearchInput

