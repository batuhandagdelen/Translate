import { Languages } from "lucide-react";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { translateText } from "../redux/actions";

const Button = () => {
  const dispatch = useDispatch();
  const { textToTranslate } = useSelector((store) => store.translateReducer);
  return (
    <div className="flex justify-center mt-6">
      <button
        disabled={!textToTranslate.trim()}
        onClick={() => dispatch(translateText())}
        className="relative px-3 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-semibold text-lg transition-all duration-300 hover:from-blue-700 to-purple-700 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:from-zinc-700"
      >
        <div className="flex items-center gap-2">
          <Languages className="size-5" />
          <span>Çevir</span>
        </div>
      </button>
    </div>
  );
};

export default Button;
