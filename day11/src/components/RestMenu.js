import Shimmer from "./Shimmer";
import useResturantMenu from "../utils/useResturantMenu";
import { CLOUDINARY_URL } from "../utils/constant";
import { useParams } from "react-router";
import ResCategory from "./ResCategory";
import { useState } from "react";

const RestMenu = () => {
  const { resId } = useParams();
  const resInfo = useResturantMenu(resId);
  const [showIndex, setShowIndex] = useState(null)
  const categories =
    resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(
      (c) =>
        c?.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    );
  console.log("categories", categories);
  if (resInfo === null) return <Shimmer />;
  const { name, cuisines, avgRating, cloudinaryImageId, costForTwoMessage } =
    resInfo?.cards[2]?.card?.card?.info;

  return (
    <div className=" items-center bg-amber-100 p-3 m-3">
      <h1 className="text-gray-900 font-bold text-2xl">{name}</h1>
      <div className="justify-items-start">
        <img className="w-70 h-70" src={CLOUDINARY_URL + cloudinaryImageId} />
      </div>
      <div className="font-bold text-lg">
        <p>{cuisines.join(",")}</p>
        <p>Ratings: {avgRating}</p>
        <br />
        <p>{costForTwoMessage}</p>
      </div>
      {
        categories.map((category, index)=>{
          return (
          <ResCategory 
            data={category?.card?.card }
            key={category?.card?.card?.categoryId ?? Math.random()}
            showItems={index===showIndex?true:false}
            setShowIndex = {()=>setShowIndex(index)}
              />
          
            )
        })
      }
    </div>
  );
};

export default RestMenu;
