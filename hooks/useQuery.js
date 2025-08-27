import axios from "axios";

import { useQuery } from "@tanstack/react-query";

import { endPoint, queryKeys } from "./queryConstant";
import { ethers } from "ethers";
import CollectionAbi from "@/contracts/Collection.json";
import CollectionAddress from "@/contracts/CollectionAddress.json";

export const useQueryGetTotalMinted = () => {
  const queryKey = [queryKeys.GetTotalMinted];

  const queryFn = async () => {
    try {
      const provider = new ethers.providers.JsonRpcProvider(
        "https://rpc.immutable.com"
      );
      const contract = new ethers.Contract(
        CollectionAddress.address,
        CollectionAbi,
        provider
      );
      const tx = await contract.totalMinted();
      return tx;
    } catch (error) {
      console.log(error);
    }
  };

  return useQuery({
    queryKey,
    queryFn,
    select: (res) => {
      return res;
    },
    onError: (error) => {
      console.log(error);
    },
    onSuccess: (res) => {
      console.log(res);
    },
  });
};
