import { useEffect, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function QrLogin() {
  const [token, setToken] = useState("");

  useEffect(() => {
    createQr();
  }, []);

  const createQr = async () => {
    try {
      const res = await fetch("http://localhost:3001/qr");
      const data = await res.json();

      console.log(data);

      setToken(data.token);

      const interval = setInterval(async () => {
        const r = await fetch(
          `http://localhost:3001/qr/status/${data.token}`
        );

        const d = await r.json();

        console.log("STATUS:", d);

        if (d.status === "approved") {
          localStorage.setItem("token", d.access_token);

          clearInterval(interval);

          window.location.href = "/dashboard";
        }
      }, 2000);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="bg-black min-h-screen flex flex-col items-center justify-center text-white">
      <h1 className="text-3xl font-bold mb-6">
        Login con QR 🔐
      </h1>

      {token ? (
        <div className="bg-white p-4 rounded-2xl">
          <QRCodeCanvas
            value={`http://localhost:3000/qr/login/${token}`}
            size={260}
          />
        </div>
      ) : (
        <p>Generando QR...</p>
      )}
    </div>
  );
}