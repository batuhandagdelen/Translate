import { ArrowLeftRight } from "lucide-react";
import React from "react";
import Select from "react-select";
import { customStyles } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { useMemo } from "react";
import {
  handleSwap,
  setSource,
  setTarget,
} from "../redux/slices/translateSlice";
const LanguageSelect = () => {
  const dispatch = useDispatch();
  const { isLoading, languages } = useSelector(
    (store) => store.languageReducer
  );

  const { sourceLang, targetLang } = useSelector(
    (store) => store.translateReducer
  );

  // gelen veriyi select alanında istenilenlere göre formatla

  const formatted = useMemo(
    () => languages.map((item) => ({ value: item.language, label: item.name })),
    [languages]
  );

  // dili algıla seçeneği

  const detect = { label: "Dili algıla", value: undefined };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 flex-col lg:flex-row">
        {/* kaynak dil */}

        <div className="flex-1 w-full">
          <label className="block text-sm text-zinc-300 mb-2">Kaynak Dil</label>
          <Select
            value={sourceLang}
            styles={customStyles}
            isLoading={isLoading}
            isDisabled={isLoading}
            options={[detect, ...formatted]}
            className="text-sm text-black"
            onChange={(lang) => dispatch(setSource(lang))}
          />
        </div>

        {/* değiştirme butonu */}

        <div className="flex items-center justify-center">
          <button
            disabled={!sourceLang.value || isLoading}
            onClick={() => dispatch(handleSwap())}
            className="size-10 lg:size-12  hover:bg-zinc-600 disabled:bg-zinc-800 disabled:opacity-50 rounded-full flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
          >
            <ArrowLeftRight />
          </button>
        </div>
        {/* hedef dil */}
        <div className="flex-1 w-full">
          <label className="block text-sm text-zinc-300 mb-2">Hedef Dil</label>
          <Select
            value={targetLang}
            styles={customStyles}
            options={formatted}
            onChange={(lang) => dispatch(setTarget(lang))}
          />
        </div>
      </div>

      {/* dil sayısı */}

      <div className="text-center">
        <p className="text-xs text-zinc-500">
          {languages.length} dil destekleniyor
        </p>
      </div>
    </div>
  );
};

export default LanguageSelect;
