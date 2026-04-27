import { useState, useEffect } from "react";
import "./App.css";

const App = () => {
  const [son, setSon] = useState(0); // String emas, raqamdan boshlaymiz
  const [color, setColor] = useState("#2c3e50");

  // Effektlar bilan ishlash (State o'zgarganda rangni tekshirish)
  useEffect(() => {
    if (son === 33) {
      alert("Endi 'Alhamdulillah' deng");
      setColor("#3498db"); // Moviy
    } else if (son === 66) {
      alert("Endi 'Allohu Akbar' deng");
      setColor("#27ae60"); // Yashil
    } else if (son < 0) {
      alert("Siz noldan kichik son kiritdingiz");
      setSon(0); // Manfiyga o'tishni to'xtatish
      setColor("#e74c3c"); // Qizil
    }
  }, [son]);

  const handlePlus = () => setSon(prev => prev + 1);
  const handleMinus = () => setSon(prev => prev - 1);
  const handleReset = () => {
    setSon(0);
    setColor("#2c3e50");
  };

  return (
    <div className="container">
      <div className="card" style={{ borderColor: color }}>
        <h2 className="title">Zikr Sanog'i</h2>
        <div className="display-area">
          <h1 className="number" style={{ color: color }}>{son}</h1>
        </div>
        <div className="button-group">
          <button onClick={handleMinus} className="btn btn-minus">-</button>
          <button onClick={handleReset} className="btn btn-reset">↺</button>
          <button onClick={handlePlus} className="btn btn-plus">+</button>
        </div>
      </div>
    </div>
  );
};

export default App;