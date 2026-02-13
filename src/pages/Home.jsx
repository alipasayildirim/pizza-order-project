import React from "react";
import { useHistory } from "react-router-dom";
import Button from "../components/ui/Button";

const categories = [
  { icon: "/images/iteration-2-images/icons/1.svg", label: "YENİ! Kore" },
  { icon: "/images/iteration-2-images/icons/2.svg", label: "Pizza" },
  { icon: "/images/iteration-2-images/icons/3.svg", label: "Burger" },
  { icon: "/images/iteration-2-images/icons/4.svg", label: "Kızartmalar" },
  { icon: "/images/iteration-2-images/icons/5.svg", label: "Fast food" },
  { icon: "/images/iteration-2-images/icons/6.svg", label: "Gazlı İçecek" },
];

const popularCategories = [
  { icon: "🍜", label: "Ramen" },
  { icon: "🍕", label: "Pizza", active: true },
  { icon: "🍔", label: "Burger" },
  { icon: "🍟", label: "French fries" },
  { icon: "🌭", label: "Fast food" },
  { icon: "🥤", label: "Soft drinks" },
];

const products = [
  {
    name: "Terminal Pizza",
    image: "/images/iteration-2-images/pictures/food-1.png",
    rating: 4.9,
    reviews: 200,
    price: "60₺",
  },
  {
    name: "Position Absolute Acı Pizza",
    image: "/images/iteration-2-images/pictures/food-2.png",
    rating: 4.9,
    reviews: 200,
    price: "60₺",
  },
  {
    name: "useEffect Tavuklu Burger",
    image: "/images/iteration-2-images/pictures/food-3.png",
    rating: 4.9,
    reviews: 200,
    price: "60₺",
  },
];

const Home = () => {
  const history = useHistory();

  const goToOrder = () => {
    history.push("/order");
  };

  return (
    <>
      <div className="bg-red relative overflow-hidden">
        <div className="container mx-auto px-4 flex flex-col items-center text-center">
          <p className="font-satisfy text-yellow text-xl md:text-2xl mb-2">
            fırsatı kaçırma
          </p>
          <h1 className="font-quattrocento text-white text-3xl md:text-5xl font-bold leading-tight mb-6">
            KOD AÇIKTIRIR
            <br />
            PIZZA, DOYURUR
          </h1>
          <Button
            onClick={goToOrder}
            className="bg-yellow text-dark-gray font-barlow font-bold px-8 py-3 rounded-full hover:opacity-90 transition-opacity mb-8"
          >
            ACIKTIM
          </Button>
        </div>

        <img
          src="/images/iteration-1-images/home-banner.png"
          alt="Pizza"
          className="w-full max-h-[400px] object-cover"
          style={{ objectPosition: "center 55%" }}
        />
      </div>

      <div className="bg-white py-4 shadow-sm">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:flex md:justify-center gap-4 md:gap-8 gap-y-4 md:gap-y-0">
            {categories.map((cat) => (
              <div
                key={cat.label}
                className="flex items-center justify-center md:justify-start gap-2 font-barlow text-sm text-dark-gray cursor-pointer hover:text-red transition-colors bg-white py-3 px-4 md:py-2 md:px-3 rounded-full shadow-sm md:shadow-none border border-gray-100 md:border-none"
              >
                <img src={cat.icon} alt={cat.label} className="w-8 h-8" />
                <span>{cat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Promo Kartlar */}
      <div className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Sol Büyük Kart */}
          <div className="relative rounded-xl overflow-hidden h-72 md:h-auto md:row-span-2">
            <img
              src="/images/iteration-2-images/cta/kart-1.png"
              alt="Özel Lezzetus"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-start">
              <h2 className="font-quattrocento text-white text-3xl md:text-4xl font-bold mb-1">
                Özel
                <br />
                Lezzetus
              </h2>
              <p className="font-barlow text-white text-sm mb-4">
                Position:Absolute Acı Burger
              </p>
              <Button
                onClick={goToOrder}
                className="bg-white text-red font-barlow font-bold px-6 py-2 rounded-full text-sm w-fit hover:opacity-90 transition-opacity"
              >
                SİPARİŞ VER
              </Button>
            </div>
          </div>

          {/* Sağ Üst Kart */}
          <div className="relative rounded-xl overflow-hidden h-48 md:h-auto">
            <img
              src="/images/iteration-2-images/cta/kart-2.png"
              alt="Hackathon Burger Menü"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 p-6 flex flex-col justify-center">
              <h3 className="font-quattrocento text-white text-xl md:text-2xl font-bold mb-2">
                Hackathon
                <br />
                Burger Menü
              </h3>
              <Button
                onClick={goToOrder}
                className="bg-yellow text-dark-gray font-barlow font-bold px-6 py-2 rounded-full text-sm w-fit hover:opacity-90 transition-opacity"
              >
                SİPARİŞ VER
              </Button>
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden h-48 md:h-auto">
            <img
              src="/images/iteration-2-images/cta/kart-3.png"
              alt="Hızlı Kurye"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              <h3 className="font-barlow text-dark-gray text-lg md:text-xl font-bold mb-2">
                <span className="text-red">Çoooook</span> hızlı,
                <br />
                npm gibi kurye
              </h3>
              <Button
                onClick={goToOrder}
                className="bg-yellow text-dark-gray font-barlow font-bold px-6 py-2 rounded-full text-sm w-fit hover:opacity-90 transition-opacity"
              >
                SİPARİŞ VER
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        <p className="font-satisfy text-red text-center text-lg mb-2">
          en çok paketlenen menüler
        </p>
        <h2 className="font-quattrocento text-dark-gray text-center text-2xl md:text-3xl font-bold mb-8">
          Acıktıran Kodlara Doyuran Lezzetler
        </h2>

        <div className="grid grid-cols-2 md:flex md:justify-center gap-2 md:gap-4 flex-wrap mb-8">
          {popularCategories.map((cat) => (
            <button
              key={cat.label}
              className={`flex items-center justify-center md:justify-start gap-1 px-4 py-2 rounded-full font-barlow text-sm transition-colors ${
                cat.active
                  ? "bg-yellow text-dark-gray font-bold"
                  : "bg-white border border-gray-200 text-dark-gray hover:bg-gray-50"
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p.name}
              onClick={goToOrder}
              className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
            >
              <div className="bg-gray-50 p-6 flex justify-center">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-40 object-contain"
                />
              </div>
              <div className="p-4">
                <h3 className="font-barlow font-bold text-dark-gray mb-3">
                  {p.name}
                </h3>
                <div className="flex items-center gap-3 font-barlow text-sm">
                  <span className="text-dark-gray">{p.rating}</span>
                  <span className="text-light-gray">({p.reviews})</span>
                  <span className="ml-auto font-bold text-dark-gray">
                    {p.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
