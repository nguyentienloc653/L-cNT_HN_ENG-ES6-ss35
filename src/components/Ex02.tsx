import { useDispatch } from "react-redux";
import { addRandomNumber, clearNumbers, removeNumber } from "../redux/slices/numberSlice";
import { useAppSelector } from "../hooks/useRedux";

export default function RandomNumber() {
  const { numbers } = useAppSelector((store) => store.number);
  const dispatch = useDispatch();

  const handleAddRandomNumber = () => {
    dispatch(addRandomNumber());
  };

  const handleClearNumbers = () => {
    dispatch(clearNumbers());
  };

  const handleRemoveNumber = (index: number) => {
    dispatch(removeNumber(index));
  };

  return (
    <div >
      <h2>List number: [{numbers.join(",")}]</h2>
      
      <div >
        <button 
          onClick={handleAddRandomNumber}>
          Random number
        </button>
        
        <button onClick={handleClearNumbers}>
          Clear all
        </button>
      </div>
    </div>
  );
}