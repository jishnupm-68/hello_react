import { CLOUDINARY_URL } from "./utils/constant";
import { useDispatch } from "react-redux";
import { addItems } from "./utils/cartslice";
const ItemList = ({ items }) => {
  const dispatch = useDispatch()
  const handleAddItem =(item)=>{
    //dispatch an action
    dispatch(addItems(item))
    

  }
  return (
    <div className="px-4 mx-4">
      {items.map((item) => (
        <div
          key={
            !item?.card?.info.id ? item?.card?.info.name : item?.card?.info.id
          }
          className="justify-items-end text-left w-auto p-1 m-1 border-b-2 border-gray-300 flex"
        >
          <div className=" bg-gray-200 w-9/12">
            <span>{item?.card?.info.name} </span>
            <span>
              {" "}
              {item?.card?.info.price > 0
                ? " -₹" + item?.card?.info.price / 100
                : " -₹" + item?.card?.info.defaultPrice / 100}
            </span>
            <p className="text-[10px] text-gray-400 text-wrap ">
              {" "}
              {item?.card?.info.description}
            </p>
          </div>
           <div className="w-3/12 m-1 p-1">
            <div className="absolute">
              <button className="bg-red-400 text-amber-50 px-1 mx-1  py-1 shadow-lg"
              onClick={()=>{handleAddItem(item)}}>
              Add +
            </button>
              </div>
            <img
              src={CLOUDINARY_URL + item?.card?.info?.imageId}
              className=""
            />
        </div>
        </div>
      ))}
    </div>
  );
};


export default ItemList;