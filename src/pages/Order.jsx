import React, { useState } from "react";
import axios from "axios";
import { useHistory } from "react-router-dom";
import product from "../data/product.json";
import sizes from "../data/sizes.json";
import doughs from "../data/doughs.json";
import Radio from "../components/ui/Radio";
import Select from "../components/ui/Select";
import Checkbox from "../components/ui/Checkbox";
import ingredients from "../data/ingredients.json";
import TextArea from "../components/ui/TextArea";

const Order = () => {
  const history = useHistory();
  const [adet, setAdet] = useState(product.adet);
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedDough, setSelectedDough] = useState("");
  const [orderNote, setOrderNote] = useState("");
  const [errors, setErrors] = useState({});

  // Checkbox handler — seçiliyse diziye ekle, değilse çıkar (max 10)
  const handleIngredientChange = (ingredient) => {
    setSelectedIngredients((prev) => {
      if (prev.includes(ingredient)) {
        return prev.filter((item) => item !== ingredient);
      }
      if (prev.length >= 10) return prev;
      return [...prev, ingredient];
    });
  };

  const secimlerTutar =
    selectedIngredients.length * ingredients.ekMalzemeFiyati;
  const toplam = product.fiyat * adet + secimlerTutar;

  const handleSizeChange = (e) => {
    setSelectedSize(e.target.value);
  };

  const handleDoughChange = (e) => {
    setSelectedDough(e.target.value);
  };

  const handleOrderNoteChange = (e) => {
    setOrderNote(e.target.value);
  };

  const isFormValid =
    selectedSize !== "" &&
    selectedDough !== "" &&
    selectedIngredients.length >= 4 &&
    selectedIngredients.length <= 10;

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!selectedSize) newErrors.size = "Boyut seçimi zorunludur.";
    if (!selectedDough) newErrors.dough = "Hamur kalınlığı seçimi zorunludur.";
    if (selectedIngredients.length < 4)
      newErrors.ingredients = "En az 4 malzeme seçmelisiniz.";
    if (selectedIngredients.length > 10)
      newErrors.ingredients = "En fazla 10 malzeme seçebilirsiniz.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const formData = {
      isim: product.isim,
      boyut: selectedSize,
      hamur: selectedDough,
      malzemeler: selectedIngredients,
      ozel_not: orderNote,
      adet: adet,
      secimlerTutar: secimlerTutar,
      toplam: toplam,
    };

    axios
      .post("https://reqres.in/api/pizza", formData, {
        headers: {
          "x-api-key": "reqres_568acb8eb52f487ebe32a3f20d578f50",
        },
      })
      .then((response) => {
        console.log("Başarılı:", response.data);

        history.push("/success", {
          order: response.data,
        });
      })
      .catch((error) => {
        console.error("Hata:", error.response || error);
      });
  };

  return (
    <>
      <div className="bg-beige">
        <div className="container mx-auto px-4 w-full md:w-2/3 lg:w-1/3">
          <div className="flex justify-center">
            <img
              src="../images/iteration-2-images/pictures/form-banner.png"
              alt="form-banner"
            />
          </div>

          <div>
            <h2 className="text-2xl py-8 text-dark-gray font-barlow font-semibold">
              {product.isim}
            </h2>
            <p className="text-light-gray font-barlow pb-8">
              {product.aciklama}
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 w-full md:w-2/3 lg:w-1/3 py-8">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-barlow font-semibold text-dark-gray mb-3">
                Boyut Seç <span className="text-red">*</span>
              </h3>
              <div className="flex flex-row gap-1">
                {sizes.map((size) => (
                  <Radio
                    key={size.id}
                    name="size"
                    value={size.id}
                    label={size.label}
                    checked={selectedSize === size.id}
                    onChange={handleSizeChange}
                  />
                ))}
              </div>
              {errors.size && (
                <p className="text-red text-sm font-barlow mt-1">
                  {errors.size}
                </p>
              )}
            </div>

            <div>
              <h3 className="font-barlow font-semibold text-dark-gray mb-3">
                Hamur Seç <span className="text-red">*</span>
              </h3>
              <Select
                name="dough"
                className="w-full bg-beige rounded-md px-3 py-2 h-15 font-barlow text-light-gray border border-gray-200 focus:outline-none focus:border-dark-gray cursor-pointer"
                value={selectedDough}
                onChange={handleDoughChange}
              >
                <option value="">—Hamur Kalınlığı Seç—</option>
                {doughs.map((dough) => (
                  <option key={dough} value={dough}>
                    {dough}
                  </option>
                ))}
              </Select>
              {errors.dough && (
                <p className="text-red text-sm font-barlow mt-1">
                  {errors.dough}
                </p>
              )}
            </div>
          </div>
          <div>
            <h3 className="mb-2 mt-8 font-barlow font-semibold text-dark-gray text-xl">
              Ek Malzemeler
            </h3>
            <p className="text-light-gray font-barlow my-4">{`En az 4, en fazla 10 malzeme seçebilirsiniz. ${ingredients.ekMalzemeFiyati}₺`}</p>
            <p className="font-barlow text-sm text-dark-gray mb-4">
              Seçilen: {selectedIngredients.length}/10
            </p>
            {errors.ingredients && (
              <p className="text-red text-sm font-barlow mb-2">
                {errors.ingredients}
              </p>
            )}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {ingredients.liste.map((ingredient) => (
                <Checkbox
                  key={ingredient}
                  name="ingredient"
                  label={ingredient}
                  checked={selectedIngredients.includes(ingredient)}
                  onChange={() => handleIngredientChange(ingredient)}
                />
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-2 mt-8 font-barlow font-semibold text-dark-gray text-xl">
              Sipariş Notu
            </h3>
            <TextArea
              name="orderNote"
              placeholder="Siparişine eklemek istediğin bir not var mı?"
              className="w-full bg-beige rounded-lg px-4 py-3 font-barlow text-light-gray border border-[#FFEECC] resize-none focus:outline-none focus:ring-2 focus:ring-[#FFEECC] focus:border-[#FFEECC]"
              value={orderNote}
              onChange={handleOrderNoteChange}
            />
          </div>
          <hr className="my-8 border-gray-300" />

          {/* Sipariş Özeti */}
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Adet Seçici */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setAdet((prev) => Math.max(1, prev - 1))}
                className="w-12 h-12 bg-yellow rounded-l-lg font-barlow font-bold text-xl text-dark-gray flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                -
              </button>
              <span className="w-12 h-12 bg-beige font-barlow font-bold text-xl text-dark-gray flex items-center justify-center border-y border-gray-200">
                {adet}
              </span>
              <button
                type="button"
                onClick={() => setAdet((prev) => prev + 1)}
                className="w-12 h-12 bg-yellow rounded-r-lg font-barlow font-bold text-xl text-dark-gray flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                +
              </button>
            </div>

            {/* Sipariş Toplamı + Buton */}
            <div className="flex-1">
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="font-barlow font-semibold text-dark-gray text-lg mb-4">
                  Sipariş Toplamı
                </h3>
                <div className="flex justify-between font-barlow text-dark-gray mb-2">
                  <span>Seçimler</span>
                  <span>{secimlerTutar.toFixed(2)}₺</span>
                </div>
                <div className="flex justify-between font-barlow font-bold text-red">
                  <span>Toplam</span>
                  <span>{toplam.toFixed(2)}₺</span>
                </div>
              </div>
              <button
                type="submit"
                disabled={!isFormValid}
                className={`w-full mt-4 py-4 rounded-lg font-barlow font-bold text-lg transition-opacity ${
                  isFormValid
                    ? "bg-yellow text-dark-gray hover:opacity-90 cursor-pointer"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                SİPARİŞ VER
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default Order;
