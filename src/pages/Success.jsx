import React from "react";
import { useLocation, useHistory } from "react-router-dom";

const Success = () => {
  const location = useLocation();
  const history = useHistory();
  const order = location.state?.order;

  if (!order) {
    history.push("/");
    return null;
  }

  return (
    <div className="bg-red py-16">
      <div className="container mx-auto px-4 w-full md:w-2/3 lg:w-1/3 text-center">
        {/* Başlık */}
        <p className="font-satisfy text-yellow text-2xl mb-2">lezzetin yolda</p>
        <h1 className="font-quattrocento text-white text-3xl md:text-5xl font-bold tracking-wide mb-6">
          SİPARİŞ ALINDI
        </h1>

        <hr className="border-white mb-8" />

        {/* Sipariş Detayları */}
        <div className="text-left">
          <h2 className="text-white font-barlow font-bold text-lg text-center mb-6">
            {order.isim}
          </h2>

          <div className="text-white font-barlow space-y-1 mb-8">
            <p>
              Boyut: <span className="font-bold">{order.boyut}</span>
            </p>
            <p>
              Hamur: <span className="font-bold">{order.hamur}</span>
            </p>
            {order.malzemeler && order.malzemeler.length > 0 && (
              <p>
                Ek Malzemeler:{" "}
                <span className="font-bold">{order.malzemeler.join(", ")}</span>
              </p>
            )}
          </div>

          {/* Sipariş Toplamı Kutusu */}
          <div className="border border-white rounded-lg p-6 max-w-xs mx-auto">
            <h3 className="font-barlow font-bold text-white text-lg mb-4">
              Sipariş Toplamı
            </h3>
            <div className="flex justify-between font-barlow text-white mb-2">
              <span>Seçimler</span>
              <span>{Number(order.secimlerTutar || 0).toFixed(2)}₺</span>
            </div>
            <div className="flex justify-between font-barlow font-bold text-white">
              <span>Toplam</span>
              <span>{Number(order.toplam || 0).toFixed(2)}₺</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Success;
