import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark-gray text-white py-12 ">
      <div className="container mx-auto px-6 w-full lg:w-2/3">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sol Sütun — Logo ve İletişim */}
          <div>
            <img
              src="/images/iteration-2-images/footer/logo-footer.svg"
              alt="Teknolojik Yemekler"
              className="mb-6 h-12"
            />
            <div className="space-y-3 text-sm font-barlow">
              <div className="flex items-center gap-3">
                <img
                  src="/images/iteration-2-images/footer/icons/icon-1.png"
                  alt="adres"
                  className="w-5 h-5"
                />
                <span>
                  341 Londonderry Road,
                  <br />
                  İstanbul Türkiye
                </span>
              </div>
              <div className="flex items-center gap-3">
                <img
                  src="/images/iteration-2-images/footer/icons/icon-2.png"
                  alt="email"
                  className="w-5 h-5"
                />
                <span>aciktim@teknolojikYemekler.com</span>
              </div>
              <div className="flex items-center gap-3">
                <img
                  src="/images/iteration-2-images/footer/icons/icon-3.png"
                  alt="telefon"
                  className="w-5 h-5"
                />
                <span>+90 216 123 45 67</span>
              </div>
            </div>
          </div>

          {/* Orta Sütun — Hot Menu */}
          <div>
            <h3 className="font-barlow font-bold text-lg mb-4">Hot Menu</h3>
            <ul className="space-y-2 text-sm font-barlow text-gray-300">
              <li>Terminal Pizza</li>
              <li>5 Kişilik Hackathon Pizza</li>
              <li>useEffect Tavuklu Pizza</li>
              <li>Beyaz Console Frosty</li>
              <li>Testler Geçti Mutlu Burger</li>
              <li>Position Absolute Acı Burger</li>
            </ul>
          </div>

          {/* Sağ Sütun — Instagram */}
          <div>
            <h3 className="font-barlow font-bold text-lg mb-4">Instagram</h3>
            <div className="grid grid-cols-3 gap-2">
              <img
                src="/images/iteration-2-images/footer/insta/li-0.png"
                alt="insta-1"
                className="w-full h-20 object-cover rounded"
              />
              <img
                src="/images/iteration-2-images/footer/insta/li-1.png"
                alt="insta-2"
                className="w-full h-20 object-cover rounded"
              />
              <img
                src="/images/iteration-2-images/footer/insta/li-2.png"
                alt="insta-3"
                className="w-full h-20 object-cover rounded"
              />
              <img
                src="/images/iteration-2-images/footer/insta/li-3.png"
                alt="insta-4"
                className="w-full h-20 object-cover rounded"
              />
              <img
                src="/images/iteration-2-images/footer/insta/li-4.png"
                alt="insta-5"
                className="w-full h-20 object-cover rounded"
              />
              <img
                src="/images/iteration-2-images/footer/insta/li-5.png"
                alt="insta-6"
                className="w-full h-20 object-cover rounded"
              />
            </div>
          </div>
        </div>

        {/* Alt Kısım — Copyright ve Twitter */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-10 pt-6 border-t border-gray-700 gap-4">
          <p className="text-sm font-barlow text-gray-400">
            © 2023 Teknolojik Yemekler.
          </p>
          <svg
            className="w-5 h-5 text-white"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
          </svg>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
