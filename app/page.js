import HomeHeaderSwiper from "@/modules/Home/HomeHeaderSwiper";
import Sales from "@/modules/Home/Sales";
import HotSpots from "@/modules/HotSpots/HotSpots";
import React from "react";

export default function page() {
  return (
    <div>
      <HomeHeaderSwiper />
      <Sales />
      <HotSpots/>
    </div>
  );
}
