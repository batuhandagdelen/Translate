import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/api";
//dil verilerini çekecek asenkron thunk aksiyonu

export const getLanguages = createAsyncThunk(
  "language/getlanguages",
  async () => {
    const res = await api.get("/languages");

    return res.data.languages;
  }
);

// çeviri yapacak asenkron thunk aksiyonu

export const translateText = createAsyncThunk(
  "translate/translateText",
  async (_, { getState }) => {
    // thunk içinde store da bulunan veriye eriş
    const { translateReducer } = getState();

    const res = await api.post("", {
      q: translateReducer.textToTranslate,
      source: translateReducer.sourceLang.value,
      target: translateReducer.targetLang.value,
    });

    return res.data.data.translations.translatedText[0];
  }
);
