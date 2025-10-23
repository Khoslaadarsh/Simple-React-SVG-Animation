import { useState } from "react";
import "./App.css";

function App() {
  const columns = ["Player A", "Col2", "Col3", "Col4"];
  const rows = [
    ["Player A", 0, 0, 0],
    ["Player B", 0, 0, 0],
  ];

  const [hiddenColumns, setHiddenColumns] = useState(
    Array(columns.length).fill(false)
  );

  const timeOutId = [];

  const handleAnimation = (hide = true) => {
    timeOutId.forEach((el) => {
      clearTimeout(el);
    });
    hiddenColumns.forEach((_, idx) => {
      let i = columns.length - 1 - idx; // start from last
      if (!hide) {
        i = idx;
      }
      const id = setTimeout(() => {
        setHiddenColumns((prev) => {
          const copy = [...prev];
          copy[i] = hide;
          return copy;
        });
      }, idx * 500); // delay between columns
      timeOutId.push(id);
    });
  };

  return (
    <>
      <div className="outer-container">
        <div className="match-point">Match Point</div>
        <table>
          <tbody>
            {rows.map((row, rowIdx) => (
              <tr key={rowIdx}>
                {row.map((cell, colIdx) => {
                  const isHidden = hiddenColumns[colIdx];
                  const style =
                    colIdx === 0
                      ? {
                          // first column stays in place, disappears from right
                          transform: isHidden ? "scaleX(0)" : "scaleX(1)",
                          transformOrigin: "left", // shrink from right
                          transition: "transform 0.5s ease, border 0.4s ease",
                        }
                      : {
                          // other columns slide behind previous
                          transform: isHidden
                            ? `translateX(-${
                                40 * (columns.length - colIdx - 1)
                              }px)`
                            : "translateX(0)",
                          opacity: isHidden ? 0 : 1,
                          transition: "all 0.5s ease, border 0.4s ease",
                          position: "relative",
                          zIndex: -colIdx,
                        };
                  return (
                    <td key={colIdx} style={style} className={`col-${colIdx}`}>
                      {cell}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="buttons">
        <button className="hide" onClick={() => handleAnimation(true)}>
          Hide
        </button>
        <button className="show" onClick={() => handleAnimation(false)}>
          Show
        </button>
      </div>
    </>
  );
}

export default App;
