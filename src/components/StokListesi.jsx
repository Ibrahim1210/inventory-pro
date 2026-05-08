import { useState, useEffect } from "react";

function StokListesi() {
  // Ürün ekleme inputu ve stok listesi state'leri
  const [urun, setUrun] = useState("");
  const [adet, setAdet] = useState(1);
  const [stoklar, setStoklar] = useState([]);

  // LocalStorage'dan yükleme (uygulama ilk açıldığında)
  useEffect(() => {
    const kayitliStoklar = localStorage.getItem("stoklar");
    if (kayitliStoklar) {
      setStoklar(JSON.parse(kayitliStoklar));
    }
  }, []);

  // LocalStorage'a kaydetme (stoklar her değiştiğinde)
  useEffect(() => {
    localStorage.setItem("stoklar", JSON.stringify(stoklar));
  }, [stoklar]);

  // Yeni ürün ekleme fonksiyonu
  const ekleUrun = () => {
    if (urun.trim() === "" || adet < 1) return;

    // Aynı üründen varsa adeti güncelle
    const index = stoklar.findIndex((s) => s.isim === urun.trim());
    if (index !== -1) {
      const yeniStoklar = [...stoklar];
      yeniStoklar[index].adet += adet;
      setStoklar(yeniStoklar);
    } else {
      setStoklar([...stoklar, { isim: urun.trim(), adet }]);
    }

    setUrun("");
    setAdet(1);
  };

  // Ürün silme fonksiyonu
  const silUrun = (isim) => {
    const yeniStoklar = stoklar.filter((s) => s.isim !== isim);
    setStoklar(yeniStoklar);
  };

  // Adet güncelleme fonksiyonu
  const guncelleAdet = (isim, yeniAdet) => {
    if (yeniAdet < 1) return;
    const yeniStoklar = stoklar.map((s) =>
      s.isim === isim ? { ...s, adet: yeniAdet } : s,
    );
    setStoklar(yeniStoklar);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h2>Profesyonel Stok Takip</h2>

      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Ürün adı"
          value={urun}
          onChange={(e) => setUrun(e.target.value)}
        />
        <input
          type="number"
          min="1"
          value={adet}
          onChange={(e) => setAdet(parseInt(e.target.value))}
        />
        <button onClick={ekleUrun}>Ekle</button>
      </div>

      <ul>
        {stoklar.length === 0 && <li>Stokta ürün yok</li>}
        {stoklar.map((s) => (
          <li key={s.isim} style={{ marginBottom: "5px" }}>
            <strong>{s.isim}</strong> - Adet:{" "}
            <input
              type="number"
              min="1"
              value={s.adet}
              onChange={(e) => guncelleAdet(s.isim, parseInt(e.target.value))}
              style={{ width: "60px" }}
            />
            <button
              onClick={() => silUrun(s.isim)}
              style={{ marginLeft: "10px", color: "red" }}
            >
              Sil
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StokListesi;
