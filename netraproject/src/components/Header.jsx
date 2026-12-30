import { useState,useEffect } from "react";
function Header(){
    const [time, setTime] = useState(new Date().toLocaleTimeString());
    
      useEffect(() => {
        const timer = setInterval(() => {
          setTime(new Date().toLocaleTimeString());
        }, 1000);
    
        return () => clearInterval(timer);
      }, []);
    return (
    <header class = "top-header">
        <div class="banner">
            <div class="logo">
                N
            </div>
            <div>
                <h1>NETRA</h1>
                <p>ROBOT MISSION CONTROL</p>
            </div>

        </div>

        <nav class="nav bar">
            <a href = "#">Dashboard</a>
            <a href = "#">Telemetry</a>
            <a href = "#">Fleet</a>
            <a href = "#">Alerts</a>
        </nav>

        <div class = "System-time">
            <span class="online-dot"></span>
            <span>SYSTEM ONLINE</span>
            <strong>{time}</strong>
        </div>

        <div class = "Dispatch-button">
            <button>+DISPATCH MISSION</button>
        </div>
    </header>
        

    );
}
export default Header