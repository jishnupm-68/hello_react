
import ItemList from "../ItemList";

const ResCategory = ({data,showItems , setShowIndex}) => {
  console.log(setShowIndex)
  const handleClick = ()=>{
    setShowIndex();
  }
  return (
    <div>
      <div className="w-6/12 mx-auto my-3 bg-gray-50 shadow-lg ">
        <div className="flex justify-between" onClick={handleClick}>
          <span className="font-bold py-2 pl-2 cursor-pointer" >
            {data?.title} ({data?.itemCards.length})
          </span>
          <span className="py-2 pr-2">🔽</span>
        </div>

        <div>
          {showItems?<ItemList items={[...data?.itemCards]} />:null}
        </div>
      </div>
    </div>
  );
};

export default ResCategory;   